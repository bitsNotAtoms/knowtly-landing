import { Suspense } from "react";
import { NicheLeadForm } from "@/components/niche-lead-form";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata("Free reputation audit", "Request a manual audit of your reviews and local SEO from the Knowtly team, with practical Google Maps next steps.", "/tools/reputation-audit");

export default function ReputationAuditPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "Reputation audit", path: "/tools/reputation-audit" }]} /><JsonLd value={{ "@context": "https://schema.org", "@type": "WebApplication", name: "Knowtly free reputation audit", url: absoluteUrl("/tools/reputation-audit"), applicationCategory: "BusinessApplication", operatingSystem: "Web" }} /><section className="page-hero shell"><p className="eyebrow">Free reputation audit</p><h1>See what your reviews and Maps listing leave unanswered.</h1><p>Request a manual audit today. The Knowtly team will send it within two business days.</p></section><section className="shell section"><div className="form-card"><Suspense><NicheLeadForm type="audit_request" /></Suspense></div></section></>;
}
