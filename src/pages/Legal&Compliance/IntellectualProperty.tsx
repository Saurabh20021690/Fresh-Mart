export default function IntellectualProperty() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Intellectual Property</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
         Janaai Fresh Mart respects intellectual property rights and expects all platform users to do the same. This policy describes  Janaai Fresh Mart's ownership of platform content and the terms under which it may be used by households and institutional buyers.
      </p>

      <Section title="1.  Janaai Fresh Mart Owned Content">
        <p>
          All content on the  Janaai Fresh Mart platform is the exclusive intellectual property of  Janaai Fresh Mart or its licensors, including but not limited to:
        </p>
        <ul>
          <li>The  Janaai Fresh Mart name, logo, brand identity, and trade dress.</li>
          <li>Platform design, layout, UI/UX elements, and visual style.</li>
          <li>Proprietary product photography and descriptions.</li>
          <li>Sourcing algorithms, delivery optimization models, and logistics data.</li>
          <li>Software code, APIs, and platform architecture.</li>
        </ul>
        <p>All rights are reserved. No content may be reproduced, distributed, or adapted without prior written consent.</p>
      </Section>

      <Section title="2. Permitted Use">
        <p>
           Janaai Fresh Mart grants users a limited, non-exclusive, non-transferable, revocable license to:
        </p>
        <ul>
          <li>Access and use the platform for personal household or business procurement activities.</li>
          <li>Download digital receipts, invoices, and order history for personal or tax records.</li>
          <li>Share product links through social media or direct communication for non-commercial purposes.</li>
        </ul>
      </Section>

      <Section title="3. Prohibited Use">
        <p>You are strictly prohibited from:</p>
        <ul>
          <li>Copying, scraping, or systematically extracting pricing, inventory data, or content via automated bots or crawlers.</li>
          <li>Reverse engineering or disassembling any part of the  Janaai Fresh Mart software or mobile application.</li>
          <li>Using  Janaai Fresh Mart branding, logos, or content in your own marketing materials without explicit permission.</li>
          <li>Creating derivative works based on  Janaai Fresh Mart's platform design or visual assets.</li>
        </ul>
      </Section>

      <Section title="4. User-Submitted Content">
        <p>
          By submitting content to  Janaai Fresh Mart (such as product reviews, photos, or feedback), you grant  Janaai Fresh Mart a worldwide, royalty-free license to use, reproduce, and display that content in connection with platform operations and marketing.
        </p>
        <ul>
          <li>You represent that you own or have the rights to any content you submit.</li>
          <li>Personal data submitted alongside content remains protected as per our Privacy Policy.</li>
        </ul>
      </Section>

      <Section title="5. Third-Party IP">
        <p>
          The  Janaai Fresh Mart platform may display trademarks or brand names belonging to specific produce brands or third-party manufacturers. These marks remain the property of their respective owners and are used for identification and sourcing transparency only.
        </p>
      </Section>

      <Section title="6. Reporting IP Violations">
        <p>
          If you believe that content on the  Janaai Fresh Mart platform infringes your intellectual property rights, please contact our support team with the following:
        </p>
        <ul>
          <li>A description of the protected work you believe has been infringed.</li>
          <li>The specific location or URL on our platform where the material appears.</li>
          <li>Your contact information and a statement of good faith belief regarding the infringement.</li>
        </ul>
        <p>We aim to investigate and address all valid IP concerns within 5 business days.</p>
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