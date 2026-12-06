import { afterEach, describe, expect, it, vi } from "vitest";
import { getEmailProvider, teamNotificationText } from "@/lib/email";
import type { LeadRecord } from "@/lib/lead-core";

const lead: LeadRecord = {
  type: "contact", name: "Pat", email: "owner@example.com", business_name: "Northside Auto", maps_url: null, website: "https://example.com",
  niche: "auto-repair", locations: null, message: "Can you help with our reviews?", utm_source: "search", utm_medium: null, utm_campaign: null,
  utm_term: null, utm_content: null, landing_path: "/contact", referrer: null,
};

describe("email provider", () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); });

  it("logs instead of sending in fake mode", async () => {
    vi.stubEnv("EMAIL_PROVIDER_MODE", "fake");
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);
    const provider = getEmailProvider();
    await provider.notifyTeam(lead);
    await provider.confirmSubmitter(lead);
    expect(info).toHaveBeenCalledTimes(2);
    expect(info.mock.calls[0][1]).toMatchObject({ to: "contact@knowtly.app" });
    expect(info.mock.calls[1][1]).toMatchObject({ to: "owner@example.com" });
  });

  it("includes the submitted details in the team notification", () => {
    const text = teamNotificationText(lead);
    expect(text).toContain("Message: Can you help with our reviews?");
    expect(text).toContain("Website: https://example.com");
    expect(text).not.toContain("Locations");
  });
});
