import { createHmac } from "node:crypto";
import { z } from "zod";
import type { Attribution } from "./attribution";
import type { EmailProvider } from "./email";
import { getServiceClient } from "./supabase";
import type { LeadType } from "@/content/types";

export type LeadActionState =
  | { status: "idle" }
  | { status: "success"; redirectTo?: string }
  | { status: "error"; fieldErrors?: Record<string, string[]>; formError?: string };

const optionalUrl = z.union([z.literal(""), z.string().url("Enter a full URL including https://")]).transform((value) => value || null);
const optionalLocations = z.preprocess((value) => value === "" ? null : value, z.coerce.number().int().min(1).max(10000).nullable());
const core = z.object({
  type: z.enum(["waitlist", "audit_request", "contact"]),
  email: z.string().trim().email("Enter a valid email address"),
  name: z.string().trim().max(120).optional().transform((value) => value || null),
  businessName: z.string().trim().min(2, "Enter your business name").max(160),
  mapsUrl: optionalUrl,
  website: optionalUrl,
  niche: z.enum(["auto-repair", "body-shop", "home-services", "legal", "healthcare", "clinics", "other"]),
  locations: optionalLocations,
  message: z.string().trim().max(2000).optional().transform((value) => value || null),
  honeypot: z.string().max(0).optional(),
  startedAt: z.coerce.number().int().positive(),
});

export type LeadRecord = {
  type: LeadType;
  name: string | null;
  email: string;
  business_name: string;
  maps_url: string | null;
  website: string | null;
  niche: string;
  locations: number | null;
  message: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  landing_path: string | null;
  referrer: string | null;
};

export interface LeadRepository {
  consumeRateLimit(ipHash: string): Promise<boolean>;
  insert(lead: LeadRecord): Promise<void>;
}

export class SupabaseLeadRepository implements LeadRepository {
  async consumeRateLimit(ipHash: string) {
    const { data, error } = await getServiceClient().rpc("check_marketing_rate_limit", { p_ip_hash: ipHash });
    if (error) throw error;
    return data === true;
  }
  async insert(lead: LeadRecord) {
    const { error } = await getServiceClient().from("marketing_leads").insert(lead);
    if (error) throw error;
  }
}

class FakeLeadRepository implements LeadRepository {
  async consumeRateLimit() { return true; }
  async insert(lead: LeadRecord) { console.info("[fake lead store] not saved", lead); }
}

// Local development without Supabase logs leads instead of saving them.
// Any Vercel deployment (VERCEL_ENV set) always uses Supabase, so a missing database fails loudly there.
export function getLeadRepository(env: Record<string, string | undefined> = process.env): LeadRepository {
  const supabaseConfigured = Boolean(env.SUPABASE_URL && env.SUPABASE_SECRET_KEY);
  return !env.VERCEL_ENV && !supabaseConfigured ? new FakeLeadRepository() : new SupabaseLeadRepository();
}

function formDataToObject(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function hashIp(ip: string) {
  const secret = process.env.RATE_LIMIT_HMAC_SECRET;
  if (!secret) throw new Error("RATE_LIMIT_HMAC_SECRET is not configured.");
  return createHmac("sha256", secret).update(ip).digest("hex");
}

function toLeadRecord(input: z.infer<typeof core>, attribution: Attribution): LeadRecord {
  const isHealthcare = input.niche === "healthcare";
  return {
    type: isHealthcare ? "contact" : input.type,
    name: input.name,
    email: input.email,
    business_name: input.businessName,
    maps_url: input.mapsUrl,
    website: input.website,
    niche: isHealthcare ? "clinics" : input.niche,
    locations: input.locations,
    message: input.message,
    utm_source: attribution.utm_source ?? null,
    utm_medium: attribution.utm_medium ?? null,
    utm_campaign: attribution.utm_campaign ?? null,
    utm_term: attribution.utm_term ?? null,
    utm_content: attribution.utm_content ?? null,
    landing_path: attribution.landing_path ?? null,
    referrer: attribution.referrer ?? null,
  };
}

export async function submitLeadWithDependencies(
  _previous: LeadActionState,
  formData: FormData,
  dependencies: { repository: LeadRepository; email: EmailProvider; attribution?: Attribution; ip?: string; now?: number },
): Promise<LeadActionState> {
  const parsed = core.safeParse(formDataToObject(formData));
  if (!parsed.success) return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };
  const input = parsed.data;
  if (input.type === "audit_request" && !input.mapsUrl) {
    return { status: "error", fieldErrors: { mapsUrl: ["Enter your Google Maps URL"] } };
  }
  const now = dependencies.now ?? Date.now();
  if (input.honeypot || now - input.startedAt < 3000) return { status: "success" };
  try {
    const allowed = await dependencies.repository.consumeRateLimit(hashIp(dependencies.ip ?? "unknown"));
    if (!allowed) return { status: "error", formError: "Too many requests from this connection. Please try again in an hour." };
    const lead = toLeadRecord(input, dependencies.attribution ?? {});
    await dependencies.repository.insert(lead);
    try {
      await dependencies.email.notifyTeam(lead);
      await dependencies.email.confirmSubmitter(lead);
    } catch (error) {
      console.error("Lead stored but email failed", error);
    }
    return { status: "success", redirectTo: lead.type === "audit_request" ? "/tools/reputation-audit/thanks" : undefined };
  } catch (error) {
    console.error("Lead submission failed", error);
    return { status: "error", formError: "We could not save your request. Please try again." };
  }
}
