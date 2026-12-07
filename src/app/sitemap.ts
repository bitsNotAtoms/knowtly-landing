import type { MetadataRoute } from "next";
import { competitors } from "@/content/competitors";
import { agents } from "@/content/agents";
import { launchFeatures } from "@/content/features";
import { industries } from "@/content/industries";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/pricing", "/early-access", "/tools", "/tools/reputation-audit", "/industries", "/about", "/contact", "/privacy", "/terms", "/data-deletion", ...agents.map((agent) => `/agents/${agent.slug}`), ...launchFeatures.map((feature) => `/features/${feature.slug}`), ...industries.map((industry) => `/industries/${industry.slug}`), ...competitors.filter((competitor) => competitor.facts.length > 0 && competitor.facts.every((fact) => fact.verified)).map((competitor) => `/compare/${competitor.slug}`)];
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified: new Date() }));
}
