import { Suspense } from "react";
import { AuditForm } from "@/components/audit-form";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata("Free reputation audit", "Get a free audit of your reviews and local SEO by email: two scores, three nearby competitors and a ranked fix plan.", "/tools/reputation-audit");

export default function ReputationAuditPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "Reputation audit", path: "/tools/reputation-audit" }]} /><JsonLd value={{ "@context": "https://schema.org", "@type": "WebApplication", name: "Knowtly free reputation audit", url: absoluteUrl("/tools/reputation-audit"), applicationCategory: "BusinessApplication", operatingSystem: "Web" }} /><section className="page-hero shell"><p className="eyebrow">Free reputation audit</p><h1>See what your reviews and Maps listing leave unanswered.</h1><p>Add your Google Maps link. We score your reviews and local SEO against three nearby businesses and email you a report with a ranked fix plan, usually within a few minutes.</p></section><section className="shell section"><div className="form-card"><Suspense><AuditForm /></Suspense></div></section></>;
}
