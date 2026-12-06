import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Feature } from "@/content/types";

export function FeatureGrid({ features }: { features: Feature[] }) {
  return <ol className="feature-index">{features.map((feature, index) => {
    const content = <><span className="feature-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{feature.name}</h3><p>{feature.shortDescription}</p></div><span className="feature-status">Included</span><ArrowUpRightIcon aria-hidden="true" size={21} /></>;
    return <li key={feature.slug}><Link href={`/features/${feature.slug}`}>{content}</Link></li>;
  })}</ol>;
}
