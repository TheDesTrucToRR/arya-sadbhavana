import type { Metadata } from "next";
import EnquiryClient from "@/components/EnquiryClient";

export const metadata: Metadata = {
  title: "Enquiry Bag",
  description: "Send your saree list to Arya Sadbhavana on WhatsApp or submit a wholesale / retail enquiry.",
  robots: { index: false },
};

export default function EnquiryPage() {
  return (
    <div className="container-x py-10 sm:py-14">
      <p className="eyebrow">Wholesale &amp; Retail</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Your Enquiry Bag</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink/70">
        Review your selection, adjust quantities (not below each design&apos;s MOQ), then send it to us on WhatsApp or
        submit the form. We reply with prices, availability and dispatch timelines.
      </p>
      <EnquiryClient />
    </div>
  );
}
