import type { Metadata } from "next";
import PolicyPage, { BusinessBlock } from "@/components/PolicyPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of the Arya Sadbhavana website and the purchase of sarees from Sadbhavana.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro={`These terms apply to your use of this Website and to any enquiry or order placed with ${site.legalName}, trading as ${site.brand}. By using the Website or placing an order, you agree to them.`}
    >
      <h2>1. About us</h2>
      <BusinessBlock />

      <h2>2. Products and descriptions</h2>
      <p>
        Our sarees are handwoven or hand-finished, so small variations in weave, motif placement and shade are natural
        and are not defects. Photographs are taken with care but colours may look different on different screens.
        Descriptions, fabric names and zari types are given in good faith; please ask us before ordering if a specific
        detail matters to you.
      </p>

      <h2>3. Prices and enquiries</h2>
      <ul>
        <li>Some designs show a price; others show “Price on request” and are quoted individually, usually depending on quantity.</li>
        <li>All prices are in Indian Rupees (INR). GST and shipping are charged as applicable and shown on the quote or invoice.</li>
        <li>A price shown on the Website, or an item in your Enquiry Bag, is <strong>not</strong> an offer or a confirmed order. We may correct pricing or availability errors.</li>
        <li>A quote is valid for the period stated in it. If none is stated, it is valid for 7 days, subject to stock.</li>
      </ul>

      <h2>4. Minimum order quantity (MOQ)</h2>
      <p>
        Each design has a minimum order quantity shown on its page. We may decline or adjust orders below the MOQ.
      </p>

      <h2>5. Orders and payment</h2>
      <ul>
        <li>An order is confirmed only when we confirm it in writing (WhatsApp, email or invoice) and receive the agreed payment or advance.</li>
        <li>Payment may be made by UPI, bank transfer, or through an online payment gateway where offered. Online payments are processed by our payment partner; we do not store your card or bank details.</li>
        <li>Made-to-order, customised or dyed items may require an advance and cannot be cancelled once weaving or dyeing has started (see our Refund &amp; Cancellation Policy).</li>
        <li>GST tax invoices are issued for all orders. Wholesale buyers should give a valid GSTIN at the time of ordering; it cannot be added after the invoice is issued.</li>
      </ul>

      <h2>6. Shipping and delivery</h2>
      <p>
        Delivery timelines are estimates and depend on stock, courier performance and your location. Risk in the goods
        passes to you on delivery. Please see the Shipping section of our Refund &amp; Cancellation Policy for details.
      </p>

      <h2>7. Returns, refunds and cancellations</h2>
      <p>Governed by our Refund &amp; Cancellation Policy, which forms part of these terms.</p>

      <h2>8. Use of the Website</h2>
      <ul>
        <li>You agree to give accurate information and not to misuse the Website, attempt unauthorised access, or interfere with its operation.</li>
        <li>The Studio area of the Website is for authorised staff only.</li>
      </ul>

      <h2>9. Intellectual property</h2>
      <p>
        All photographs, designs, text, logos and the “Arya Sadbhavana” name are owned by or licensed to{" "}
        {site.legalName}. You may not copy, reproduce or use them commercially without our written permission.
        Resellers may share product images for the purpose of selling genuine {site.brand} products only with our
        permission.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of the
        Website or from delays outside our reasonable control (for example courier delays, strikes, natural events).
        Our total liability for any order is limited to the amount you paid for that order. Nothing in these terms
        limits any right you have under the Consumer Protection Act, 2019 or other law that cannot be excluded.
      </p>

      <h2>11. Governing law and disputes</h2>
      <p>
        These terms are governed by the laws of India. Subject to any mandatory consumer rights, the courts at{" "}
        {site.city}, {site.state} have exclusive jurisdiction. We encourage you to contact us first so we can try to
        resolve any issue amicably.
      </p>

      <h2>12. Changes</h2>
      <p>We may update these terms from time to time. The version on the Website on the day you place an order applies to that order.</p>

      <h2>13. Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phoneDisplay}.</p>
    </PolicyPage>
  );
}
