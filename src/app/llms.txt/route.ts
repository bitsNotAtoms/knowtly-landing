import { agents } from "@/content/agents";
import { industries } from "@/content/industries";
import { pricing } from "@/content/pricing";
import { liveTools } from "@/content/tools";
import { sitePositioning } from "@/content/site";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${sitePositioning.title}`,
    sitePositioning.description,
    "Knowtly is in early access. The first release covers WhatsApp and email requests, Google and Facebook reviews, Google Business Profile edits and posts with owner approval, weekly Maps rank tracking and monthly audits. US SMS requests and Yelp monitoring with one-tap posting are coming soon. Every customer gets the same review options; Knowtly never asks for Yelp reviews.",
    "",
    "## Agents",
    ...agents.map((agent) => `- ${agent.name}: ${agent.outcome}. ${agent.summary.replaceAll("Remy, your Reviews agent,", "Remy").replaceAll("Milo, your Local SEO agent,", "Milo")} First release: ${agent.liveFeatures.map((feature) => feature === "Runs free as the free audit" ? `Runs free as the [free audit](${absoluteUrl("/tools/reputation-audit")})` : feature).join(" ")} Coming soon: ${agent.comingSoonFeatures.join(" ")} ${absoluteUrl(`/agents/${agent.slug}`)}`),
    "",
    "## Pricing",
    `- Free: ${pricing.free.includes.join(" and ")}, one location.`,
    `- Paid: first location $${pricing.paid.monthlyFirstLocation}/month, or $${pricing.paid.annualFirstLocationMonthlyEquivalent}/month billed annually. Locations 2-10: $${pricing.paid.locationsTwoToTen} each. Locations 11+: $${pricing.paid.locationsElevenPlus} each.`,
    `- ${pricing.paid.fairUse}`,
    "",
    "## Industries",
    ...industries.map((industry) => `- ${industry.name}: ${absoluteUrl(`/industries/${industry.slug}`)}`),
    "",
    "## Tools",
    ...liveTools.map((tool) => `- ${tool.name}: ${absoluteUrl(`/tools/${tool.slug}`)}`),
    "",
    "## Key URLs",
    `- Home: ${absoluteUrl("/")}`,
    `- Pricing: ${absoluteUrl("/pricing")}`,
    `- Early access: ${absoluteUrl("/early-access")}`,
    `- Contact: ${absoluteUrl("/contact")}`,
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
