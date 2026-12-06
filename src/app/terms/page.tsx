import { Breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms", "Draft terms for the Knowtly marketing site.", "/terms");

export default function TermsPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }]} /><article className="shell legal-page"><section className="page-hero"><p className="eyebrow">Terms</p><h1>Terms for this site.</h1><p className="legal-notice">TODO: legal review. Knowtly entity name, address, and registration details are not yet provided.</p></section><h2>Marketing-site purpose</h2><p>This site provides information about Knowtly and collects requests for early access, free audits, and contact.</p><h2>Early access and audits</h2><p>TODO: legal review. Define early-access availability, manual-audit scope, timing, and any limitations before launch.</p><h2>Acceptable use</h2><p>TODO: legal review. Define permitted site use, prohibited conduct, and intellectual-property terms.</p><h2>Disclaimers and liability</h2><p>TODO: legal review. Add legally reviewed disclaimers, limitation language, governing law, and dispute terms.</p><h2>Contact</h2><p>Contact the Knowtly team at contact@knowtly.app.</p></article></>;
}
