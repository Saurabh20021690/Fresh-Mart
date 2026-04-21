export default function DataProtectionGDPR() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Data Protection (GDPR)</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
         Janaai Fresh Mart primarily operates within India and is governed by the Digital Personal Data Protection Act, 2023. We are committed to upholding global data protection standards, including principles found within the EU General Data Protection Regulation (GDPR), for all our users and partners.
      </p>

      <Section title="1. Legal Basis for Processing">
        <p>We process personal data under the following legal foundations:</p>
        <ul>
          <li><strong>Contract Performance:</strong> To process your produce orders, manage your account, and ensure successful delivery.</li>
          <li><strong>Legal Obligation:</strong> Compliance with Indian financial laws, GST requirements, and food safety record-keeping.</li>
          <li><strong>Legitimate Interests:</strong> For platform security, preventing fraudulent orders, and improving our sourcing algorithms.</li>
          <li><strong>Consent:</strong> For sending personalized offers or newsletters, which you can opt out of at any time.</li>
        </ul>
      </Section>

      <Section title="2. Data Controller">
        <p>
           Janaai Fresh Mart acts as the <strong>Data Controller</strong> for all personal information collected. Our Data Protection Officer (DPO) oversees our privacy compliance:
        </p>
        <ul>
          <li>Email: <strong>privacy@ Janaai Fresh Mart.com</strong></li>
          <li>Address:  Janaai Fresh Mart Tech Pvt. Ltd., [Registered Address], India.</li>
        </ul>
      </Section>

      <Section title="3. Your Rights (GDPR & DPDP)">
        <p>Regardless of your location,  Janaai Fresh Mart provides you with robust rights over your data:</p>
        <ul>
          <li><strong>Right to Access:</strong> Request a summary of the personal data we hold about you.</li>
          <li><strong>Right to Correction:</strong> Update or rectify inaccurate or incomplete information.</li>
          <li><strong>Right to Erasure:</strong> Request the deletion of your account and data, subject to legal retention mandates.</li>
          <li><strong>Right to Portability:</strong> Obtain your data in a structured, machine-readable format.</li>
          <li><strong>Right to Withdraw Consent:</strong> Revoke permission for marketing or non-essential data processing.</li>
        </ul>
        <p>To exercise these rights, please contact <strong>privacy@ Janaai Fresh Mart.com</strong>. We aim to respond within 30 days.</p>
      </Section>

      <Section title="4. International Data Transfers">
        <p>
          Your data is primarily stored on secure servers within India. If data is shared with global service providers (e.g., cloud hosting), we ensure:
        </p>
        <ul>
          <li>Standard Contractual Clauses (SCCs) are in place.</li>
          <li>Data processing agreements ensure third parties treat your data with the same level of care we do.</li>
          <li>Compliance with Indian government cross-border data transfer regulations.</li>
        </ul>
      </Section>

      <Section title="5. Data Security & Breach Notification">
        <p>
          In the event of a personal data breach that poses a risk to your privacy,  Janaai Fresh Mart will:
        </p>
        <ul>
          <li>Notify the relevant regulatory authorities in accordance with the DPDP Act and GDPR timelines.</li>
          <li>Communicate directly with affected users via email or app notification.</li>
          <li>Take immediate corrective action to secure the platform and prevent further impact.</li>
        </ul>
      </Section>

      <Section title="6. Retention Periods">
        <p>We retain data only as long as necessary:</p>
        <ul>
          <li><strong>Account Data:</strong> Duration of your active account plus 7 years for financial audit compliance.</li>
          <li><strong>Transaction Records:</strong> 7 years as required by Indian tax (GST) laws.</li>
          <li><strong>Support Tickets:</strong> 2 years following the resolution of the request.</li>
        </ul>
      </Section>

      <Section title="7. Contact & Complaints">
        <p>
          If you have concerns about how your data is handled, you have the right to lodge a complaint with the Data Protection Board of India or your local supervisory authority. We encourage you to contact us first so we can address your concerns directly.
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