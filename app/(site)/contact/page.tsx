import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { BusinessBlock } from "@/components/PolicyPage";
import { addressLine, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Arya Sadbhavana (an exclusive collection by Sadbhavana), Varanasi — phone, WhatsApp, email and address.",
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="Contact Us"
      intro="We are happy to help with design selection, colour matching, wholesale lots, order status and after-sales queries."
    >
      <h2>Reach us</h2>
      <ul>
        <li>
          <strong>Phone / WhatsApp:</strong> <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> ·{" "}
          <a href={waLink("Hello Arya Sadbhavana, I have a query.")} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </li>
        <li>
          <strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <strong>Address:</strong> {addressLine}
        </li>
      </ul>

      <h2>Business details</h2>
      <BusinessBlock />

      <h2>Enquiries and orders</h2>
      <p>
        To ask about specific sarees, add them to your <Link href="/enquiry">Enquiry Bag</Link> and send the list to us.
        For existing orders, please mention your name, phone number and the saree SKU(s) so we can help quickly.
      </p>

      <h2>Business hours</h2>
      <p>Open every day, {site.hours} (IST). WhatsApp messages sent outside these hours are answered the next working day.</p>

      <h2>Response time</h2>
      <p>We aim to respond to messages and emails within one business day.</p>

      <h2>Grievance / complaints</h2>
      <p>
        If you have a complaint about a product or service, write to <a href={`mailto:${site.email}`}>{site.email}</a>{" "}
        with the subject “Complaint”. We acknowledge complaints within 48 hours and aim to resolve them within 30 days.
      </p>
    </PolicyPage>
  );
}
