import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { AgentGrid } from "@/components/agent-grid";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PrimaryCta } from "@/components/primary-cta";
import { industries } from "@/content/industries";
import { agentBySlug } from "@/content/agents";
import { home } from "@/content/home";
import { homeFaqs } from "@/content/faqs";
import { pricingOffers } from "@/content/pricing";
import { HomePricing } from "@/components/home-pricing";
import type { Currency } from "@/lib/currency";
import { customerLogos, testimonials } from "@/content/social-proof";
import { absoluteUrl, siteConfig, sitePositioning } from "@/lib/site";

export function HomePage({ currency }: { currency: Currency }) {
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Knowtly", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: absoluteUrl("/"), description: sitePositioning.description, offers: pricingOffers }} />
    <section className="hero">
      <div className="shell hero-layout"><div className="hero-copy"><p className="eyebrow">{home.category}</p><h1>{home.headline}</h1><p className="hero-summary">{home.summary}</p><div className="hero-actions"><PrimaryCta signupEnabled={siteConfig.signupEnabled} /><Link className="text-action" href="/tools/reputation-audit">Get a free reputation audit <ArrowUpRightIcon aria-hidden="true" size={18} /></Link></div></div><figure className="hero-figure"><div className="hero-image"><Image src="/images/auto-repair-hero.png" alt="Independent auto repair professional checking a phone in a service bay" fill priority sizes="(max-width: 900px) 100vw, 46vw" /></div><div className="agent-activity" aria-label="Example activity for the fictional business Example Auto Body"><header><span>Example</span><strong>Example Auto Body</strong></header><ul>{home.activity.map((activity) => <li key={activity.slug}><span className="activity-dot" aria-hidden="true" /><div><strong>{agentBySlug[activity.slug].name}</strong><p>{activity.detail}</p></div><small>Waiting for approval</small></li>)}</ul></div><figcaption>Built for the owner who still has a business to run.</figcaption></figure></div>
      <div className="hero-loop"><div className="shell"><p><span>How it works</span><strong>Agents run the loop. You approve.</strong></p><ol>{home.loop.map((step) => <li key={step.name}><strong>{step.name}</strong><span>{step.detail}</span></li>)}</ol></div></div>
    </section>
    <section className="section shell feature-section" id="features" aria-labelledby="features-heading"><div className="section-intro"><p className="eyebrow">Your agent team</p><h2 id="features-heading">Three agents. Three outcomes.</h2><p>{home.teamSummary}</p></div><p className="contrast-line">Other tools give you dashboards and alerts. Agents do the work. You approve.</p><AgentGrid /></section>
    <section className="section industry-section"><div className="shell industry-layout"><div className="industry-gallery"><div className="industry-photo industry-photo-main"><Image src="/images/home-services.png" alt="Home service technician preparing equipment beside a service van" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div className="industry-photo industry-photo-small"><Image src="/images/legal-office.png" alt="Professional working in a small legal office" fill sizes="(max-width: 800px) 50vw, 22vw" /></div></div><div className="industry-copy"><p className="eyebrow">One system, grounded in your work</p><h2>Built around local business realities.</h2><p>Knowtly stays generic underneath. The workflow and language fit the business using it.</p><div className="industry-links">{industries.map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}><span><strong>{industry.name}</strong><small>{industry.shortDescription}</small></span><ArrowUpRightIcon aria-hidden="true" size={20} /></Link>)}</div></div></div></section>
    <section className="audit-band"><div className="shell audit-band-inner"><p className="audit-kicker">No pitch required</p><div><h2>Start with a free reputation audit.</h2><p>See how your reviews and Maps listing score against three nearby businesses. The report and fix plan arrive by email, usually within a few minutes.</p></div><Link className="button button-inverse" href="/tools/reputation-audit">Get your free audit</Link></div></section>
    <HomePricing currency={currency} />
    {/* Social proof slot: renders only once content/social-proof.ts has real entries. */}
    {testimonials.length > 0 || customerLogos.length > 0 ? <section className="section shell" aria-labelledby="proof-heading"><h2 id="proof-heading">From businesses using Knowtly.</h2>{customerLogos.length > 0 ? <ul className="industry-links">{customerLogos.map((logo) => <li key={logo.name}><Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} /></li>)}</ul> : null}{testimonials.map((item) => <figure key={item.quote}><blockquote>{item.quote}</blockquote><figcaption>{item.attribution}, {item.business}</figcaption></figure>)}</section> : null}
    <section className="section shell faq-section"><div className="section-intro"><h2>Questions owners ask first.</h2></div><Faq items={homeFaqs} /><JsonLd value={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} /></section>
    <section className="section final-cta"><div className="shell"><p className="eyebrow">Early access</p><h2>Put reputation work on a system.</h2><p>Tell us about your business. We will keep you updated as Knowtly opens early access.</p><PrimaryCta signupEnabled={siteConfig.signupEnabled} /></div></section>
  </>;
}
