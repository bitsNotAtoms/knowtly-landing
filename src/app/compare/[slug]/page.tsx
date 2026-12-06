import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/json-ld";
import { competitors } from "@/content/competitors";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() { return competitors.map((competitor) => ({ slug: competitor.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const competitor = competitors.find((entry) => entry.slug === slug); const verified = Boolean(competitor?.facts.length) && competitor?.facts.every((fact) => fact.verified); return competitor ? { ...pageMetadata(`Knowtly compared with ${competitor.name}`, competitor.summary, `/compare/${slug}`), robots: verified ? undefined : { index: false, follow: false } } : {}; }

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const competitor = competitors.find((entry) => entry.slug === slug);
  if (!competitor) notFound();
  const verified = competitor.facts.length > 0 && competitor.facts.every((fact) => fact.verified);
  return <><Breadcrumbs items={[{ name: "Home", path: "/" },{ name: competitor.name, path: `/compare/${competitor.slug}` }]} /><section className="page-hero shell"><p className="eyebrow">Comparison</p><h1>Knowtly compared with {competitor.name}.</h1><p>{competitor.summary}</p>{!verified ? <p className="legal-notice">This comparison is not yet verified and is not indexed.</p> : null}</section><section className="section shell"><div className="faq-list">{competitor.facts.map((fact) => <article className="faq-item" key={fact.label}><h2>{fact.label}</h2><p><strong>Knowtly:</strong> {fact.knowtly}</p><p><strong>{competitor.name}:</strong> {fact.competitor}</p><a className="text-link" href={fact.sourceUrl}>Source verified {fact.lastVerified}</a></article>)}</div></section></>;
}
