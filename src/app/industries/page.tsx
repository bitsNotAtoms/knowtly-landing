import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/json-ld";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Industries", "Reputation workflows built around the realities of local businesses.", "/industries");

export default function IndustriesPage() {
  return <><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }]} /><section className="page-hero shell"><p className="eyebrow">Industries</p><h1>Local reputation work should fit the workday.</h1><p>Knowtly starts with the review, listing, and follow-up challenges your team faces every week.</p></section><section className="shell section"><div className="tool-grid">{industries.map((industry) => <article className="tool-card" key={industry.slug}><Image src={industry.image} alt="" width={960} height={640} style={{ width: "100%", height: "10rem", objectFit: "cover", borderRadius: "var(--radius-control)", marginBottom: "1rem" }} /><div><h2>{industry.name}</h2><p>{industry.shortDescription}</p></div><Link href={`/industries/${industry.slug}`}>View industry</Link></article>)}</div></section></>;
}
