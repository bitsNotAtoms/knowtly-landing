import Link from "next/link";
import { Email, LegalPage, type LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy Policy", "How Knowtly collects, uses, shares and deletes personal data, including data from Google, Meta and Yelp, and your privacy rights.", "/privacy");

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>Knowtly is an agentic reputation management platform for local businesses. It is operated by BITSNOTATOMS (trade name &ldquo;Bits Not Atoms&rdquo;), an MSME registered in India under Udyam Registration No. UDYAM-BR-06-0072948. In this policy, &ldquo;Knowtly&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean BITSNOTATOMS.</p>
        <p>Registered address: Aashirwad, Property No. 101000571, North Road to Brahmasthan, Mahmadpur, Block Mirzapur Bandwar, Begusarai, Bihar 851129, India.</p>
        <p>Email: <Email />. Parent company website: <a href="https://bitsnotatoms.co">bitsnotatoms.co</a>.</p>
        <p>This policy covers our marketing website at www.knowtly.app and the Knowtly app at app.knowtly.app.</p>
      </>
    ),
  },
  {
    id: "our-roles",
    title: "Our two roles",
    body: (
      <>
        <p>We handle two kinds of personal data, and our responsibility differs for each.</p>
        <ul>
          <li><strong>Controller for account holders.</strong> When you sign up for Knowtly or contact us, we decide how your information is used. We are the controller (a &ldquo;Data Fiduciary&rdquo; under India&rsquo;s DPDP Act) for that data.</li>
          <li><strong>Processor for your customers&rsquo; data.</strong> When a business uploads its customers&rsquo; contact details or connects a review platform, we process that data on the business&rsquo;s behalf and only on its instructions. The business is the controller of that data.</li>
        </ul>
        <p>If you are a customer of a business that uses Knowtly and want to ask about your data, contact that business first. If you contact us, we will pass your request to the business and help it respond.</p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    body: (
      <>
        <h3>Account and billing information</h3>
        <p>Your name, email address, business name, business locations, and billing details such as your plan, invoices and billing contact. Payments are handled by our payment processor, Dodo Payments; we do not store full card numbers.</p>
        <h3>Data from platforms you connect</h3>
        <p>When you connect a platform, we receive only what that platform shares for the features you use. We also store the access tokens needed to keep each connection working.</p>
        <ul>
          <li><strong>Google Business Profile:</strong> your business locations, the reviews left on them, and the replies to those reviews, including replies posted through Knowtly.</li>
          <li><strong>Facebook Pages (through Meta APIs):</strong> Page information, Page ratings and recommendations, and comments.</li>
          <li><strong>WhatsApp Business Platform (through Meta APIs):</strong> your WhatsApp Business account details, business phone number, message templates, and the delivery status of messages Knowtly sends.</li>
          <li><strong>Yelp:</strong> reviews of your business.</li>
        </ul>
        <p>Reviews include the content and the reviewer&rsquo;s name or profile details as the platform shows them.</p>
        <h3>Your customers&rsquo; contact details</h3>
        <p>Names, email addresses and phone numbers that a business gives us so the Request agent can send review requests, plus the delivery status of those messages and any opt-out requests.</p>
        <h3>Audit data</h3>
        <p>The Audit agent collects public information about your business: listings, social profiles, review sentiment, local search rankings across a map grid (geo-grid), website SEO signals, and how AI assistants describe your business. Ranking results can include other businesses that appear in the same searches.</p>
        <h3>Webhook settings</h3>
        <p>If you set up a webhook, we store its URL and the events you chose to send.</p>
        <h3>Usage logs</h3>
        <p>IP address, browser and device type, pages and features used, timestamps, and error logs. We use these to run, secure and fix the service.</p>
        <h3>Marketing site forms</h3>
        <p>Forms on www.knowtly.app may collect your name, email address, business name, industry, number of locations, Google Maps URL, website and message. The site also records first-visit campaign (UTM) parameters, landing page, referrer, and a hashed IP address for rate limiting.</p>
        <h3>Cookies</h3>
        <ul>
          <li><strong>App (app.knowtly.app):</strong> essential cookies only, to keep you signed in and protect your account.</li>
          <li><strong>Marketing site (www.knowtly.app):</strong> a first-party cookie named <code>knowtly_attribution</code>, kept for 30 days, which stores the campaign (UTM) parameters, landing page and referrer from your first visit. On the live site we also use Google Analytics (through Google Tag Manager) and PostHog, which set their own analytics cookies.</li>
        </ul>
        <p>You can block or delete cookies in your browser settings. The marketing site still works without them.</p>
      </>
    ),
  },
  {
    id: "how-we-use-data",
    title: "How we use data",
    body: (
      <ul>
        <li>To provide the features you use: sending review requests, reading reviews, drafting replies and posting the ones you approve, running audits, and sending webhook events to your systems.</li>
        <li>To run your account: sign-in, support, service emails and billing.</li>
        <li>To keep the service secure: preventing abuse, rate limiting, and investigating errors.</li>
        <li>To understand how the service is used, using usage logs, so we can improve it.</li>
        <li>To respond to early-access, audit and contact requests from the marketing site.</li>
        <li>To meet legal obligations, such as tax records.</li>
      </ul>
    ),
  },
  {
    id: "what-we-dont-do",
    title: "What we don't do",
    body: (
      <ul>
        <li>We do not sell personal data.</li>
        <li>We do not use your data, your customers&rsquo; data, or data from connected platforms for advertising, and we do not share it with advertisers or data brokers.</li>
        <li>We do not use data from connected platforms, or your customers&rsquo; data, to train AI models, ours or anyone else&rsquo;s.</li>
        <li>We do not message your customers except as you instruct.</li>
      </ul>
    ),
  },
  {
    id: "google-api-data",
    title: "Google API data",
    body: (
      <>
        <p>Knowtly&rsquo;s use and transfer of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
        <p>In practice, we use Google Business Profile data only to show your reviews, draft and post the replies you approve, and audit your listings. We do not transfer it to others except to provide these features, comply with the law, or as part of a merger or acquisition. Our staff do not read it unless you ask us to, it is needed for security or to comply with the law, or it has been aggregated and anonymised.</p>
      </>
    ),
  },
  {
    id: "meta-platform-data",
    title: "Meta platform data",
    body: (
      <>
        <p>Data we receive from Facebook and the WhatsApp Business Platform through Meta APIs is used only to provide the features you connected, in line with the <a href="https://developers.facebook.com/terms/">Meta Platform Terms</a>. We do not sell it, use it for advertising, or share it with data brokers.</p>
        <p>To disconnect Knowtly from Facebook or WhatsApp, or to have this data deleted, see our <Link href="/data-deletion">Data Deletion</Link> page.</p>
      </>
    ),
  },
  {
    id: "ai-processing",
    title: "AI processing",
    body: (
      <>
        <p>The Reply agent drafts review replies using third-party AI models, accessed through Vercel AI Gateway. We send the review text and the business details needed to write a relevant reply. Vercel AI Gateway and the model provider it routes the request to process this data under their API terms to generate the draft and return it to us.</p>
        <p>Every reply is shown to the business for review, and nothing is posted until the business approves it.</p>
        <p>The Audit agent asks AI assistants about your business, using details such as its name and category, to see how they describe it.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    body: (
      <>
        <p>We share data with the service providers (subprocessors) that run Knowtly. They may use it only to provide their service to us.</p>
        <ul>
          <li><strong>Vercel:</strong> website and app hosting.</li>
          <li><strong>Supabase:</strong> database and authentication.</li>
          <li><strong>Railway:</strong> application hosting.</li>
          <li><strong>Cloudflare:</strong> DNS, network and security services.</li>
          <li><strong>Google Workspace:</strong> business email and documents.</li>
          <li><strong>Vercel AI Gateway:</strong> access to the AI models that draft review replies.</li>
          <li><strong>Twilio:</strong> sending SMS review requests.</li>
          <li><strong>Resend:</strong> sending email, including review requests and marketing-site form confirmations.</li>
          <li><strong>Dodo Payments:</strong> payment processing and billing.</li>
          <li><strong>Google Analytics and PostHog:</strong> analytics on the marketing site only.</li>
        </ul>
        <p>We also share data in these cases:</p>
        <ul>
          <li><strong>Platforms you connect.</strong> Google, Meta and Yelp receive the replies you approve. Meta receives the WhatsApp messages you send through Knowtly.</li>
          <li><strong>Your webhooks.</strong> If you set up a webhook, we send the events you chose to the URL you gave us, such as your CRM.</li>
          <li><strong>Legal reasons.</strong> When the law requires it, or to protect the rights and safety of our users or others.</li>
          <li><strong>Business transfers.</strong> If BITSNOTATOMS is part of a merger or acquisition, data may transfer to the new owner, who must continue to protect it under this policy.</li>
        </ul>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers",
    body: <p>Knowtly is operated from India. Our providers may store and process data in other countries, including countries outside India and outside your own. Where the law requires it, we rely on the safeguards our providers offer for these transfers, such as Standard Contractual Clauses for data from the EEA and UK. We do not transfer data to any country the Government of India restricts under the DPDP Act.</p>,
  },
  {
    id: "retention",
    title: "Retention",
    body: (
      <>
        <p>We keep your data while your account is active. We delete it within 30 days after you close your account or ask us to delete it, unless the law requires us to keep it longer (for example, billing and tax records).</p>
        <p>Businesses can ask us to delete their customers&rsquo; data at any time. Marketing-site enquiries are deleted within 30 days of a request. See the <Link href="/data-deletion">Data Deletion</Link> page for details.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: <p>Data is encrypted in transit using HTTPS. Access to production systems and personal data is limited to people who need it to run the service. Our infrastructure providers encrypt stored data. No system is perfectly secure. If a breach affects your data, we will notify you and the relevant authorities as the law requires.</p>,
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <h3>India (Digital Personal Data Protection Act, 2023)</h3>
        <p>You can ask for a summary of the personal data we hold about you and how we use it. You can also ask us to correct, complete, update or erase it, withdraw consent you have given, and nominate someone to exercise these rights if you die or become unable to. You can raise a grievance with us. If we do not resolve it, you can complain to the Data Protection Board of India.</p>
        <h3>EEA and UK (GDPR)</h3>
        <p>You can ask to access, correct or erase your data, restrict or object to how we use it, and receive it in a portable format. Where we rely on your consent, you can withdraw it. We process data to perform our contract with you, for our legitimate interests (such as security and improving the service), to meet legal obligations, and with your consent where we ask for it. You can complain to your local data protection authority.</p>
        <h3>California and other US states</h3>
        <p>You can ask to know what personal information we collect and how we use it, and you can ask us to delete or correct it. We do not sell personal information or share it for cross-context behavioural advertising. We will not treat you differently for using these rights.</p>
        <h3>How to use your rights</h3>
        <p>Email <Email /> from the email address on your account and tell us what you want us to do. We may need to confirm your identity first. We will respond within the time the applicable law requires.</p>
        <p>If your data was uploaded by a business that uses Knowtly, contact that business. If you contact us instead, we will pass your request to them.</p>
        <h3>Grievance Officer</h3>
        <p>Grievance Officer, BITSNOTATOMS, at the registered address above. Email: <Email />.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Knowtly is not for anyone under 18. We do not knowingly collect personal data from children. If you believe a child has given us personal data, email <Email /> and we will delete it.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>When we update this policy, we change the &ldquo;Last updated&rdquo; date above. If a change materially affects how we use your data, we will email account holders before it takes effect.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: <p>For privacy questions or requests, email <Email /> or write to BITSNOTATOMS at the registered address above.</p>,
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" effective="8 December 2026" updated="8 December 2026" intro={<p>This policy explains what personal data Knowtly collects, how we use it, who we share it with, and the choices and rights you have.</p>} sections={sections} />;
}
