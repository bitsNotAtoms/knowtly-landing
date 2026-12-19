import Link from "next/link";
import { Email, LegalPage, type LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Data Deletion", "How to disconnect Knowtly from Facebook, WhatsApp and Google, and how to ask us to delete your data.", "/data-deletion");

const sections: LegalSection[] = [
  {
    id: "disconnect-facebook",
    title: "Disconnect Facebook",
    body: (
      <>
        <ol>
          <li>On Facebook, open <strong>Settings</strong>.</li>
          <li>Go to <strong>Business Integrations</strong>.</li>
          <li>Find <strong>Knowtly</strong>, select <strong>Remove</strong>, and confirm.</li>
        </ol>
        <p>This stops Knowtly reading or posting to your Facebook Page. It does not delete data we already hold. To delete that too, <a href="#request-deletion">send a deletion request</a>.</p>
      </>
    ),
  },
  {
    id: "disconnect-whatsapp",
    title: "Disconnect WhatsApp",
    body: (
      <>
        <ol>
          <li>Open <a href="https://business.facebook.com/settings">Meta Business Settings</a> for the business that owns your WhatsApp Business account.</li>
          <li>Go to <strong>Accounts</strong> &rarr; <strong>WhatsApp accounts</strong> and select your account.</li>
          <li>Open the <strong>Partners</strong> tab, find <strong>Knowtly</strong>, and remove it.</li>
        </ol>
        <p>Knowtly can then no longer send WhatsApp messages from your number. If you cannot find the option, email <Email /> and we will disconnect it on our side.</p>
      </>
    ),
  },
  {
    id: "disconnect-google",
    title: "Disconnect Google",
    body: (
      <>
        <ol>
          <li>Go to <a href="https://myaccount.google.com/connections">myaccount.google.com/connections</a> while signed in to the Google account you connected.</li>
          <li>Select <strong>Knowtly</strong>.</li>
          <li>Choose <strong>Delete all connections you have with Knowtly</strong> and confirm.</li>
        </ol>
        <p>This stops Knowtly reading your Google Business Profile reviews or posting replies.</p>
      </>
    ),
  },
  {
    id: "request-deletion",
    title: "Ask us to delete your data",
    body: (
      <>
        <ol>
          <li>Email <Email /> from the email address on your Knowtly account.</li>
          <li>Use the subject line <strong>Data deletion request</strong>.</li>
          <li>Tell us your business name. If you only want some data deleted (for example, one location or one customer list), say which.</li>
        </ol>
        <p>If you no longer have access to your account email, say so in your message and we will confirm your identity another way.</p>
        <p>If you are a customer of a business that uses Knowtly, you can ask that business to delete your details, or email us and we will pass your request to them.</p>
      </>
    ),
  },
  {
    id: "what-we-delete",
    title: "What we delete",
    body: (
      <ul>
        <li>Your account and profile details.</li>
        <li>Access tokens for Google, Facebook and WhatsApp, which ends those connections. US Yelp monitoring with one-tap posting is coming soon; any connection data it stores when available will also be deleted.</li>
        <li>Reviews, reply drafts and replies we have stored from connected platforms.</li>
        <li>Facebook Page information, ratings, recommendations and comments, and WhatsApp account details, message templates and message status records.</li>
        <li>Customer contact lists you uploaded and the history of review requests sent to them.</li>
        <li>Audit results and webhook settings.</li>
        <li>Usage logs linked to your account.</li>
      </ul>
    ),
  },
  {
    id: "what-we-keep",
    title: "What we may keep, and why",
    body: (
      <>
        <ul>
          <li><strong>Invoices and billing records</strong>, for as long as tax and accounting laws require.</li>
          <li><strong>Records needed for a legal claim or dispute</strong>, until it is resolved.</li>
          <li><strong>A record of your deletion request</strong> (your email address and the dates), so we can show we completed it.</li>
        </ul>
        <p>Replies already posted to Google or Facebook are public on those platforms. The same will apply to replies you post on Yelp when that feature becomes available. Deleting your Knowtly data does not remove them; you can delete them on each platform.</p>
      </>
    ),
  },
  {
    id: "timeline",
    title: "How long it takes",
    body: <p>We complete deletion within 30 days of receiving your request, and we email you to confirm when it is done.</p>,
  },
  {
    id: "contact",
    title: "Questions",
    body: <p>Email <Email />. For more on how we handle data, see our <Link href="/privacy">Privacy Policy</Link>.</p>,
  },
];

export default function DataDeletionPage() {
  return <LegalPage title="Data Deletion" path="/data-deletion" effective="8 December 2026" updated="8 December 2026" intro={<p>You can remove Knowtly&rsquo;s access to your Facebook, WhatsApp and Google accounts at any time, and ask us to delete the data we hold about you. This page explains how, what gets deleted, and how long it takes.</p>} sections={sections} />;
}
