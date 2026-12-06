import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/json-ld";
import { PrimaryCta } from "@/components/primary-cta";
import { features, launchFeatures } from "@/content/features";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return launchFeatures.map((feature) => ({ slug: feature.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const feature = features.find((entry) => entry.slug === slug && entry.status === "launch"); return feature ? pageMetadata(feature.name, feature.shortDescription, `/features/${slug}`) : {}; }

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = features.find((entry) => entry.slug === slug && entry.status === "launch");
  if (!feature) notFound();
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Features", path: "/#features" }, { name: feature.name, path: `/features/${feature.slug}` }]} /><section className="page-hero shell feature-page-hero"><p className="eyebrow">Launch feature</p><h1>{feature.name}</h1><p>{feature.description}</p><PrimaryCta signupEnabled={siteConfig.signupEnabled} /></section><section className="section shell content-grid"><aside><h2>What it includes.</h2></aside><ul>{feature.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></section><section className="section shell feature-audit-wrap"><div className="feature-audit"><div><p className="eyebrow">Free starting point</p><h2>Start with a clear audit.</h2><p>See the review and Maps work that deserves attention before you choose a plan.</p></div><Link className="button button-inverse" href="/tools/reputation-audit">Get free audit</Link></div></section></>;
}
