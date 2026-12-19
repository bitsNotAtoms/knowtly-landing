import { describe, expect, it } from "vitest";
import { agents, agentBySlug } from "@/content/agents";

describe("agent content", () => {
  it("presents the three outcome agents in priority order", () => {
    expect(agents.map((agent) => agent.slug)).toEqual(["reviews", "local-seo", "audit"]);
    expect(agents.map((agent) => agent.name)).toEqual(["Remy, your Reviews agent", "Milo, your Local SEO agent", "Arya, your Audit agent"]);
  });

  it("provides complete first-release and labelled next-step content", () => {
    for (const agent of agents) {
      expect(agent.liveFeatures.length).toBeGreaterThan(0);
      expect(agent.comingSoonFeatures.length).toBeGreaterThan(0);
      expect(Object.keys(agent.industryExamples).sort()).toEqual(["auto-repair", "home-services", "legal"]);
    }
  });

  it("keeps review channels, approval and confidentiality safeguards explicit", () => {
    const firstRelease = agentBySlug.reviews.liveFeatures.join(" ");
    expect(firstRelease).toMatch(/every customer by WhatsApp or email/);
    expect(firstRelease).toMatch(/Google and Facebook reviews/);
    expect(firstRelease).toMatch(/positive replies post automatically; negative ones wait/i);
    expect(firstRelease).toMatch(/never confirms or implies a client relationship/i);
    expect(firstRelease).not.toMatch(/SMS|Yelp/);
    expect(agentBySlug.reviews.comingSoonFeatures.join(" ")).toMatch(/SMS.*Yelp/);
  });

  it("assigns weekly Maps tracking to local SEO and requires profile and post approval", () => {
    const firstRelease = agentBySlug["local-seo"].liveFeatures.join(" ");
    expect(firstRelease).toMatch(/Tracks Maps rank weekly/);
    expect(firstRelease).toMatch(/up to five keywords/);
    expect(firstRelease).toMatch(/no storefront/);
    expect(firstRelease).toMatch(/Changes go live only after the owner approves/);
    expect(firstRelease).toMatch(/posts for the owner's approval/);
    expect(agentBySlug.audit.liveFeatures.join(" ")).not.toMatch(/rank.*week|week.*rank/i);
  });
});
