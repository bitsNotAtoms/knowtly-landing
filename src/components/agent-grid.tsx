import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { agents, type IndustrySlug } from "@/content/agents";
import { AgentFeatureText } from "./agent-feature-text";

export function AgentGrid({ industry }: { industry?: IndustrySlug }) {
  return <ol className={`agent-grid${industry ? " agent-grid-industry" : ""}`}>{agents.map((agent, index) => {
    return <li className="agent-card" key={agent.slug}>
      <header><span className="agent-number">{String(index + 1).padStart(2, "0")}</span><span className="agent-status">First release</span></header>
      <h3>{agent.name}</h3>
      <p className="agent-outcome">{agent.outcome}</p>
      {industry ? <p className="agent-example">{agent.industryExamples[industry]}</p> : null}
      <div className="agent-feature-group"><p>In the first release</p><ul>{agent.liveFeatures.map((feature) => <li key={feature}><AgentFeatureText text={feature} /></li>)}</ul></div>
      <div className="agent-feature-group agent-coming-soon"><p>Coming soon</p><ul>{agent.comingSoonFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      <Link className="agent-link" href={`/agents/${agent.slug}`}>{agent.cta} <ArrowUpRightIcon aria-hidden="true" size={17} /></Link>
    </li>;
  })}</ol>;
}
