import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("Audit request received", "Your Knowtly reputation audit request was received.", "/tools/reputation-audit/thanks"), robots: { index: false, follow: false } };

export default function AuditThanksPage() {
  return <section className="page-hero shell"><p className="eyebrow">Request received</p><h1>Your audit is on its way.</h1><p>The Knowtly team will review your reviews and Maps presence, then send your audit within two business days.</p></section>;
}
