export default function ReturnPolicy() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Return Policy</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        Given the perishable nature of fresh produce,  Janaai Fresh Mart operates a quality-focused return policy. We strive to deliver the freshest items, but if something isn't right, we are here to help. Please review our guidelines below.
      </p>

      <Section title="1. Returnable Conditions">
        <p>Returns or replacements are accepted <strong>only</strong> in the following situations:</p>
        <ul>
          <li><strong>Quality Issues:</strong> Products received are stale, wilted, or showing signs of decay at the time of delivery.</li>
          <li><strong>Wrong Item:</strong> An item different from what was shown in your order was delivered.</li>
          <li><strong>Physical Damage:</strong> Products received with significant crushing or bruising due to transit.</li>
          <li><strong>Missing Items:</strong> Items charged in the invoice but not found in the delivery package.</li>
        </ul>
      </Section>

      <Section title="2. Non-Returnable Items">
        <p>The following cases are not eligible for returns or refunds:</p>
        <ul>
          <li>Perishable items that have been accepted and stored for more than 4 hours post-delivery.</li>
          <li>Products damaged due to improper storage or handling at the customer's end.</li>
          <li>Minor cosmetic variations in natural produce (e.g., slight differences in shape, size, or color).</li>
          <li>Items ordered by mistake by the user.</li>
          <li>Items that have already been washed, cut, or partially consumed.</li>
        </ul>
      </Section>

      <Section title="3. Return Claim Procedure">
        <p>To ensure a quick resolution, please follow these steps:</p>
        <ul>
          <li><strong>Step 1 — Inspection:</strong> We highly recommend inspecting your produce at the time of delivery. You can return unsatisfactory items directly to the delivery partner.</li>
          <li><strong>Step 2 — Reporting:</strong> If you notice an issue later, raise a claim through the "Help Center" on the  Janaai Fresh Mart app or website within 4 hours of delivery.</li>
          <li><strong>Step 3 — Documentation:</strong> Upload clear photos of the affected product and the delivery label to help our quality team verify the claim.</li>
          <li><strong>Step 4 — Approval:</strong> Once verified, we will initiate a replacement in the next available slot or process a refund to your original payment method.</li>
        </ul>
      </Section>

      <Section title="4. Refunds & Credits">
        <ul>
          <li><strong> Janaai Fresh Mart Wallet/Credit:</strong> Approved refunds can be credited instantly to your platform wallet for future use.</li>
          <li><strong>Original Payment Method:</strong> Refunds to bank accounts or cards typically take 5–7 business days depending on your financial institution.</li>
          <li><strong>Institutional Accounts:</strong> For B2B clients, adjustments will be reflected in the next billing cycle or invoice.</li>
        </ul>
      </Section>

      <Section title="5. Cancellations">
        <p>
          Orders can be cancelled through the app until they reach the "Out for Delivery" status. Once the produce has left our sourcing center, cancellations may incur a processing fee due to the perishable nature of the goods.
        </p>
      </Section>

      <Section title="6. Contact Support">
        <p>
          For any immediate concerns regarding your returns, please reach out to our support team via the in-app chat or email us at <strong>support@ Janaai Fresh Mart.com</strong>.
        </p>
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