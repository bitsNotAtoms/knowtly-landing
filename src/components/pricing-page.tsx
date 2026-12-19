import { JsonLd } from "./json-ld";
import { PrimaryCta } from "./primary-cta";
import { CurrencyProvider } from "./currency-provider";
import { PricingFaqs, PricingPlans } from "./pricing-plans";
import { pricing, pricingOffers } from "@/content/pricing";
import type { Currency } from "@/lib/currency";
import { absoluteUrl, siteConfig, sitePositioning } from "@/lib/site";

export function PricingPage({ currency }: { currency: Currency }) {
  return <CurrencyProvider initialCurrency={currency}>
    <JsonLd value={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Knowtly", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: absoluteUrl("/pricing"), description: sitePositioning.description, offers: pricingOffers }} />
    <section className="page-hero shell"><p className="eyebrow">Pricing</p><h1>One plan. Clear location pricing.</h1><p>Knowtly is the agentic reputation management and local SEO platform for local businesses: AI agents that do the work, not just alert you. Every early-access agent is included.</p><p className="founding-price"><strong>{pricing.foundingPrice}</strong></p></section>
    <PricingPlans cta={<PrimaryCta signupEnabled={siteConfig.signupEnabled} />} />
    <PricingFaqs />
  </CurrencyProvider>;
}
