export default function AcceptableUsePolicy() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Acceptable Use Policy</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        This Acceptable Use Policy ("AUP") governs the use of the  Janaai Fresh Mart platform by all registered users. By accessing our services, you agree to comply with this policy. Violations may result in the suspension or termination of your account to protect the integrity of our community and supply chain.
      </p>

      <Section title="1. Authorized Use">
        <p>The  Janaai Fresh Mart platform is intended for the procurement of fresh produce and related goods. Authorized uses include:</p>
        <ul>
          <li>Ordering fresh produce for personal household consumption or legitimate business operations.</li>
          <li>Managing personal or business profiles, delivery preferences, and order history.</li>
          <li>Accessing digital receipts, invoices, and quality documentation.</li>
          <li>Engaging with our customer support team for genuine service inquiries.</li>
        </ul>
      </Section>

      <Section title="2. Prohibited Activities">
        <p>Users are strictly prohibited from using the  Janaai Fresh Mart platform for:</p>
        <ul>
          <li><strong>Deceptive Practices:</strong> Providing false identity information, misrepresenting business credentials, or engaging in payment fraud.</li>
          <li><strong>Market Manipulation:</strong> Placing bulk orders with no intent to accept delivery to manipulate local stock levels or pricing.</li>
          <li><strong>Data Extraction:</strong> Using automated bots, scrapers, or crawlers to extract pricing, inventory data, or proprietary content.</li>
          <li><strong>System Abuse:</strong> Attempting to bypass security protocols, gain unauthorized access to other user accounts, or disrupt platform infrastructure.</li>
          <li><strong>Commercial Misuse:</strong> Reselling produce purchased from the platform without proper licensing or authorization from  Janaai Fresh Mart.</li>
          <li><strong>Regulatory Violations:</strong> Using the platform to procure items in violation of FSSAI guidelines or local food safety laws.</li>
          <li><strong>Harassment:</strong> Using abusive or threatening language toward  Janaai Fresh Mart delivery partners or support staff.</li>
        </ul>
      </Section>

      <Section title="3. Account Security & Integrity">
        <ul>
          <li>Users are responsible for safeguarding their login credentials and any activity occurring under their account.</li>
          <li>You must notify  Janaai Fresh Mart immediately at <strong>security@ Janaai Fresh Mart.com</strong> if you suspect any unauthorized use of your account.</li>
          <li>Creating multiple accounts to exploit promotional codes or referral bonuses is considered a violation of this policy.</li>
        </ul>
      </Section>

      <Section title="4. Order & Delivery Conduct">
        <ul>
          <li>Maintain a reasonable order-to-delivery ratio. Repeated cancellations or refusal of fresh produce at the doorstep without valid quality reasons may lead to account review.</li>
          <li>Reporting quality issues must be done in good faith. Abuse of the refund and replacement process is strictly monitored.</li>
          <li>Ensure a safe and accessible environment for our delivery partners when they arrive at your location.</li>
        </ul>
      </Section>

      <Section title="5. Enforcement & Consequences">
        <p> Janaai Fresh Mart reserves the right to:</p>
        <ul>
          <li>Investigate any suspected breach of this AUP.</li>
          <li>Issue warnings or temporarily suspend access to certain platform features.</li>
          <li>Permanently terminate accounts found to be in serious or repeated violation.</li>
          <li>Coordinate with legal authorities in cases of significant fraud or illegal procurement.</li>
        </ul>
      </Section>

      <Section title="6. Reporting Misuse">
        <p>
          If you encounter any suspicious activity or believe another user is violating these terms, please report it to our compliance team at <strong>compliance@ Janaai Fresh Mart.com</strong>. We value your help in keeping the  Janaai Fresh Mart community safe and reliable.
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
