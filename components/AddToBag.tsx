"use client";

import Link from "next/link";
import { useEnquiry } from "./EnquiryProvider";
import type { Saree } from "@/lib/types";

export default function AddToBag({
  saree,
  imageUrl,
  size = "sm",
}: {
  saree: Saree;
  imageUrl?: string | null;
  size?: "sm" | "lg";
}) {
  const { has, add, hydrated } = useEnquiry();
  const inBag = hydrated && has(saree._id);
  const pad = size === "lg" ? "w-full" : "w-full !px-3";

  if (inBag) {
    return (
      <Link href="/enquiry" className={`btn-gold ${pad}`}>
        ✓ In Enquiry Bag · View
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={`btn-outline ${pad}`}
      onClick={() =>
        add({
          id: saree._id,
          slug: saree.slug,
          title: saree.title,
          sku: saree.sku,
          category: saree.category,
          color: saree.color,
          moq: saree.moq,
          imageUrl,
        })
      }
    >
      + Add to Enquiry Bag
    </button>
  );
}
