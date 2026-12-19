import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/json-ld";
import { PrimaryCta } from "@/components/primary-cta";
import { agents, agentBySlug, type AgentSlug } from "@/content/agents";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { AgentFeatureText } from "@/components/agent-feature-text";

export const dynamicParams = false;

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((entry) => entry.slug === slug);
  return agent ? pageMetadata(`${agent.name}: ${agent.outcome}`, agent.summary, `/agents/${agent.slug}`) : {};
}

export default async function AgentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!agents.some((agent) => agent.slug === slug)) notFound();
  const agent = agentBySlug[slug as AgentSlug];

  return <>
    <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Agents", path: "/#features" }, { name: agent.name, path: `/agents/${agent.slug}` }]} />
    <section className="page-hero shell agent-page-hero">
      <p className="eyebrow">{agent.name}</p>
      <h1>{agent.outcome}</h1>
      <p>{agent.summary}</p>
      <p className="agent-page-positioning">Agents do the work. You approve.</p>
      <PrimaryCta signupEnabled={siteConfig.signupEnabled} />
    </section>
    <section className="section shell agent-page-features">
      <div className="section-intro"><p className="eyebrow">In the first release</p><h2>Work that keeps moving.</h2></div>
      <ul className="agent-page-list">{agent.liveFeatures.map((feature) => <li key={feature}><AgentFeatureText text={feature} /></li>)}</ul>
    </section>
    <section className="section shell agent-page-features agent-page-coming-soon">
      <div className="section-intro"><p className="eyebrow">Coming soon</p><h2>Next for this agent.</h2></div>
      <ul className="agent-page-list">{agent.comingSoonFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
    </section>
    <section className="section shell feature-audit-wrap">
      <div className="feature-audit"><div><p className="eyebrow">Free starting point</p><h2>Start with a clear audit.</h2><p>See the review and Maps work that deserves attention before you choose a plan.</p></div><Link className="button button-inverse" href="/tools/reputation-audit">Get free audit</Link></div>
    </section>
  </>;
}
