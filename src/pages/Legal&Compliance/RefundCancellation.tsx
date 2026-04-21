export default function RefundCancellation() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Refund & Cancellation</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
         Janaai Fresh Mart is committed to a fair and transparent experience for all our users. This policy outlines the conditions under which orders may be canceled and refunds processed for our fresh produce platform.
      </p>

      <Section title="1. Order Cancellation Window">
        <p>
          To ensure we can manage the freshness of our inventory, orders may be canceled only before they enter the processing and dispatch stage.
        </p>
        <ul>
          <li><strong>Standard Orders:</strong> May be canceled through the "My Orders" section of the app before the status changes to "Processing."</li>
          <li><strong>Scheduled Deliveries:</strong> Must be canceled or rescheduled at least 12 hours before the start of the selected delivery slot.</li>
          <li>Once an order is "Out for Delivery," cancellations are not permitted due to the perishable nature of the goods.</li>
        </ul>
      </Section>

      <Section title="2.  Janaai Fresh Mart-Initiated Cancellations">
        <p>We reserve the right to cancel orders under specific operational circumstances:</p>
        <ul>
          <li><strong>Quality Failure:</strong> If the produce does not meet our strict quality standards during the final pre-dispatch check.</li>
          <li><strong>Sourcing Shortages:</strong> Unavailability of fresh stock from our farm partners.</li>
          <li><strong>Logistical Constraints:</strong> Sudden road closures, extreme weather, or inability to reach the delivery location.</li>
          <li><strong>Security:</strong> Suspected fraudulent activity or unauthorized payment attempts.</li>
        </ul>
        <p>In these cases, a <strong>full refund</strong> will be initiated immediately to your  Janaai Fresh Mart wallet or original payment method.</p>
      </Section>

      <Section title="3. Refund Eligibility">
        <p>Refunds are processed in the following scenarios:</p>
        <ul>
          <li><strong>Substandard Quality:</strong> Products received are damaged, wilted, or spoiled (reported within 4 hours of delivery).</li>
          <li><strong>Incorrect Items:</strong> The product delivered does not match the item listed in your order confirmation.</li>
          <li><strong>Missing Items:</strong> Items were charged but not found in the delivery package.</li>
          <li><strong>Duplicate Transactions:</strong> Multiple charges for a single order confirmed by our payment gateway.</li>
        </ul>
      </Section>

      <Section title="4. Non-Refundable Scenarios">
        <p>Refunds will <strong>not</strong> be issued for:</p>
        <ul>
          <li>Cancellations requested after the order has been dispatched.</li>
          <li>Issues reported more than 4 hours after a successful delivery confirmation.</li>
          <li>Change of mind or incorrect selection of product/quantity by the user.</li>
          <li>Minor natural variations in the appearance of produce (size, color, or shape) that do not affect quality.</li>
          <li>Products that have been washed, cooked, or partially consumed.</li>
        </ul>
      </Section>

      <Section title="5. Refund Process & Timeline">
        <ul>
          <li><strong> Janaai Fresh Mart Wallet:</strong> Approved refunds are credited instantly and can be used for your next purchase.</li>
          <li><strong>Bank/Card Refunds:</strong> Processed within <strong>5–7 business days</strong>, depending on your bank’s internal cycles.</li>
          <li><strong>UPI/Wallets:</strong> Typically reflected within 24–48 hours post-approval.</li>
        </ul>
      </Section>

      <Section title="6. How to Raise a Claim">
        <p>To initiate a refund or report a cancellation issue:</p>
        <ul>
          <li><strong>In-App Support:</strong> Use the "Help & Support" or "Report Issue" button on the specific order page.</li>
          <li><strong>Email:</strong> Reach out to <strong>support@ Janaai Fresh Mart.com</strong> with your Order ID and supporting photos.</li>
        </ul>
        <p>Our customer success team reviews all claims within 24 hours.</p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-base font-bold text-foreground mb-3">{title}</h3>
      <div className="text-sm text-foreground/80 space-y-3 [&_ul]:mt-2 [&_ul]:ml-5 [&_ul]:space-y-2 [&_ul]:list-disc [&_li]:text-foreground/80">
        {children}
      </div>
    </div>
  );
}