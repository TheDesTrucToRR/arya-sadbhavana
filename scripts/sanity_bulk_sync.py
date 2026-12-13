#!/usr/bin/env python3
"""
Bulk create/update sarees in Sanity from a CSV (or JSON) file.

  * Safe to re-run: documents are keyed by SKU (_id = "saree-<SKU>"), so a re-run UPDATES
    the same saree instead of creating a duplicate.
  * Only the fields present in your file are changed. Images that staff uploaded in the
    Studio are left alone unless you pass --images.
  * Dry-run by default. Add --apply to actually write.

Setup
  pip install requests
  export SANITY_PROJECT_ID=xxxx
  export SANITY_DATASET=production
  export SANITY_API_WRITE_TOKEN=sk...      # Editor token from sanity.io/manage -> API -> Tokens

Usage
  python scripts/sanity_bulk_sync.py scripts/sarees_sample.csv            # preview
  python scripts/sanity_bulk_sync.py scripts/sarees_sample.csv --apply
  python scripts/sanity_bulk_sync.py sarees.csv --apply --images           # also upload images
  python scripts/sanity_bulk_sync.py sarees.csv --apply --price-only       # quick price refresh

CSV columns (header names are case-insensitive):
  sku*, title*, category*, color*, zari_type, price, show_public_price (yes/no), moq,
  description, featured (yes/no), images (|-separated local paths or https URLs; used with --images)
"""
from __future__ import annotations

import argparse
import csv
import json
import mimetypes
import os
import re
import sys
from pathlib import Path

try:
    import requests
except ImportError:  # pragma: no cover
    sys.exit("Missing dependency. Run: pip install requests")

API_VERSION = "v2025-01-01"
CATEGORIES = {"Banarasi Katan Silk", "Organza", "Tissue Embroidered", "Georgette"}
BATCH = 50


def env(name: str) -> str:
    v = os.environ.get(name, "").strip()
    if not v:
        sys.exit(f"Set the {name} environment variable.")
    return v


def truthy(v) -> bool | None:
    if v is None or str(v).strip() == "":
        return None
    return str(v).strip().lower() in {"1", "true", "yes", "y", "on"}


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:96] or "saree"


def load_rows(path: Path) -> list[dict]:
    if path.suffix.lower() == ".json":
        data = json.loads(path.read_text(encoding="utf-8"))
        return [{k.strip().lower(): v for k, v in r.items()} for r in data]
    with path.open(newline="", encoding="utf-8-sig") as f:
        return [{(k or "").strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(f)]


def build_fields(row: dict, price_only: bool) -> tuple[dict, list[str]]:
    errs: list[str] = []
    fields: dict = {}
    if price_only:
        pass
    else:
        for key, target in (("title", "title"), ("category", "category"), ("color", "color"),
                            ("zari_type", "zariType"), ("description", "description")):
            if str(row.get(key, "")).strip():
                fields[target] = str(row[key]).strip()
        if "category" in fields and fields["category"] not in CATEGORIES:
            errs.append(f"category must be one of {sorted(CATEGORIES)} (got {fields['category']!r})")
        if row.get("moq", "") != "":
            try:
                moq = int(float(row["moq"]))
                if moq < 1:
                    raise ValueError
                fields["moq"] = moq
            except ValueError:
                errs.append(f"invalid moq {row['moq']!r}")
        feat = truthy(row.get("featured"))
        if feat is not None:
            fields["featured"] = feat
    if row.get("price", "") != "":
        try:
            fields["price"] = float(str(row["price"]).replace(",", "").replace("₹", ""))
        except ValueError:
            errs.append(f"invalid price {row['price']!r}")
    pub = truthy(row.get("show_public_price"))
    if pub is not None:
        fields["showPublicPrice"] = pub
    if fields.get("showPublicPrice") and "price" not in fields:
        errs.append("show_public_price is yes but no price given")
    return fields, errs


class Sanity:
    def __init__(self, project: str, dataset: str, token: str):
        self.project, self.dataset = project, dataset
        self.s = requests.Session()
        self.s.headers["Authorization"] = f"Bearer {token}"
        self.base = f"https://{project}.api.sanity.io/{API_VERSION}"

    def mutate(self, mutations: list[dict]) -> None:
        r = self.s.post(f"{self.base}/data/mutate/{self.dataset}", json={"mutations": mutations}, timeout=60)
        if not r.ok:
            raise RuntimeError(f"mutate failed {r.status_code}: {r.text[:500]}")

    def upload_image(self, src: str) -> str:
        if src.startswith(("http://", "https://")):
            data = requests.get(src, timeout=60).content
            name = src.split("?")[0].rsplit("/", 1)[-1] or "image.jpg"
        else:
            p = Path(src).expanduser()
            data, name = p.read_bytes(), p.name
        ctype = mimetypes.guess_type(name)[0] or "image/jpeg"
        r = self.s.post(f"{self.base}/assets/images/{self.dataset}", params={"filename": name},
                        data=data, headers={"Content-Type": ctype}, timeout=300)
        if not r.ok:
            raise RuntimeError(f"upload failed {r.status_code}: {r.text[:300]}")
        return r.json()["document"]["_id"]

    def existing_ids(self, ids: list[str]) -> set[str]:
        found: set[str] = set()
        for i in range(0, len(ids), 100):
            chunk = ids[i:i + 100]
            r = self.s.get(f"{self.base}/data/query/{self.dataset}",
                           params={"query": "*[_id in $ids]._id", "$ids": json.dumps(chunk)}, timeout=60)
            r.raise_for_status()
            found.update(r.json().get("result", []))
        return found


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file", type=Path)
    ap.add_argument("--apply", action="store_true", help="write to Sanity (default is a dry run)")
    ap.add_argument("--images", action="store_true", help="upload and APPEND images listed in the 'images' column")
    ap.add_argument("--price-only", action="store_true", help="only update price / show_public_price")
    a = ap.parse_args()

    rows = load_rows(a.file)
    if not rows:
        sys.exit("No rows found.")

    problems = 0
    prepared: list[tuple[str, dict, dict]] = []
    seen: set[str] = set()
    for n, row in enumerate(rows, start=2):  # row 1 is the header
        sku = str(row.get("sku", "")).strip()
        if not sku or not re.fullmatch(r"[A-Za-z0-9_\-]+", sku):
            print(f"row {n}: invalid or missing sku {sku!r}"); problems += 1; continue
        if sku.upper() in seen:
            print(f"row {n}: duplicate sku {sku} in file"); problems += 1; continue
        seen.add(sku.upper())
        fields, errs = build_fields(row, a.price_only)
        if errs:
            for e in errs:
                print(f"row {n} ({sku}): {e}")
            problems += 1; continue
        prepared.append((sku, fields, row))

    if problems:
        sys.exit(f"\n{problems} row(s) have problems. Fix them and re-run (nothing was written).")

    dry = not a.apply
    client = None if dry else Sanity(env("SANITY_PROJECT_ID"), os.environ.get("SANITY_DATASET", "production"),
                                      env("SANITY_API_WRITE_TOKEN"))
    existing = client.existing_ids([f"saree-{s}" for s, _, _ in prepared]) if client else set()

    batch: list[dict] = []
    created = updated = 0
    for sku, fields, row in prepared:
        _id = f"saree-{sku}"
        is_new = _id not in existing
        label = "NEW   " if (is_new and client) else ("UPDATE" if client else "CHECK ")
        print(f"{label} {sku}: {', '.join(fields) or '(no fields)'}")
        if dry:
            continue

        base = {"_id": _id, "_type": "saree", "sku": sku}
        if is_new and not a.price_only:
            if not fields.get("title"):
                print(f"   skipped {sku}: new saree needs a title"); continue
            base["slug"] = {"_type": "slug", "current": slugify(fields["title"] + "-" + sku)}
            base.setdefault("showPublicPrice", False)
            base.setdefault("moq", 1)
        batch.append({"createIfNotExists": base})
        batch.append({"patch": {"id": _id, "set": fields}} if fields else {"patch": {"id": _id, "set": {"sku": sku}}})

        if a.images and row.get("images"):
            refs = []
            for src in str(row["images"]).split("|"):
                src = src.strip()
                if not src:
                    continue
                try:
                    asset_id = client.upload_image(src)
                except Exception as e:  # keep going; report at the end
                    print(f"   image failed for {sku}: {src}: {e}"); continue
                refs.append({"_type": "image", "_key": re.sub(r"\W", "", asset_id)[-12:],
                             "asset": {"_type": "reference", "_ref": asset_id}})
            if refs:
                batch.append({"patch": {"id": _id, "setIfMissing": {"images": []},
                                        "insert": {"after": "images[-1]", "items": refs}}})
        created += is_new
        updated += (not is_new)

        if len(batch) >= BATCH * 3:
            client.mutate(batch); batch = []

    if client and batch:
        client.mutate(batch)

    if dry:
        print(f"\nDry run: {len(prepared)} row(s) look valid. Re-run with --apply to write them.")
    else:
        print(f"\nDone. {created} created, {updated} updated.")


if __name__ == "__main__":
    main()
