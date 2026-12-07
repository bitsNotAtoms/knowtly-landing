import { LeadForm } from "@/components/lead-form";
import { Breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Contact the Knowtly team about your local business reputation work.", "/contact");

export default function ContactPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} /><section className="page-hero shell"><p className="eyebrow">Contact</p><h1>Tell us what your business needs help with.</h1><p>Send a note to the Knowtly team. We will respond from support@knowtly.app.</p></section><section className="section shell"><div className="form-card"><LeadForm type="contact" /></div></section></>;
}
