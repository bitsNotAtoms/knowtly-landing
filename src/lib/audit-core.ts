import { z } from "zod";
import type { Attribution } from "./attribution";
import type { EmailProvider } from "./email";
import { hashIp, type LeadRecord, type LeadRepository } from "./lead-core";

export type AuditField = "email" | "mapsUrl";
/** What the browser gets back. `delayed` means the request is safe with the team, but the report isn't being made yet. */
export type AuditResponse = { ok: true; delayed: boolean } | { ok: false; error: string; field: AuditField | null };

const optionalText = (max: number) => z.string().trim().max(max).nullish().transform((value) => value || null);

const auditRequest = z.object({
  email: z.string({ message: "Enter a valid email address" }).trim().max(254).email("Enter a valid email address"),
  mapsUrl: z.string({ message: "Add your Google Maps link" }).trim().min(1, "Add your Google Maps link").max(2000, "That link is too long"),
  businessName: optionalText(160),
  niche: z.enum(["auto-repair", "body-shop", "home-services", "legal", "healthcare", "other"]).nullish().catch(null),
  locations: z.preprocess((value) => value === "" ? null : value, z.coerce.number().int().min(1).max(10000).nullish().catch(null)),
  marketingOptIn: z.boolean().catch(false),
  ref: optionalText(100).catch(null),
  honeypot: z.string().nullish(),
});
export type AuditRequest = z.infer<typeof auditRequest>;

export type EngineResult =
  | { status: "accepted"; id?: string }
  | { status: "refused"; error: string; field: AuditField | null }
  | { status: "unavailable"; reason: string };

export interface AuditEngine {
  start(request: AuditRequest, ip: string | null): Promise<EngineResult>;
}

/** Calls the audit service (knowtly/business-audit). Server only: the key must never reach the browser. */
export class HttpAuditEngine implements AuditEngine {
  constructor(private readonly url: string, private readonly key: string) {}

  async start(request: AuditRequest, ip: string | null): Promise<EngineResult> {
    let response: Response;
    try {
      response = await fetch(`${this.url.trim().replace(/\/+$/, "").replace(/\/audits$/, "")}/audits`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": this.key },
        body: JSON.stringify({
          email: request.email,
          maps_url: request.mapsUrl,
          business_name: request.businessName,
          niche: request.niche ?? null,
          locations: request.locations ?? null,
          marketing_opt_in: request.marketingOptIn,
          ref: request.ref,
          ip,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });
    } catch (error) {
      return { status: "unavailable", reason: error instanceof Error ? error.message : "network error" };
    }
    if (response.ok) {
      const body = await response.json().catch(() => null) as { id?: unknown } | null;
      return typeof body?.id === "string" && /^[0-9a-f-]{32,36}$/.test(body.id) ? { status: "accepted", id: body.id } : { status: "accepted" };
    }
    // The service writes these messages for the visitor. Any other status is our problem, not theirs.
    if ([422, 429, 503].includes(response.status)) {
      const body = await response.json().catch(() => null) as { error?: unknown; field?: unknown } | null;
      if (typeof body?.error === "string") return { status: "refused", error: body.error, field: body.field === "maps_url" ? "mapsUrl" : body.field === "email" ? "email" : null };
    }
    return { status: "unavailable", reason: `audit service answered ${response.status}` };
  }
}

class FakeAuditEngine implements AuditEngine {
  async start(request: AuditRequest): Promise<EngineResult> {
    console.info("[fake audit engine] not started", request);
    return { status: "accepted" };
  }
}

class MissingAuditEngine implements AuditEngine {
  async start(): Promise<EngineResult> { return { status: "unavailable", reason: "AUDIT_API_URL or AUDIT_API_KEY is not set" }; }
}

// Same rule as the lead store: fakes are for local development only. On Vercel, missing settings must not look like success.
export function getAuditEngine(env: Record<string, string | undefined> = process.env): AuditEngine {
  if (env.AUDIT_API_URL && env.AUDIT_API_KEY) return new HttpAuditEngine(env.AUDIT_API_URL, env.AUDIT_API_KEY);
  return env.VERCEL_ENV ? new MissingAuditEngine() : new FakeAuditEngine();
}

function toLeadRecord(request: AuditRequest, attribution: Attribution, problem: string | null, id?: string): LeadRecord {
  const notes = [
    problem ? `Audit NOT started (${problem}). Run it by hand.` : null,
    `Marketing opt-in: ${request.marketingOptIn ? "yes" : "no"}`,
    request.ref ? `Outreach ref: ${request.ref}` : null,
  ];
  return {
    ...(id ? { id } : {}),
    type: "audit_request",
    name: null,
    email: request.email,
    business_name: request.businessName ?? "Not given (see Google Maps URL)",
    maps_url: request.mapsUrl,
    website: null,
    niche: request.niche === "healthcare" ? "clinics" : request.niche ?? "other",
    locations: request.locations ?? null,
    message: notes.filter(Boolean).join("\n"),
    utm_source: attribution.utm_source ?? null,
    utm_medium: attribution.utm_medium ?? null,
    utm_campaign: attribution.utm_campaign ?? null,
    utm_term: attribution.utm_term ?? null,
    utm_content: attribution.utm_content ?? null,
    landing_path: attribution.landing_path ?? null,
    referrer: attribution.referrer ?? null,
  };
}

export async function requestAudit(
  body: unknown,
  dependencies: { repository: LeadRepository; email: EmailProvider; engine: AuditEngine; attribution?: Attribution; ip: string | null },
): Promise<{ status: number; body: AuditResponse }> {
  const parsed = auditRequest.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path[0] === "email" || issue?.path[0] === "mapsUrl" ? issue.path[0] : null;
    return { status: 422, body: { ok: false, error: field && issue ? issue.message : "Please check the form and try again.", field } };
  }
  const request = parsed.data;
  if (request.honeypot) return { status: 202, body: { ok: true, delayed: false } };

  try {
    if (!await dependencies.repository.consumeRateLimit(hashIp(dependencies.ip ?? "unknown"))) {
      return { status: 429, body: { ok: false, error: "Too many requests from this connection. Please try again in an hour.", field: null } };
    }
  } catch (error) {
    console.error("Rate limit check failed; the audit service still applies its own", error);
  }

  const result = await dependencies.engine.start(request, dependencies.ip);
  if (result.status === "refused") return { status: 422, body: { ok: false, error: result.error, field: result.field } };

  const problem = result.status === "unavailable" ? result.reason : null;
  if (problem) console.error("Audit not started:", problem);
  const lead = toLeadRecord(request, dependencies.attribution ?? {}, problem, result.status === "accepted" ? result.id : undefined);
  // Independent of each other: either one is enough for the team to follow up.
  const [saved, told] = await Promise.allSettled([dependencies.repository.insert(lead), dependencies.email.notifyTeam(lead)]);
  if (saved.status === "rejected") console.error("Audit lead not saved", saved.reason);
  if (told.status === "rejected") console.error("Team not told about audit lead", told.reason);

  if (!problem) return { status: 202, body: { ok: true, delayed: false } };
  if (saved.status === "rejected" && told.status === "rejected") {
    return { status: 503, body: { ok: false, error: "Something went wrong on our side. Please try again, or email support@knowtly.app.", field: null } };
  }
  // The audit service emails the report itself, so this note is only needed when it couldn't start.
  await dependencies.email.confirmSubmitter(lead).catch((error) => console.error("Delay note not sent", error));
  return { status: 202, body: { ok: true, delayed: true } };
}
