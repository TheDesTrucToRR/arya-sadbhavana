# Arya — An exclusive collection by Sadbhavana (Catalog + Enquiry site)

Next.js 16 (App Router) · Tailwind CSS · TypeScript · Sanity Studio 7 embedded at `/studio` · installable PWA.
Runs at ₹0/month on Vercel Hobby + Sanity Free. Domain: `aryasadbhavana.in` (Hostinger). Brand colours are taken from the logo (deep teal + antique gold) in `tailwind.config.ts`; logo files are in `public/brand/`.

> Sanity's free plan and Vercel's Hobby plan are meant for non-commercial use on Vercel's side. If the site starts taking
> real payments or heavy traffic, check each provider's current terms; Vercel Pro is the usual upgrade path.

## 0. Requirements and the `npm audit` warnings

* **Node.js 20.19+ (22 LTS recommended)** and npm 10+. Check with `node -v`. Older Node causes most install errors.
* After `npm install` you may see ~19 `npm audit` warnings. They are **not in the code that runs on your website**:
  they sit inside Sanity's command-line tools (`@sanity/cli`, `tar`, `js-yaml`, `smol-toml`), which only run on your
  own computer when you use the `sanity` CLI, never in the deployed site or in `/studio`. The critical issue present in
  the first version (33 warnings) was removed by upgrading to Sanity 7 and Next 16.
* **Do NOT run `npm audit fix --force`.** It can downgrade packages and break the build. Run `npm audit --omit=dev`
  to see only what ships to production, and `npm update` now and then.
* Do not install extra packages "to fix" warnings; send me the exact error text instead.

## 1. Folder structure

```
arya-sadbhavana/
├─ app/
│  ├─ layout.tsx                  root: fonts, metadata, PWA manifest
│  ├─ globals.css                 ivory / maroon / gold theme
│  ├─ sitemap.ts, robots.ts
│  ├─ (site)/                     public site (Header + Footer + Enquiry Bag provider)
│  │  ├─ page.tsx                 /  hero + filterable catalog
│  │  ├─ collections/page.tsx     /collections  (supports ?category=Organza)
│  │  ├─ collections/[slug]/      saree page: gallery, drape zoom, add to bag
│  │  ├─ enquiry/                 /enquiry  Enquiry Bag + WhatsApp + B2B/retail form
│  │  ├─ about/ contact/ privacy-policy/ terms-and-conditions/ refund-cancellation-policy/
│  ├─ studio/[[...tool]]/         /studio  embedded Sanity Studio (no site header/footer)
│  └─ api/enquiry/route.ts        form -> email (Resend)
├─ components/                    Header, Footer, CatalogClient, ZoomGallery, EnquiryClient, …
├─ lib/                           site.ts (brand + legal details), sanity.ts (queries), types, sample-data
├─ sanity/                        env.ts, schemaTypes/saree.ts
├─ sanity.config.ts, sanity.cli.ts
├─ public/                        manifest.webmanifest, sw.js, offline.html, icons/
├─ scripts/                       sanity_bulk_sync.py, sarees_sample.csv
└─ .env.example
```

## 2. Run it locally (this project, ready-made)

```bash
unzip arya-sadbhavana.zip && cd arya-sadbhavana
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000  (works immediately with 6 sample sarees)
```

Without a Sanity project ID the site shows sample sarees so you can see the design. Next, connect Sanity:

```bash
# 1. Create the Sanity project (in an EMPTY temp folder, only to get the project ID)
mkdir ../sanity-temp && cd ../sanity-temp
npm create sanity@latest
#   → log in (Google/GitHub), "Create new project", name it "Arya Sadbhavana",
#     dataset "production", template "Clean", TypeScript yes.
#   → note the Project ID it prints (also at https://www.sanity.io/manage)
cd ../arya-sadbhavana && rm -rf ../sanity-temp

# 2. Put the ID in .env.local
#    NEXT_PUBLIC_SANITY_PROJECT_ID=<your id>

# 3. Allow your site origins to talk to Sanity (with credentials, for the Studio login)
npx sanity@latest login
npx sanity@latest cors add http://localhost:3000 --credentials
npx sanity@latest cors add https://aryasadbhavana.in --credentials
npx sanity@latest cors add https://www.aryasadbhavana.in --credentials
npx sanity@latest cors add https://<your-project>.vercel.app --credentials

npm run dev            # open http://localhost:3000/studio, log in, add your first saree
```

### Keep wholesale prices truly private (recommended)

The website never sends a price to the browser unless `showPublicPrice` is ON. But a **public** Sanity dataset can still be
read directly through Sanity's API by anyone who knows the project ID. To close that gap:

```bash
npx sanity@latest dataset visibility set production private
```

Then create a read token (sanity.io/manage → your project → API → Tokens → *Viewer*) and set it as
`SANITY_API_READ_TOKEN` in `.env.local` and on Vercel. The site reads with it on the server; the Studio is unaffected.

## 3. If you want to scaffold from scratch instead

```bash
npx create-next-app@latest arya-sadbhavana --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
cd arya-sadbhavana
npm install next-sanity sanity @sanity/vision @sanity/image-url styled-components
npm install -D tailwindcss@3 postcss autoprefixer      # this project uses Tailwind v3
npm create sanity@latest -- --env=.env.local           # choose: embedded Studio, route /studio
```

Then copy this project's `app/`, `components/`, `lib/`, `sanity/`, `public/`, `scripts/`, `sanity.config.ts`,
`sanity.cli.ts`, `tailwind.config.ts`, `next.config.ts` over the generated files.

## 4. `.env.local` keys

| Key | Needed | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Your Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | Usually `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | no | Default `2025-01-01` |
| `SANITY_API_READ_TOKEN` | if dataset private | Server-only Viewer token |
| `NEXT_PUBLIC_SITE_URL` | yes | `https://aryasadbhavana.in` (SEO, sitemap) |
| `NEXT_PUBLIC_GSTIN` | yes for KYC | Shown in footer + policy pages |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | yes for KYC | Full registered address, shown in footer + policy pages |
| `NEXT_PUBLIC_INSTAGRAM_URL` | no | `https://www.instagram.com/arya.sadbhavana` (footer link) |
| `NEXT_PUBLIC_BUSINESS_HOURS` | no | Shown on Contact page, default `11:00 AM – 9:00 PM` |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | for form email | Free tier at resend.com. Without them the form tells buyers to use WhatsApp |
| `SANITY_API_WRITE_TOKEN` | Python script only | Editor token. Never prefix with `NEXT_PUBLIC_` |

## 5. Deploy to Vercel

1. Push the project to a GitHub repo you own (private is fine).
2. vercel.com → *Add New → Project* → import the repo (framework auto-detects Next.js).
3. Add every key from the table above under *Settings → Environment Variables* (Production + Preview).
4. Deploy. Then *Settings → Domains* → add `aryasadbhavana.in` and `www.aryasadbhavana.in`.
5. At Hostinger (hPanel → Domains → DNS Zone) add what Vercel shows: normally an `A` record `@ → 76.76.21.21`
   and a `CNAME` `www → cname.vercel-dns.com`. SSL is issued automatically.
6. Add the live domain to Sanity CORS (step 3 above) and invite staff: sanity.io/manage → Members (free plan: up to 20).

New and edited sarees appear on the site within about a minute (ISR). Staff only need the `/studio` link.

## 6. Staff guide (30 seconds)

`/studio` → **Saree** → **+** → fill Title, SKU, Category, Colour, Zari, upload photos (first = cover) → set **MOQ** →
turn **Show price publicly** ON only for retail items → **Publish**.
Wholesale-only design? Leave the toggle OFF; visitors see "Price on request" and add it to the Enquiry Bag.

## 7. Bulk updates from Python

```bash
pip install requests
export SANITY_PROJECT_ID=xxxx SANITY_DATASET=production SANITY_API_WRITE_TOKEN=sk...
python scripts/sanity_bulk_sync.py scripts/sarees_sample.csv            # dry run
python scripts/sanity_bulk_sync.py scripts/sarees_sample.csv --apply
python scripts/sanity_bulk_sync.py prices.csv --apply --price-only      # price refresh
python scripts/sanity_bulk_sync.py sarees.csv --apply --images          # also upload photos
```

Rows are keyed by SKU, so re-running updates instead of duplicating, and photos staff added in the Studio are never removed.

## 8. Before you submit for Cashfree KYC

- Set `NEXT_PUBLIC_GSTIN` and `NEXT_PUBLIC_BUSINESS_ADDRESS` so they appear in the footer and policy pages.
- Make sure the business name, address, email and phone on the site match your KYC documents exactly. The legal name is set in `lib/site.ts` (`legalName`, `legalLine`) — edit it there if your GST certificate shows a different registered name.
- The five policy pages are good-faith drafts for a textile business; have them reviewed by your CA or a lawyer.
- The site is currently enquiry-based. If you later add online checkout, add the Cashfree integration and a shipping timeline you can honour.

## 9. PWA

Installable on Android/iOS ("Add to Home Screen"), with an offline fallback page and cached images. The service worker
only registers in production builds. Replace `public/icons/*` with your real logo when ready.
