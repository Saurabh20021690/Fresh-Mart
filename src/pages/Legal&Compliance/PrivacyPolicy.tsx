export default function PrivacyPolicy() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Privacy Policy</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        At  Janaai Fresh Mart, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our platform for fresh produce sourcing and delivery.
      </p>

      <Section title="1. Information We Collect">
        <p>We collect essential customer data to facilitate our services and enhance your experience, including:</p>
        <ul>
          <li><strong>Personal Identification:</strong> Name, phone number, and email address.</li>
          <li><strong>Logistics Data:</strong> Delivery addresses and location information.</li>
          <li><strong>Financial Information:</strong> Payment details and billing information.</li>
          <li><strong>Usage & Activity:</strong> Browsing activity on the platform and transaction history.</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <p>The information we gather is used strictly for operational and service-related purposes:</p>
        <ul>
          <li>To facilitate, process, and deliver your orders accurately.</li>
          <li>To improve our service quality and platform performance.</li>
          <li>To personalize your user experience and provide relevant updates.</li>
          <li>To communicate important order status and platform-related notifications.</li>
        </ul>
      </Section>

      <Section title="3. Information Sharing and Disclosure">
        <p>We maintain a strict policy against the sale of user data. Your information is never sold to third parties. We share data only with trusted partners essential for our operations:</p>
        <ul>
          <li><strong>Logistics Providers:</strong> For the physical delivery and fulfillment of your orders.</li>
          <li><strong>Payment Gateways:</strong> To ensure secure and seamless payment processing.</li>
          <li><strong>Operational Partners:</strong> Third-party entities that assist strictly in platform operations and order management.</li>
        </ul>
      </Section>

      <Section title="4. Data Security">
        <p>
          We implement robust security measures to protect your personal and transaction data. Access to sensitive information is restricted to authorized personnel and partners involved in order fulfillment, ensuring your privacy is maintained throughout the sourcing and delivery process.
        </p>
      </Section>

      <Section title="5. Your Rights and Contact">
        <p>
          Users have the right to access and update their personal details at any time. If you have questions regarding your data or wish to exercise your privacy rights, please contact our support team through the  Janaai Fresh Mart platform.
        </p>
      </Section>

      <Section title="6. Policy Updates">
        <p>
           Janaai Fresh Mart reserves the right to update this Privacy Policy periodically to reflect changes in our services or legal requirements. Continued use of our platform constitutes your agreement to the terms outlined here.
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