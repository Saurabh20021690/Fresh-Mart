export default function TermsAndConditions() {
 return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Terms & Conditions</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        Welcome to  Janaai Fresh Mart. By accessing or using our platform, you agree to comply with these Terms & Conditions.  Janaai Fresh Mart operates as a technology-enabled fresh produce sourcing and delivery platform serving households, retailers, hotels, restaurants, caterers, and institutional buyers.
      </p>

      <Section title="1. User Responsibilities">
        <p>
          To ensure seamless service, users are responsible for maintaining the accuracy of their account information.
        </p>
        <ul>
          <li>You must provide accurate account details, including contact information.</li>
          <li>Ensure that delivery addresses and payment information are kept up to date to avoid service disruptions.</li>
          <li>Users are responsible for all activities occurring under their account.</li>
        </ul>
      </Section>

      <Section title="2. Product Availability and Pricing">
        <p>
          Our offerings are subject to market dynamics and sourcing conditions.
        </p>
        <ul>
          <li>Product availability, pricing, and promotions may vary based on seasonal sourcing and market conditions.</li>
          <li>Serviceability and delivery timelines are subject to change based on your location and supply chain logistics.</li>
          <li>Final pricing is confirmed at the time of order placement.</li>
        </ul>
      </Section>

      <Section title="3. Order Management">
        <p>
           Janaai Fresh Mart maintains strict standards for transaction security and operational feasibility.
        </p>
        <ul>
          <li>We reserve the right to reject or cancel any order identified as suspicious or fraudulent.</li>
          <li>Orders destined for non-serviceable areas may be canceled at our discretion.</li>
          <li>In cases of cancellation by  Janaai Fresh Mart, applicable refunds will be processed according to our standard cycles.</li>
        </ul>
      </Section>

      <Section title="4. Force Majeure and Liability">
        <p>
          While we strive for timely deliveries, certain events are beyond our reasonable control.
        </p>
        <ul>
          <li> Janaai Fresh Mart is not liable for delays or failures caused by force majeure events, including extreme weather and transportation disruptions.</li>
          <li>We are not responsible for delays resulting from labor strikes or unexpected supplier-side shortages.</li>
          <li>Our liability is limited to the fulfillment or refund of the specific order in question.</li>
        </ul>
      </Section>

      <Section title="5. Governing Law">
        <p>
          These Terms shall be governed by and construed in accordance with the laws of India. Continued use of the  Janaai Fresh Mart platform constitutes your acceptance of these terms and any subsequent updates.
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