import Link from "next/link";
import { Email, LegalPage, type LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms of Service", "The terms for using Knowtly, including customer messaging consent, review platform policies, AI output, billing and liability.", "/terms");

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "About these terms",
    body: (
      <>
        <p>These Terms of Service are an agreement between you and BITSNOTATOMS (trade name &ldquo;Bits Not Atoms&rdquo;), an MSME registered in India under Udyam Registration No. UDYAM-BR-06-0072948, with its registered address at Aashirwad, Property No. 101000571, North Road to Brahmasthan, Mahmadpur, Block Mirzapur Bandwar, Begusarai, Bihar 851129, India. In these terms, &ldquo;Knowtly&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean BITSNOTATOMS.</p>
        <p>By creating an account or using Knowtly, you agree to these terms. If you use Knowtly for a business, you agree on that business&rsquo;s behalf and confirm you have authority to do so. Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal data.</p>
      </>
    ),
  },
  {
    id: "the-service",
    title: "The service",
    body: (
      <>
        <p>Knowtly is an agentic reputation management and local SEO platform for local businesses, in early access. The product app is at app.knowtly.app. The first release includes:</p>
        <ul>
          <li><strong>Remy, your Reviews agent:</strong> sends one review request to every customer by WhatsApp or email, plus one reminder. It brings Google and Facebook reviews into one inbox and drafts replies in your voice and the reviewer&rsquo;s language. Positive replies post automatically; negative public replies and private complaint responses wait for approval.</li>
          <li><strong>Milo, your Local SEO agent:</strong> keeps your Google Business Profile complete, schedules weekly posts with your approval, tracks Maps rank weekly for up to five keywords and shows profile performance. Profile edits and posts go live only after you approve.</li>
          <li><strong>Arya, your Audit agent:</strong> scores your Google Business Profile against three nearby competitors, checks name, address and phone consistency across Google, your website, Facebook and Yelp, assigns a ranked fix plan and re-audits monthly.</li>
          <li><strong>Webhooks and Zapier:</strong> start review requests when a job is marked done in your existing software, with CSV upload as a backup.</li>
        </ul>
        <p>US text message (SMS) requests, US Yelp monitoring with one-tap posting, website review widgets, separate satisfaction surveys, a staff leaderboard, AI recommendation checks, directory updates, website SEO and AI-search audits, social profile audits and weekly competitor summaries are coming soon. We never ask for Yelp reviews.</p>
        <p>Public replies never share customer details, admit fault or offer refunds. For legal businesses, they never confirm or imply a client relationship.</p>
        <p>We may add, change or remove features. If we remove a feature you rely on, we will tell you in advance where we reasonably can.</p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility",
    body: <p>You must be at least 18 and able to enter a binding contract. Knowtly is for businesses, not personal or household use.</p>,
  },
  {
    id: "accounts",
    title: "Accounts",
    body: <p>Give accurate account information and keep it up to date. Keep your sign-in details secure. You are responsible for activity under your account, including actions taken by people you let use it. Tell us at <Email /> straight away if you think someone has accessed your account without permission.</p>,
  },
  {
    id: "your-responsibilities",
    title: "Your responsibilities",
    body: (
      <>
        <h3>Consent before we message your customers</h3>
        <p>Knowtly sends review requests on your behalf, so you must have your customers&rsquo; permission before it contacts them.</p>
        <ul>
          <li>Only upload contact details you collected lawfully, with any consent the law requires for the channel you use.</li>
          <li>For WhatsApp, and for US SMS when it becomes available, you must have the customer&rsquo;s opt-in consent to receive messages from your business on that channel.</li>
          <li>Honour opt-out requests promptly, including those received in reply to Knowtly messages. Do not upload contacts who have opted out.</li>
          <li>Follow the laws on commercial messages that apply where your customers are.</li>
        </ul>
        <h3>Platform rules and review laws</h3>
        <p>You must follow the <a href="https://business.whatsapp.com/policy">WhatsApp Business Messaging Policy</a>, Google&rsquo;s review and content policies, and the US Federal Trade Commission&rsquo;s rules on consumer reviews, along with any similar laws that apply to you. In particular, you must not:</p>
        <ul>
          <li><strong>Gate reviews:</strong> restrict public review options based on sentiment, or select request recipients based on their expected ratings. Every customer must get the same request and review options.</li>
          <li><strong>Post fake reviews:</strong> write, buy or arrange reviews that do not reflect a real customer&rsquo;s genuine experience.</li>
          <li><strong>Incentivise reviews:</strong> offer discounts, gifts, payments or other rewards in exchange for a review.</li>
        </ul>
        <h3>Replies you approve</h3>
        <p>You are responsible for every reply you approve, including what it says about your customers. Check each draft before approving it and do not disclose a customer&rsquo;s private information in a public reply.</p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>Do not use Knowtly to:</p>
        <ul>
          <li>send spam or messages to people who have not agreed to hear from you;</li>
          <li>post content that is unlawful, defamatory, harassing, hateful or misleading;</li>
          <li>impersonate anyone, or manage listings or pages you are not authorised to manage;</li>
          <li>break the law or the terms of any connected platform;</li>
          <li>access other customers&rsquo; data, probe or disrupt our systems, or get around usage limits;</li>
          <li>copy, resell or reverse engineer Knowtly, or use it to build a competing product.</li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-platforms",
    title: "Third-party platforms",
    body: <p>Knowtly connects to platforms run by others, including Google and Meta (Facebook and WhatsApp), with US Yelp monitoring and one-tap posting coming soon. Their terms and policies apply to your use of them, and you are responsible for following them. These platforms can change, limit or withdraw their APIs at any time, so we cannot guarantee that any integration will stay available or work without interruption. Knowtly is not affiliated with or endorsed by these platforms.</p>,
  },
  {
    id: "ai-output",
    title: "AI output",
    body: <p>Reply drafts are written by AI and can be inaccurate, incomplete or inappropriate. Positive replies post automatically in your approved voice; negative replies wait for your approval. Read drafts that need approval before approving them. Google profile edits and posts also need approval before going live. Audit results and rankings are estimates based on data available at the time and can vary. We do not guarantee any particular rating, ranking or number of reviews.</p>,
  },
  {
    id: "fees",
    title: "Fees and billing",
    body: (
      <>
        <p>Plans, prices and billing details are listed on our <Link href="/pricing">pricing page</Link>. Payments are processed by Dodo Payments.</p>
        <p>If a payment is overdue, we may suspend paid features until it is paid.</p>
      </>
    ),
  },
  {
    id: "suspension-termination",
    title: "Suspension and termination",
    body: (
      <>
        <p>You can stop using Knowtly and close your account at any time by emailing <Email />.</p>
        <p>We may suspend or close your account if you break these terms, if your use puts other users, recipients or our platform connections at risk, if payment is overdue, or if the law requires it. Where reasonable, we will tell you first and give you a chance to fix the problem.</p>
        <p>When your account closes, your access ends and we delete your data as described in our <Link href="/privacy">Privacy Policy</Link> and on the <Link href="/data-deletion">Data Deletion</Link> page. Sections that by their nature should survive (including intellectual property, confidentiality, disclaimers, limitation of liability, indemnity and governing law) continue to apply.</p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property and feedback",
    body: (
      <>
        <p>We own Knowtly, including its software, design and content. You may use it only as these terms allow.</p>
        <p>You own your content: your business information, customer lists, and the replies you approve. You give us permission to use it only to provide and secure Knowtly for you.</p>
        <p>If you send us feedback or suggestions, we may use them freely, without any obligation to you.</p>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: <p>Each of us will keep the other&rsquo;s non-public information confidential and use it only for purposes of this agreement. This does not cover information that is already public, was already known to the recipient, is received lawfully from someone else, or must be disclosed by law. If the law requires disclosure, the disclosing party will give notice where it is allowed to.</p>,
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: <p>Knowtly is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we disclaim all warranties not stated in these terms, including fitness for a particular purpose and uninterrupted or error-free operation. Nothing in these terms limits rights you have under law that cannot be waived.</p>,
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>To the extent the law allows:</p>
        <ul>
          <li>neither of us is liable for indirect, incidental, special or consequential losses, or for lost profits, revenue, goodwill or data;</li>
          <li>our total liability for all claims relating to Knowtly is limited to the amount you paid us in the 12 months before the event giving rise to the claim.</li>
        </ul>
        <p>These limits do not apply to liability that cannot be limited by law, such as liability for fraud.</p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: <p>You will defend and compensate us against claims, losses and costs (including reasonable legal fees) that arise from the content and contact details you provide, messages sent to your customers at your instruction, replies you approve, or your breach of these terms, applicable law or a connected platform&rsquo;s policies.</p>,
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    body: <p>These terms are governed by the laws of India. The courts at Bengaluru, Karnataka, India, have exclusive jurisdiction over any dispute arising from these terms or your use of Knowtly.</p>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: <p>We may update these terms. We will change the &ldquo;Last updated&rdquo; date above and, for material changes, email account holders before the changes take effect. If you keep using Knowtly after that, you accept the updated terms.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: <p>Questions about these terms: email <Email /> or write to BITSNOTATOMS at the registered address above.</p>,
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of Service" path="/terms" effective="8 December 2026" updated="8 December 2026" intro={<p>These terms set out the rules for using Knowtly: what we provide, what you are responsible for, and what happens if something goes wrong.</p>} sections={sections} />;
}
