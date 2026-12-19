import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { proxy } from "@/proxy";

describe("agent route migration", () => {
  it.each([
    ["request", "reviews"],
    ["reply", "reviews"],
    ["recovery", "reviews"],
    ["rank", "local-seo"],
    ["visibility", "local-seo"],
  ])("permanently redirects %s directly to %s and preserves attribution", (oldSlug, newSlug) => {
    const response = proxy(new NextRequest(`https://www.knowtly.app/agents/${oldSlug}?utm_source=email`));
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(`https://www.knowtly.app/agents/${newSlug}?utm_source=email`);
  });

  it("only publishes canonical agent pages in the sitemap", () => {
    const agentPaths = sitemap().map((entry) => new URL(entry.url).pathname).filter((path) => path.startsWith("/agents/"));
    expect(agentPaths).toEqual(["/agents/reviews", "/agents/local-seo", "/agents/audit"]);
  });
});
