import { agents } from "@/content/agents";
import { industries } from "@/content/industries";
import { pricing } from "@/content/pricing";
import { liveTools } from "@/content/tools";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const text = [
    "# Knowtly: Agentic Reputation Management for Local Businesses",
    "AI agents do the repeat reputation work, not just alert the owner. They audit local presence, build a plan, prepare approved actions, report back, and re-audit.",
    "",
    "## Agents",
    ...agents.map((agent) => `- ${agent.name}: ${agent.outcome}. ${agent.summary} ${absoluteUrl(`/agents/${agent.slug}`)}`),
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
