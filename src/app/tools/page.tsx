import Link from "next/link";
import { Breadcrumbs } from "@/components/json-ld";
import { liveTools, tools } from "@/content/tools";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Free tools for local visibility", "Practical free tools for reviews and Maps visibility from Knowtly.", "/tools");

export default function ToolsPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]} /><section className="page-hero shell"><p className="eyebrow">Free tools</p><h1>Start with a clear picture.</h1><p>Use practical checks for the parts of your local presence customers can already see.</p></section><section className="shell section"><div className="tool-grid">{liveTools.map((tool) => <article className="tool-card" key={tool.slug}><div><p className="eyebrow">{tool.category}</p><h2>{tool.name}</h2><p>{tool.description}</p></div><Link href={`/tools/${tool.slug}`}>Open tool</Link></article>)}</div>{tools.some((tool) => tool.status === "soon") ? <p className="legal-notice">More practical tools are coming.</p> : null}</section></>;
}
