
 export default function Disclaimer() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Disclaimer</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        The information provided on the  Janaai Fresh Mart platform is for general informational purposes regarding our fresh produce sourcing and delivery services. By using our platform, you acknowledge and accept the following disclaimers.
      </p>

      <Section title="1. Product Representation">
        <p>
          Agricultural produce is subject to natural variations in size, color, and texture. While we strive to provide high-quality fresh goods, the products delivered may differ slightly from the images or descriptions shown on the platform.
        </p>
        <ul>
          <li>Images are representative and are intended to provide a general idea of the product category.</li>
          <li>Variations may occur due to seasonal changes, regional sourcing, and the nature of fresh perishables.</li>
        </ul>
      </Section>

      <Section title="2. Pricing and Availability">
        <p>
           Janaai Fresh Mart operates in a dynamic market environment where supply and demand fluctuate daily.
        </p>
        <ul>
          <li>Product prices and availability are subject to change without prior notice based on market conditions.</li>
          <li>While we aim for 100% accuracy, we do not warrant that all pricing or stock levels are error-free at the moment of browsing.</li>
          <li>In the event of a significant pricing error,  Janaai Fresh Mart reserves the right to cancel the order and provide a full refund.</li>
        </ul>
      </Section>

      <Section title="3. Delivery Timelines">
        <p>
          Delivery schedules provided at checkout are estimates. While we use technology-enabled logistics to ensure speed,  Janaai Fresh Mart is not liable for delays caused by external factors such as weather, traffic, or transportation disruptions.
        </p>
      </Section>

      <Section title="4. Regulatory Compliance (FSSAI)">
        <p>
           Janaai Fresh Mart operates in compliance with the Food Safety and Standards Authority of India (FSSAI) guidelines. However, institutional buyers and retailers are responsible for ensuring their own storage and handling practices comply with local health and safety regulations once the produce is delivered.
        </p>
      </Section>

      <Section title="5. No Warranties">
        <p>
          To the maximum extent permitted by law,  Janaai Fresh Mart provides its services on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the continuous uninterrupted operation of the platform or the absolute accuracy of all third-party sourced data.
        </p>
      </Section>

      <Section title="6. Limitation of Liability">
        <p>
           Janaai Fresh Mart shall not be held liable for any indirect or consequential losses resulting from the use of our platform or the consumption of products, beyond the replacement value or refund of the specific order placed.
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


