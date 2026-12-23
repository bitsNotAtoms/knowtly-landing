import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentGrid } from "@/components/agent-grid";
import { Breadcrumbs, JsonLd } from "@/components/json-ld";
import { PrimaryCta } from "@/components/primary-cta";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { FeatureGrid } from "@/components/feature-grid";
import type { IndustrySlug } from "@/content/agents";
import { launchFeatures } from "@/content/features";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return industries.map((industry) => ({ slug: industry.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const industry = industries.find((entry) => entry.slug === slug); return industry ? pageMetadata(industry.name, industry.shortDescription, `/industries/${slug}`) : {}; }

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find((entry) => entry.slug === slug);
  if (!industry) notFound();
  const nicheFeatures = launchFeatures.filter((feature) => (industry.featureSlugs as string[]).includes(feature.slug));
  const agentIndustry = industry.slug === "clinics" ? undefined : industry.slug as IndustrySlug;
  const agentIntro = industry.slug === "clinics"
    ? "Planned examples only. Healthcare support is not available yet; these workflows will require the right privacy safeguards before release."
    : "These examples show how each agent is intended to handle repeat work in early access while the business keeps final approval.";
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: industry.name, path: `/industries/${industry.slug}` }]} /><section className="shell industry-hero"><div><p className="eyebrow">{industry.name}</p><h1>{industry.hero}</h1><p className="hero-summary">{industry.shortDescription}</p>{industry.cta === "contact" ? <Link className="button button-primary" href="#clinic-contact">Contact the team</Link> : <PrimaryCta signupEnabled={siteConfig.signupEnabled} niche={industry.slug} />}</div><div className="industry-image"><Image src={industry.image} alt="Representative local business work setting" fill priority sizes="(max-width: 900px) 100vw, 50vw" /></div></section><div className="shell"><p className="contrast-line industry-contrast">Other tools give you dashboards and alerts. Agents do the work. You approve.</p></div><section className="section shell content-grid"><aside><h2>What gets in the way.</h2></aside><ul>{industry.painPoints.map((item) => <li key={item}>{item}</li>)}</ul></section>{agentIndustry ? <section className="section shell industry-agents"><div className="section-intro"><p className="eyebrow">Early-access workflow examples</p><h2>Your Knowtly agents for {industry.name}.</h2><p>{agentIntro}</p></div><AgentGrid industry={agentIndustry} /></section> : null}<section className="section shell content-grid"><aside><h2>How Knowtly helps.</h2></aside><ul>{industry.fixes.map((item) => <li key={item}>{item}</li>)}</ul></section>{nicheFeatures.length > 0 ? <section className="section shell feature-section" aria-labelledby="niche-features-heading"><div className="section-intro"><p className="eyebrow">Included in early access</p><h2 id="niche-features-heading">Features for {industry.name}.</h2></div><FeatureGrid features={nicheFeatures} /></section> : null}{industry.cta === "early-access" ? <section className="section shell feature-audit-wrap"><div className="feature-audit"><div><p className="eyebrow">Free starting point</p><h2>Get a free reputation audit.</h2><p>See how your reviews and Maps listing score against three nearby businesses. The report and fix plan arrive by email, usually within a few minutes.</p></div><Link className="button button-inverse" href={`/tools/reputation-audit?niche=${industry.slug}`}>Get your free audit</Link></div></section> : null}<section className="section shell faq-section"><div className="section-intro"><h2>Questions for {industry.name}.</h2></div><Faq items={industry.faqs} /><JsonLd value={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: industry.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} /></section>{industry.cta === "contact" ? <section id="clinic-contact" className="section shell"><div className="form-card"><h2>Talk with the Knowtly team.</h2><p>Tell us about your clinic and the reputation work you need help with.</p><LeadForm type="contact" defaultNiche="clinics" /></div></section> : <section className="section final-cta"><div className="shell"><h2>Keep local reputation work on track.</h2><p>Join early access for a workflow that fits your team.</p><PrimaryCta signupEnabled={siteConfig.signupEnabled} niche={industry.slug} /></div></section>}</>;
}
