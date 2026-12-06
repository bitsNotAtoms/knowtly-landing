import { jsonLd } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export function JsonLd({ value }: { value: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(value) }} />;
}

export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  return <JsonLd value={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path) })) }} />;
}
