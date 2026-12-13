import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "Cancellation, return, refund and shipping policy for orders from Arya Sadbhavana (an exclusive collection by Sadbhavana).",
};

export default function RefundPage() {
  return (
    <PolicyPage
      title="Refund & Cancellation Policy"
      intro={`This policy applies to orders placed with ${site.legalName}, trading as ${site.brand}. Please read it with our Terms & Conditions.`}
    >
      <h2>1. Cancellation</h2>
      <ul>
        <li><strong>Before dispatch (ready stock):</strong> you may cancel for any reason before the order is handed to the courier. Contact us on {site.phoneDisplay} or {site.email} with your order details. We refund the amount paid as set out in section 4.</li>
        <li><strong>After dispatch:</strong> the order can no longer be cancelled; please follow the return process below once it arrives.</li>
        <li><strong>Made-to-order, customised, dyed or specially woven items:</strong> cannot be cancelled or refunded once weaving, dyeing or customisation has started. We will tell you when work starts, and any advance paid for such an order is non-refundable from that point except where we are unable to deliver.</li>
        <li>We may cancel an order if an item is unavailable, a pricing error is found, or payment cannot be verified. In that case you receive a full refund of any amount paid.</li>
      </ul>

      <h2>2. Returns and exchanges</h2>
      <p>We accept a return or exchange only in these cases:</p>
      <ul>
        <li>the saree received is <strong>damaged</strong> or <strong>defective</strong> (for example torn, stained, or a weaving fault that is more than normal handloom variation);</li>
        <li>the saree received is <strong>different</strong> from what you ordered (wrong design, colour or fabric).</li>
      </ul>
      <p>To qualify:</p>
      <ul>
        <li>Tell us within <strong>48 hours of delivery</strong> by WhatsApp or email, with your order details and clear photos or an unboxing video showing the issue.</li>
        <li>The saree must be unused, unwashed, with tags and original packing intact.</li>
        <li>Once we verify the issue, we will arrange pickup or ask you to ship the item back, and will offer a replacement (if in stock) or a refund.</li>
      </ul>
      <p>We do not accept returns for change of mind, minor colour variation due to screen settings, natural handloom irregularities, or sarees that have been worn, altered, washed or had falls, pico or blouse stitching done.</p>

      <h2>3. Wholesale orders</h2>
      <p>
        For wholesale lots, please check the goods on receipt. Shortages, wrong designs or transit damage must be
        reported within <strong>48 hours of delivery</strong> with photos. Wholesale goods that match the confirmed order
        are not returnable. Credit notes or replacements for verified issues are handled case by case.
      </p>

      <h2>4. Refunds</h2>
      <ul>
        <li>Approved refunds are made to the <strong>original payment method</strong> (UPI, card, net-banking or bank account) used for the order.</li>
        <li>We initiate the refund within <strong>5–7 business days</strong> of approving the cancellation, or of receiving and inspecting a returned item.</li>
        <li>After we initiate it, the amount typically reaches your account within <strong>5–10 business days</strong>, depending on your bank or payment provider.</li>
        <li>For payments made by bank transfer, the refund is sent to the account the payment came from, or to an account you confirm in writing.</li>
        <li>Shipping charges, if any, are refunded only when the return is due to our error or a damaged / wrong item.</li>
      </ul>

      <h2>5. Shipping</h2>
      <ul>
        <li>We ship across India through reputed courier partners. International shipping is quoted on request.</li>
        <li><strong>Dispatch:</strong> ready-stock items are normally dispatched in about {site.dispatchDays} after confirmed payment. Made-to-order, dyed or customised items take longer, and we will give you an estimate when you order.</li>
        <li><strong>Delivery:</strong> usually 5–7 business days after dispatch within India, depending on the destination. Delays caused by couriers, weather or other events beyond our control are not our liability, but we will help track your parcel.</li>
        <li>We share the tracking details on WhatsApp or email once the order is dispatched.</li>
        <li>Please record an unboxing video when opening a parcel; it helps us resolve damage claims quickly.</li>
      </ul>

      <h2>6. Failed or duplicate payments</h2>
      <p>
        If money was debited but the order was not confirmed, or you were charged twice, write to us with the transaction
        reference. Eligible amounts are refunded to the source account within 5–7 business days of verification.
      </p>

      <h2>7. How to contact us</h2>
      <p>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone / WhatsApp:{" "}
        <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        <br />
        {site.legalLine}
      </p>
    </PolicyPage>
  );
}
