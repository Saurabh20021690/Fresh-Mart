export default function CookiePolicy() {
  return (
    <article className="prose prose-sm max-w-none text-foreground">
      <h2 className="text-2xl font-bold text-foreground mb-1">Cookie Policy</h2>
      <p className="text-xs text-muted-foreground mb-6">Last Updated: April 10, 2026</p>

      <p className="text-sm text-foreground/80 mb-6">
        This Cookie Policy explains how  Janaai Fresh Mart uses cookies and similar tracking technologies on our platform. By using the  Janaai Fresh Mart Platform, you consent to the use of cookies as described in this policy to help us deliver fresh produce more efficiently.
      </p>

      <Section title="1. What Are Cookies?">
        <p>
          Cookies are small text files placed on your device by a website when you visit it. They are widely used to make websites work efficiently, provide a better user experience, and give website owners information about how their platform is being used.
        </p>
      </Section>

      <Section title="2. Types of Cookies We Use">
        <p><strong>Essential Cookies (Always Active)</strong></p>
        <p>These cookies are necessary for the  Janaai Fresh Mart platform to function and cannot be turned off. They include:</p>
        <ul>
          <li>Session cookies to maintain your logged-in state.</li>
          <li>Security cookies for fraud prevention and secure checkout.</li>
          <li>Cart session cookies to ensure your fresh produce selection is preserved during your shop.</li>
        </ul>

        <p className="mt-4"><strong>Performance & Analytics Cookies</strong></p>
        <p>These help us optimize our delivery routes and platform speed:</p>
        <ul>
          <li>Tracking popular products and navigation paths (Google Analytics).</li>
          <li>Error and performance monitoring to prevent app crashes.</li>
          <li>A/B testing for UI improvements to make your shopping experience faster.</li>
        </ul>

        <p className="mt-4"><strong>Functional Cookies</strong></p>
        <ul>
          <li>Remembering your preferred delivery timing and region.</li>
          <li>Saved delivery addresses for faster checkout.</li>
          <li>Personalized produce recommendations based on your previous orders.</li>
        </ul>

        <p className="mt-4"><strong>Marketing Cookies (Optional)</strong></p>
        <ul>
          <li>Tracking the effectiveness of our seasonal promotions and farm-to-table campaigns.</li>
          <li>Measurement of referral rewards and promotional coupon usage.</li>
        </ul>
      </Section>

      <Section title="3. Third-Party Cookies">
        <p>Some cookies on our platform are set by third-party services we use, including:</p>
        <ul>
          <li><strong>Google Analytics</strong> — To understand regional demand for fresh goods.</li>
          <li><strong>Payment Processors</strong> — Secure transaction cookies from our payment gateway partners.</li>
          <li><strong>Customer Support Tools</strong> — To enable live chat and support ticket functionality.</li>
          <li><strong>Map Services</strong> — To provide accurate location-based delivery tracking.</li>
        </ul>
        <p>These third parties have their own privacy policies which we encourage you to review.</p>
      </Section>

      <Section title="4. Managing Your Cookie Preferences">
        <p>You can manage your cookie preferences in the following ways:</p>
        <ul>
          <li><strong>Browser Settings:</strong> Most browsers allow you to block or delete cookies through their settings menu.</li>
          <li><strong>App Settings:</strong> Adjust tracking preferences within the  Janaai Fresh Mart mobile app settings.</li>
          <li><strong>Opt-out Tools:</strong> Use industry-standard opt-out browser add-ons to prevent specific analytics tracking.</li>
        </ul>
        <p>Please note that disabling essential cookies may prevent you from placing orders or accessing your account.</p>
      </Section>

      <Section title="5. Cookie Retention">
        <p>Retention periods vary based on the cookie's purpose:</p>
        <ul>
          <li><strong>Session Cookies:</strong> Expire when you close your browser or app.</li>
          <li><strong>Persistent Cookies:</strong> Retained for up to 12 months to remember your login and preferences.</li>
          <li><strong>Analytics Cookies:</strong> Typically retained for up to 24 months to help us track seasonal trends.</li>
        </ul>
      </Section>

      <Section title="6. Updates to This Policy">
        <p>
          We may update this Cookie Policy periodically to reflect changes in our technology or compliance requirements. We will notify you of significant changes via a platform banner or email.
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