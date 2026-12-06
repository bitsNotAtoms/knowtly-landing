import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SupabaseLeadRepository, getLeadRepository, submitLeadWithDependencies, type LeadRecord, type LeadRepository } from "@/lib/lead-core";
import type { EmailProvider } from "@/lib/email";

process.env.RATE_LIMIT_HMAC_SECRET = "test-secret";

function form(overrides: Record<string, string> = {}) {
  const values = {
    type: "waitlist",
    email: "owner@example.com",
    businessName: "Northside Auto",
    mapsUrl: "",
    website: "",
    niche: "auto-repair",
    locations: "1",
    message: "",
    honeypot: "",
    startedAt: "1000",
    ...overrides,
  };
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

function dependencies() {
  const repository: LeadRepository = { consumeRateLimit: vi.fn().mockResolvedValue(true), insert: vi.fn().mockResolvedValue(undefined) };
  const email: EmailProvider = { notifyTeam: vi.fn().mockResolvedValue(undefined), confirmSubmitter: vi.fn().mockResolvedValue(undefined) };
  return { repository, email, attribution: { utm_source: "search", landing_path: "/?utm_source=search" }, ip: "203.0.113.1", now: 5000 };
}

describe("submitLeadWithDependencies", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => vi.restoreAllMocks());

  it("validates required values", async () => {
    const deps = dependencies();
    const result = await submitLeadWithDependencies({ status: "idle" }, form({ email: "bad" }), deps);
    expect(result.status).toBe("error");
    expect(deps.repository.insert).not.toHaveBeenCalled();
  });

  it("silently ignores honeypot and too-fast requests", async () => {
    const honeypot = dependencies();
    await submitLeadWithDependencies({ status: "idle" }, form({ honeypot: "bot" }), honeypot);
    expect(honeypot.repository.consumeRateLimit).not.toHaveBeenCalled();
    const fast = dependencies();
    await submitLeadWithDependencies({ status: "idle" }, form(), { ...fast, now: 2000 });
    expect(fast.repository.insert).not.toHaveBeenCalled();
  });

  it("enforces the stored rate limit", async () => {
    const deps = dependencies();
    vi.mocked(deps.repository.consumeRateLimit).mockResolvedValue(false);
    const result = await submitLeadWithDependencies({ status: "idle" }, form(), deps);
    expect(result).toMatchObject({ status: "error" });
    expect(deps.repository.insert).not.toHaveBeenCalled();
  });

  it("inserts attribution and sends both fake-compatible emails", async () => {
    const deps = dependencies();
    const result = await submitLeadWithDependencies({ status: "idle" }, form(), deps);
    expect(result).toEqual({ status: "success", redirectTo: undefined });
    expect(deps.repository.insert).toHaveBeenCalledWith(expect.objectContaining({ type: "waitlist", business_name: "Northside Auto", utm_source: "search" }) as LeadRecord);
    expect(deps.email.notifyTeam).toHaveBeenCalledOnce();
    expect(deps.email.confirmSubmitter).toHaveBeenCalledOnce();
  });

  it("routes healthcare waitlist leads through clinics contact", async () => {
    const deps = dependencies();
    await submitLeadWithDependencies({ status: "idle" }, form({ niche: "healthcare" }), deps);
    expect(deps.repository.insert).toHaveBeenCalledWith(expect.objectContaining({ type: "contact", niche: "clinics" }));
  });

  it("requires a Maps URL for audits", async () => {
    const deps = dependencies();
    const result = await submitLeadWithDependencies({ status: "idle" }, form({ type: "audit_request", locations: "" }), deps);
    expect(result).toMatchObject({ status: "error", fieldErrors: { mapsUrl: ["Enter your Google Maps URL"] } });
  });

  it("keeps a saved lead successful when email delivery fails", async () => {
    const deps = dependencies();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(deps.email.notifyTeam).mockRejectedValue(new Error("mail down"));
    const result = await submitLeadWithDependencies({ status: "idle" }, form(), deps);
    expect(result.status).toBe("success");
    expect(deps.repository.insert).toHaveBeenCalledOnce();
  });
});

describe("getLeadRepository", () => {
  it("uses the fake store only for local development without Supabase", () => {
    expect(getLeadRepository({})).not.toBeInstanceOf(SupabaseLeadRepository);
    expect(getLeadRepository({ SUPABASE_URL: "http://localhost", SUPABASE_SECRET_KEY: "key" })).toBeInstanceOf(SupabaseLeadRepository);
  });

  it("never falls back to the fake store on Vercel, even without Supabase", () => {
    expect(getLeadRepository({ VERCEL_ENV: "production" })).toBeInstanceOf(SupabaseLeadRepository);
    expect(getLeadRepository({ VERCEL_ENV: "preview" })).toBeInstanceOf(SupabaseLeadRepository);
  });
});
