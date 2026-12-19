"use client";

import { Faq } from "./faq";
import { JsonLd } from "./json-ld";
import { CurrencySwitch } from "./currency-switch";
import { useCurrency } from "./currency-provider";
import { PricingCalculator } from "./pricing-calculator";
import { formatPrice, indiaPricing, pricing } from "@/content/pricing";
import { pricingFaqsForCurrency } from "@/content/faqs";

export function PricingPlans({ cta }: { cta: React.ReactNode }) {
  const { currency } = useCurrency();
  const inr = currency === "INR";
  return <section className="shell section">
    <CurrencySwitch />
    <div className="pricing-layout">
      <article className="pricing-card">
        <p className="eyebrow">{pricing.free.name}</p>
        <p className="price">{formatPrice(0, currency)}</p>
        <p>{pricing.free.detail}</p>
        <ul className="included-list">{pricing.free.includes.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className={`pricing-card pricing-card-primary${inr ? " pricing-card-inr" : ""}`}>
        <p className="eyebrow">Paid</p>
        <p className="price">{formatPrice(inr ? indiaPricing.monthlyPerLocation : pricing.paid.monthlyFirstLocation, currency)}<small>/location/month</small></p>
        <p>{inr ? `${formatPrice(indiaPricing.annualMonthlyDisplay, currency)}/month, billed annually` : `$${pricing.paid.annualFirstLocationMonthlyEquivalent}/month for the first location when billed annually.`}</p>
        {inr ? <p>{formatPrice(indiaPricing.annualPerLocation, currency)} per location per year. 12 months for the price of 10.</p> : null}
        <ul className="included-list">
          <li>Every launch feature</li>
          {!inr ? <><li>Locations 2-10: ${pricing.paid.locationsTwoToTen} each per month</li><li>Locations 11+: ${pricing.paid.locationsElevenPlus} each per month</li></> : null}
        </ul>
        {cta}
      </article>
    </div>
    <PricingCalculator />
    <p className="legal-notice">{inr ? indiaPricing.fairUse : pricing.paid.fairUse}</p>
  </section>;
}

export function PricingFaqs() {
  const { currency } = useCurrency();
  const items = pricingFaqsForCurrency(currency);
  return <section className="section shell faq-section">
    <div className="section-intro"><h2>Pricing questions.</h2></div>
    <Faq items={items} />
    <JsonLd value={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} />
  </section>;
}
