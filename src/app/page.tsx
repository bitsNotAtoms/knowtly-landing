import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { AgentGrid } from "@/components/agent-grid";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PrimaryCta } from "@/components/primary-cta";
import { industries } from "@/content/industries";
import { homeFaqs } from "@/content/faqs";
import { pricing } from "@/content/pricing";
import { customerLogos, testimonials } from "@/content/social-proof";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig, sitePositioning } from "@/lib/site";

export const metadata = pageMetadata("Agentic Reputation Management for Local Businesses", sitePositioning.description, "/", { absoluteTitle: sitePositioning.title });

const loop = [
  { name: "Audit", detail: "An agent checks the starting point" },
  { name: "Plan", detail: "Agents build the work queue" },
  { name: "Act", detail: "You approve each action" },
  { name: "Report", detail: "Agents show what changed" },
  { name: "Re-audit", detail: "The agent loop starts again" },
];

export default function Home() {
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Knowtly", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: absoluteUrl("/"), description: sitePositioning.description, offers: { "@type": "Offer", price: pricing.paid.monthlyFirstLocation, priceCurrency: "USD", description: "Per location, month to month" } }} />
    <section className="hero">
      <div className="shell hero-layout"><div className="hero-copy"><p className="eyebrow">Agentic reputation management</p><h1>Your reputation, run by AI agents.</h1><p className="hero-summary">AI agents ask every customer for a review, answer every review, and improve your Maps rank. Agents do the work. You approve.</p><div className="hero-actions"><PrimaryCta signupEnabled={siteConfig.signupEnabled} /><Link className="text-action" href="/tools/reputation-audit">Get a free reputation audit <ArrowUpRightIcon aria-hidden="true" size={18} /></Link></div></div><figure className="hero-figure"><div className="hero-image"><Image src="/images/auto-repair-hero.png" alt="Independent auto repair professional checking a phone in a service bay" fill priority sizes="(max-width: 900px) 100vw, 46vw" /></div><div className="agent-activity" aria-label="Example activity for the fictional business Example Auto Body"><header><span>Example</span><strong>Example Auto Body</strong></header><ul><li><span className="activity-dot" aria-hidden="true" /><div><strong>Request agent</strong><p>Prepared a post-repair request.</p></div><small>Waiting for approval</small></li><li><span className="activity-dot" aria-hidden="true" /><div><strong>Reply agent</strong><p>Drafted a reply to a 2★ review.</p></div><small>Waiting for approval</small></li><li><span className="activity-dot" aria-hidden="true" /><div><strong>Audit agent</strong><p>Prepared a Maps listing fix.</p></div><small>Waiting for approval</small></li></ul></div><figcaption>Built for the owner who still has a business to run.</figcaption></figure></div>
      <div className="hero-loop"><div className="shell"><p><span>How it works</span><strong>Agents run the loop. You approve.</strong></p><ol>{loop.map((step) => <li key={step.name}><strong>{step.name}</strong><span>{step.detail}</span></li>)}</ol></div></div>
    </section>
    <section className="section shell feature-section" id="features" aria-labelledby="features-heading"><div className="section-intro"><p className="eyebrow">Your agent team</p><h2 id="features-heading">Three agents. Three outcomes.</h2><p>Get more 5-star reviews, answer every review, and build a higher Maps rank with a team that handles the repeat work.</p></div><p className="contrast-line">Other tools give you dashboards and alerts. Agents do the work. You approve.</p><AgentGrid /></section>
    <section className="section industry-section"><div className="shell industry-layout"><div className="industry-gallery"><div className="industry-photo industry-photo-main"><Image src="/images/home-services.png" alt="Home service technician preparing equipment beside a service van" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div className="industry-photo industry-photo-small"><Image src="/images/legal-office.png" alt="Professional working in a small legal office" fill sizes="(max-width: 800px) 50vw, 22vw" /></div></div><div className="industry-copy"><p className="eyebrow">One system, grounded in your work</p><h2>Built around local business realities.</h2><p>Knowtly stays generic underneath. The workflow and language fit the business using it.</p><div className="industry-links">{industries.map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}><span><strong>{industry.name}</strong><small>{industry.shortDescription}</small></span><ArrowUpRightIcon aria-hidden="true" size={20} /></Link>)}</div></div></div></section>
    <section className="audit-band"><div className="shell audit-band-inner"><p className="audit-kicker">No pitch required</p><div><h2>Start with a free reputation audit.</h2><p>We will manually review your public reviews and Maps presence, then send practical next steps within two business days.</p></div><Link className="button button-inverse" href="/tools/reputation-audit">Request your audit</Link></div></section>
    <section className="section shell pricing-teaser"><div className="price-mark"><span>from</span><strong>${pricing.paid.monthlyFirstLocation}</strong><small>per location<br />per month</small></div><div><p className="eyebrow">Simple pricing</p><h2>One paid plan. Every launch feature.</h2><p>{pricing.foundingPrice}</p><Link className="text-action" href="/pricing">See the full pricing model <ArrowUpRightIcon aria-hidden="true" size={18} /></Link></div></section>
    {/* Social proof slot: renders only once content/social-proof.ts has real entries. */}
    {testimonials.length > 0 || customerLogos.length > 0 ? <section className="section shell" aria-labelledby="proof-heading"><h2 id="proof-heading">From businesses using Knowtly.</h2>{customerLogos.length > 0 ? <ul className="industry-links">{customerLogos.map((logo) => <li key={logo.name}><Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} /></li>)}</ul> : null}{testimonials.map((item) => <figure key={item.quote}><blockquote>{item.quote}</blockquote><figcaption>{item.attribution}, {item.business}</figcaption></figure>)}</section> : null}
    <section className="section shell faq-section"><div className="section-intro"><h2>Questions owners ask first.</h2></div><Faq items={homeFaqs} /><JsonLd value={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} /></section>
    <section className="section final-cta"><div className="shell"><p className="eyebrow">Early access</p><h2>Put reputation work on a system.</h2><p>Tell us about your business. We will keep you updated as Knowtly opens early access.</p><PrimaryCta signupEnabled={siteConfig.signupEnabled} /></div></section>
  </>;
}
