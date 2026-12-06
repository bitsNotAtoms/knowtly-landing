import { describe, expect, it } from "vitest";
import { agents } from "@/content/agents";

describe("agent content", () => {
  it("presents the three outcome agents in priority order", () => {
    expect(agents.map((agent) => agent.slug)).toEqual(["request", "reply", "audit"]);
    expect(agents.map((agent) => agent.outcome)).toEqual(["More 5-star reviews", "Every review answered", "A higher Maps rank"]);
  });

  it("provides complete first-release and labelled next-step content", () => {
    for (const agent of agents) {
      expect(agent.liveFeatures.length).toBeGreaterThan(0);
      expect(agent.comingSoonFeatures.length).toBeGreaterThan(0);
      expect(Object.keys(agent.industryExamples).sort()).toEqual(["auto-repair", "home-services", "legal"]);
    }
  });

  it("keeps the Reply agent's legal safeguard explicit", () => {
    const reply = agents.find((agent) => agent.slug === "reply");
    expect(reply?.liveFeatures.join(" ")).toMatch(/never confirms or implies a client relationship/i);
  });
});
