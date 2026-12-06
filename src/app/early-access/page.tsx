import { Suspense } from "react";
import { NicheLeadForm } from "@/components/niche-lead-form";
import { Breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Get early access", "Tell the Knowtly team about your local business and get updates on early access.", "/early-access");

export default function EarlyAccessPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Early access", path: "/early-access" }]} /><section className="page-hero shell"><p className="eyebrow">Early access</p><h1>Tell us where reputation work gets stuck.</h1><p>Share a few details about your business. The Knowtly team will keep you updated as early access opens.</p></section><section className="shell section"><div className="form-card"><Suspense><NicheLeadForm /></Suspense></div></section></>;
}
