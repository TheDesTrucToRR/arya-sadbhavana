import type { Metadata } from "next";
import PolicyPage, { BusinessBlock } from "@/components/PolicyPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Arya Sadbhavana (an exclusive collection by Sadbhavana) collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro={`This policy explains how ${site.legalName}, trading as ${site.brand} (“we”, “us”), collects, uses, stores and protects personal information when you use ${site.url.replace("https://", "")} (the “Website”).`}
    >
      <h2>1. Information we collect</h2>
      <ul>
        <li><strong>Enquiry details you give us:</strong> name, firm / showroom name, GSTIN (optional), city, phone number, email (if provided) and the list of sarees and quantities you enquire about, plus any notes.</li>
        <li><strong>Messages you send us</strong> by WhatsApp, phone or email.</li>
        <li><strong>Order and billing details</strong> if you place an order: delivery address, billing name, GSTIN for tax invoices, and payment status. Card, UPI and bank details are entered on our payment partner&apos;s secure pages and are <strong>not</strong> stored by us.</li>
        <li><strong>Technical data:</strong> browser type, device, pages visited and approximate location (from IP address), collected through standard server logs and similar technologies.</li>
        <li><strong>Local storage:</strong> your Enquiry Bag is saved in your browser&apos;s local storage on your device so it is still there when you return. It is not sent to us until you submit an enquiry.</li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To respond to enquiries and send price, availability and dispatch information.</li>
        <li>To process, deliver and invoice orders, and to handle returns, refunds and complaints.</li>
        <li>To comply with tax, accounting and other legal obligations (for example GST invoicing).</li>
        <li>To prevent fraud and keep the Website secure.</li>
        <li>To improve the Website and our catalogue.</li>
        <li>To contact you about your enquiry or order. We will send marketing messages only if you have agreed to receive them, and you can opt out at any time.</li>
      </ul>

      <h2>3. Sharing of information</h2>
      <p>We do not sell your personal information. We share it only where needed to run the business:</p>
      <ul>
        <li><strong>Service providers</strong> that host the Website, store catalogue content, deliver email, process payments or ship orders (for example hosting, content management, email-delivery, payment-gateway and courier partners). They may use your information only to provide their service to us.</li>
        <li><strong>Authorities</strong>, where required by law, court order or to protect our legal rights.</li>
      </ul>
      <p>
        Online payments, where offered, are processed by an RBI-authorised payment gateway. Payment details are handled
        by the gateway under its own security and privacy practices.
      </p>

      <h2>4. Cookies and similar technologies</h2>
      <p>
        The Website uses only the cookies and local-storage entries needed for it to work (for example remembering your
        Enquiry Bag). If we add analytics or advertising tools in future, we will update this policy. You can clear
        local data or block cookies in your browser settings; some features may then not work as intended.
      </p>

      <h2>5. Data retention</h2>
      <p>
        We keep enquiry records for as long as needed to respond and for a reasonable period afterwards. Order and
        invoice records are kept for the period required under Indian tax and company law. After that, data is deleted
        or anonymised.
      </p>

      <h2>6. Security</h2>
      <p>
        The Website is served over HTTPS. We limit access to personal information to people who need it and use
        reputable providers. No method of transmission or storage is completely secure, so we cannot guarantee absolute
        security.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you may ask us to give you
        a summary of the personal data we hold about you, correct inaccurate data, delete data we no longer need, or
        withdraw consent you have given. Write to us using the details below; we will respond within a reasonable time.
      </p>

      <h2>8. Children</h2>
      <p>The Website is not directed at children under 18 and we do not knowingly collect their personal information.</p>

      <h2>9. Third-party links</h2>
      <p>
        The Website may link to third-party services such as WhatsApp or Instagram. Their privacy practices are
        governed by their own policies.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>We may update this policy from time to time. The “Last updated” date above shows the latest version.</p>

      <h2>11. Contact</h2>
      <BusinessBlock />
    </PolicyPage>
  );
}
