import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PricingCalculator } from "@/components/pricing-calculator";
import { PrimaryCta } from "@/components/primary-cta";
import { pricing } from "@/content/pricing";
import { pricingFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig, sitePositioning } from "@/lib/site";

export const metadata = pageMetadata("Simple per-location pricing", "One practical plan for reputation work. Early-access customers lock in launch pricing.", "/pricing");

export default function PricingPage() {
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Knowtly", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: absoluteUrl("/pricing"), description: sitePositioning.description, offers: { "@type": "Offer", price: pricing.paid.monthlyFirstLocation, priceCurrency: "USD", description: "First paid location per month" } }} />
    <section className="page-hero shell"><p className="eyebrow">Pricing</p><h1>One plan. Clear location pricing.</h1><p>Knowtly is the agentic reputation management platform for local businesses: AI agents that do the work, not just alert you. Every early-access agent is included.</p><p className="founding-price"><strong>{pricing.foundingPrice}</strong></p></section>
    <section className="shell section"><div className="pricing-layout"><article className="pricing-card"><p className="eyebrow">{pricing.free.name}</p><p className="price">{pricing.free.price}</p><p>{pricing.free.detail}</p><ul className="included-list">{pricing.free.includes.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="pricing-card pricing-card-primary"><p className="eyebrow">Paid</p><p className="price">${pricing.paid.monthlyFirstLocation}<small>/location/month</small></p><p>${pricing.paid.annualFirstLocationMonthlyEquivalent}/month for the first location when billed annually.</p><ul className="included-list"><li>Every launch feature</li><li>Locations 2-10: ${pricing.paid.locationsTwoToTen} each per month</li><li>Locations 11+: ${pricing.paid.locationsElevenPlus} each per month</li></ul><PrimaryCta signupEnabled={siteConfig.signupEnabled} /></article></div><PricingCalculator /><p className="legal-notice">{pricing.paid.fairUse}</p></section>
    <section className="section shell faq-section"><div className="section-intro"><h2>Pricing questions.</h2></div><Faq items={pricingFaqs} /><JsonLd value={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: pricingFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} /></section>
  </>;
}
