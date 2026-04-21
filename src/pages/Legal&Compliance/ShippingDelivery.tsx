export default function ShippingDelivery() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Shipping & Delivery</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
         Janaai Fresh Mart offers reliable fresh produce delivery services for households, retailers, and institutional buyers. Our logistics network is optimized for speed and temperature control to ensure farm-fresh quality reaches your doorstep.
      </p>

      <Section title="1. Service Areas">
        <p>
           Janaai Fresh Mart currently delivers to addresses within our serviceable pin codes. We are continuously expanding our reach to more neighborhoods and business districts.
        </p>
        <ul>
          <li>You can verify serviceability by entering your pin code on the homepage or during checkout.</li>
          <li>We deliver to residential homes, restaurants, hotels, and retail stores within our active zones.</li>
          <li>Delivery to remote or high-traffic areas may be subject to specific time-slot restrictions.</li>
        </ul>
      </Section>

      <Section title="2. Delivery Schedule & Slots">
        <ul>
          <li><strong>Standard Delivery:</strong> Available in multiple slots throughout the day to suit your convenience.</li>
          <li><strong>Morning Fresh Slot:</strong> Orders placed before the daily cut-off are eligible for early morning delivery (typically 6:00 AM – 10:00 AM).</li>
          <li><strong>Operational Days:</strong> We deliver 7 days a week, though slot availability may vary on public holidays.</li>
          <li>Specific delivery windows are selected by the user at the time of checkout.</li>
        </ul>
      </Section>

      <Section title="3. Delivery Charges">
        <ul>
          <li><strong>Free Delivery:</strong> Available for orders exceeding the minimum order value specified for your category (Household vs. Institutional).</li>
          <li><strong>Nominal Delivery Fee:</strong> Applied to orders below the free-shipping threshold to cover logistical costs.</li>
          <li>Fees are clearly displayed in your cart before you finalize the payment.</li>
        </ul>
      </Section>

      <Section title="4. Receiving Your Order">
        <p>Our delivery partners are trained to handle perishables with care:</p>
        <ul>
          <li>Please ensure someone is available to receive the delivery during the chosen time slot.</li>
          <li>For fresh produce, we recommend immediate inspection. Any quality concerns must be raised with the delivery partner at the time of arrival.</li>
          <li>Digital confirmation (OTP or signature) is required to complete the delivery process.</li>
        </ul>
      </Section>

      <Section title="5. Packaging & Freshness">
        <ul>
          <li>Produce is packaged in breathable, eco-friendly, or food-grade materials to maintain shelf life.</li>
          <li>We utilize temperature-controlled transport for sensitive items like leafy greens or dairy.</li>
          <li> Janaai Fresh Mart is committed to a sustainable supply chain and actively works to reduce packaging waste.</li>
        </ul>
      </Section>

      <Section title="6. Delays & Unforeseen Events">
        <p>
          While we strive for 100% on-time delivery, external factors may occasionally cause delays:
        </p>
        <ul>
          <li>Extreme weather conditions or heavy rainfall.</li>
          <li>Unforeseen traffic disruptions or road closures.</li>
          <li>Sudden supply shortages at the farm or sourcing center.</li>
        </ul>
        <p>In such cases, we will notify you immediately via the app or SMS. If a delay is significant, you may have the option to reschedule or cancel the order.</p>
      </Section>

      <Section title="7. Failed Delivery Attempts">
        <ul>
          <li>If the delivery cannot be completed because the user is unavailable, our partner will attempt to contact you.</li>
          <li>For highly perishable items, a second attempt may not be possible on the same day.</li>
          <li>Unsuccessful deliveries due to incorrect addresses or unavailability may incur a re-delivery fee or a partial cancellation charge for perishables.</li>
        </ul>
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