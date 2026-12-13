import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { BusinessBlock } from "@/components/PolicyPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Arya Sadbhavana is a collection by Sadbhavana, Varanasi — manufacturers and wholesale/retail suppliers of handwoven Banarasi sarees.",
};

export default function AboutPage() {
  return (
    <PolicyPage
      title="About Us"
      intro={`${site.brand} is a Banarasi saree house based in ${site.city}, ${site.state}. We are a brand of ${site.legalName}, a textile manufacturing and trading business that designs, weaves and supplies sarees to retail customers and to showrooms and resellers across India.`}
    >
      <h2>Who we are</h2>
      <p>
        Varanasi has woven silk for centuries, and our work sits within that tradition. We work with skilled weavers and
        finishing artisans to produce Banarasi Katan Silk, Organza, Tissue Embroidered and Georgette sarees, using zari
        in a range of qualities so that buyers can choose the finish and price point that suits them.
      </p>

      <h2>What we sell</h2>
      <ul>
        <li><strong>Banarasi Katan Silk</strong> — classic kadhua, meenakari and brocade weaves.</li>
        <li><strong>Organza</strong> — light, crisp sarees with woven or embroidered zari work.</li>
        <li><strong>Tissue Embroidered</strong> — lustrous tissue silk with fine embroidery.</li>
        <li><strong>Georgette</strong> — soft-falling sarees with Banarasi weaves for everyday and festive wear.</li>
      </ul>

      <h2>How buying works</h2>
      <p>
        Browse the collection and add designs to your <Link href="/enquiry">Enquiry Bag</Link>. Send the list to us on
        WhatsApp or submit the enquiry form, and our team will confirm availability, price, minimum order quantity and
        dispatch timelines. Some designs show a public price; wholesale designs show “Price on request” and are quoted
        individually based on quantity.
      </p>

      <h2>Retail and wholesale</h2>
      <p>
        Individual customers can order single pieces where a design has a minimum order quantity of one. Showrooms,
        boutiques and resellers can order in lots; please include your firm name and, if applicable, your GSTIN so that
        we can raise a proper GST tax invoice.
      </p>

      <h2>Business details</h2>
      <BusinessBlock />

      <h2>Get in touch</h2>
      <p>
        Questions about a design, colour matching or bulk orders? Visit our <Link href="/contact">Contact page</Link> or
        message us on WhatsApp at {site.phoneDisplay}.
      </p>
    </PolicyPage>
  );
}
