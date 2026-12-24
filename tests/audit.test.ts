import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HttpAuditEngine, getAuditEngine, requestAudit, type AuditEngine, type AuditRequest, type EngineResult } from "@/lib/audit-core";
import type { EmailProvider } from "@/lib/email";
import type { LeadRepository } from "@/lib/lead-core";

process.env.RATE_LIMIT_HMAC_SECRET = "test-secret";

const body = { email: " owner@example.com ", mapsUrl: "https://maps.app.goo.gl/abc", businessName: "", niche: null, locations: "", marketingOptIn: false, ref: null, honeypot: "" };

function dependencies(result: EngineResult = { status: "accepted" }) {
  const repository: LeadRepository = { consumeRateLimit: vi.fn().mockResolvedValue(true), insert: vi.fn().mockResolvedValue(undefined) };
  const email: EmailProvider = { notifyTeam: vi.fn().mockResolvedValue(undefined), confirmSubmitter: vi.fn().mockResolvedValue(undefined) };
  const engine: AuditEngine = { start: vi.fn().mockResolvedValue(result) };
  return { repository, email, engine, attribution: { utm_source: "mail" }, ip: "203.0.113.1" };
}

describe("requestAudit", () => {
  beforeEach(() => { vi.spyOn(console, "error").mockImplementation(() => undefined); });
  afterEach(() => vi.restoreAllMocks());

  it("needs only an email and a Maps link", async () => {
    const deps = dependencies();
    expect(await requestAudit(body, deps)).toEqual({ status: 202, body: { ok: true, delayed: false } });
    expect(deps.engine.start).toHaveBeenCalledWith(expect.objectContaining({ email: "owner@example.com", businessName: null }), "203.0.113.1");
    expect(deps.repository.insert).toHaveBeenCalledWith(expect.objectContaining({ type: "audit_request", niche: "other", utm_source: "mail" }));
    expect(deps.email.notifyTeam).toHaveBeenCalledOnce();
    // The report is the confirmation.
    expect(deps.email.confirmSubmitter).not.toHaveBeenCalled();
  });

  it("saves the lead under the report's ID", async () => {
    const deps = dependencies({ status: "accepted", id: "0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f" });
    await requestAudit(body, deps);
    expect(deps.repository.insert).toHaveBeenCalledWith(expect.objectContaining({ id: "0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f" }));
  });

  it("points at the field that needs fixing", async () => {
    const deps = dependencies();
    expect(await requestAudit({ ...body, email: "nope" }, deps)).toEqual({ status: 422, body: { ok: false, error: "Enter a valid email address", field: "email" } });
    expect(await requestAudit({ ...body, mapsUrl: " " }, deps)).toEqual({ status: 422, body: { ok: false, error: "Add your Google Maps link", field: "mapsUrl" } });
    for (const junk of [null, "x", []]) expect((await requestAudit(junk, deps)).status).toBe(422);
    expect(deps.engine.start).not.toHaveBeenCalled();
  });

  it("never rejects a request over an optional field", async () => {
    const deps = dependencies();
    expect((await requestAudit({ ...body, niche: "astronaut", locations: "many", marketingOptIn: "yes" }, deps)).status).toBe(202);
    expect(deps.engine.start).toHaveBeenCalledWith(expect.objectContaining({ niche: null, locations: null, marketingOptIn: false }), expect.anything());
  });

  it("drops bots and rate-limited visitors before any paid work", async () => {
    const bot = dependencies();
    expect((await requestAudit({ ...body, honeypot: "x" }, bot)).body.ok).toBe(true);
    const busy = dependencies();
    vi.mocked(busy.repository.consumeRateLimit).mockResolvedValue(false);
    expect((await requestAudit(body, busy)).status).toBe(429);
    for (const deps of [bot, busy]) expect(deps.engine.start).not.toHaveBeenCalled();
  });

  it("shows the service's own message and saves nothing when a link is refused", async () => {
    const deps = dependencies({ status: "refused", error: "Please paste the link from the Share button.", field: "mapsUrl" });
    expect((await requestAudit(body, deps)).body).toEqual({ ok: false, error: "Please paste the link from the Share button.", field: "mapsUrl" });
    expect(deps.repository.insert).not.toHaveBeenCalled();
  });

  it("keeps the lead and tells the team when the service is down", async () => {
    const deps = dependencies({ status: "unavailable", reason: "timeout" });
    expect((await requestAudit(body, deps)).body).toEqual({ ok: true, delayed: true });
    expect(deps.repository.insert).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("Audit NOT started (timeout)") }));
    expect(deps.email.notifyTeam).toHaveBeenCalledOnce();
    expect(deps.email.confirmSubmitter).toHaveBeenCalledOnce();
  });

  it("only claims success if someone will act on it", async () => {
    const down = dependencies({ status: "unavailable", reason: "timeout" });
    vi.mocked(down.repository.insert).mockRejectedValue(new Error("db"));
    expect((await requestAudit(body, down)).body.ok).toBe(true); // the team email still went out
    vi.mocked(down.email.notifyTeam).mockRejectedValue(new Error("mail"));
    expect((await requestAudit(body, down)).status).toBe(503);
    const started = dependencies();
    vi.mocked(started.repository.insert).mockRejectedValue(new Error("db"));
    vi.mocked(started.repository.consumeRateLimit).mockRejectedValue(new Error("db"));
    expect((await requestAudit(body, started)).status).toBe(202); // the report is already being made
  });
});

describe("HttpAuditEngine", () => {
  afterEach(() => vi.unstubAllGlobals());
  const request: AuditRequest = { email: "a@b.co", mapsUrl: "https://maps.app.goo.gl/x", businessName: "Joe's", niche: "legal", locations: 2, marketingOptIn: true, ref: "mail-7", honeypot: "" };
  const answer = (status: number, json: unknown) => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify(json), { status }));
    vi.stubGlobal("fetch", fetch);
    return fetch;
  };

  it("sends every field with the key in a header", async () => {
    const fetch = answer(202, { id: "1", status: "queued" });
    expect(await new HttpAuditEngine("https://engine.example/", "secret").start(request, "1.2.3.4")).toEqual({ status: "accepted" });
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe("https://engine.example/audits");
    expect(init.headers["X-API-Key"]).toBe("secret");
    expect(JSON.parse(init.body)).toEqual({ email: "a@b.co", maps_url: "https://maps.app.goo.gl/x", business_name: "Joe's", niche: "legal", locations: 2, marketing_opt_in: true, ref: "mail-7", ip: "1.2.3.4" });
  });

  it("returns the report's ID, and ignores one the database would refuse", async () => {
    const engine = new HttpAuditEngine("https://engine.example", "secret");
    answer(202, { id: "0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f" });
    expect(await engine.start(request, null)).toEqual({ status: "accepted", id: "0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f" });
    answer(202, { id: "oops" });
    expect(await engine.start(request, null)).toEqual({ status: "accepted" });
  });

  it("accepts the service address with or without /audits", async () => {
    for (const address of ["https://engine.example", "https://engine.example/", "https://engine.example/audits", "https://engine.example/audits/"]) {
      const fetch = answer(202, {});
      await new HttpAuditEngine(address, "secret").start(request, null);
      expect(fetch.mock.calls[0]![0]).toBe("https://engine.example/audits");
    }
  });

  it("separates the visitor's mistakes from our outages", async () => {
    const engine = new HttpAuditEngine("https://engine.example", "secret");
    answer(422, { error: "Bad link", field: "maps_url" });
    expect(await engine.start(request, null)).toEqual({ status: "refused", error: "Bad link", field: "mapsUrl" });
    answer(401, { error: "Wrong or missing X-API-Key", field: null });
    expect(await engine.start(request, null)).toEqual({ status: "unavailable", reason: "audit service answered 401" });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("refused")));
    expect((await engine.start(request, null)).status).toBe("unavailable");
  });

  it("never fakes success on Vercel", async () => {
    expect(await getAuditEngine({ VERCEL_ENV: "production" }).start(request, null)).toMatchObject({ status: "unavailable" });
    expect(await getAuditEngine({ AUDIT_API_URL: "https://x.example", AUDIT_API_KEY: "k" })).toBeInstanceOf(HttpAuditEngine);
  });
});
