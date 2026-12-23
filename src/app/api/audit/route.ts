import { NextResponse, type NextRequest } from "next/server";
import { attributionCookieName, decodeAttribution } from "@/lib/attribution";
import { getAuditEngine, requestAudit } from "@/lib/audit-core";
import { getEmailProvider } from "@/lib/email";
import { clientIp, getLeadRepository } from "@/lib/lead-core";

export const maxDuration = 30;

/** The free audit form posts here. This route holds the audit service's key, so the browser never sees it. */
export async function POST(request: NextRequest) {
  // JSON only: browsers won't send it from another site's page without asking first.
  const body = request.headers.get("content-type")?.startsWith("application/json") ? await request.json().catch(() => null) : null;
  const result = await requestAudit(body, {
    repository: getLeadRepository(),
    email: getEmailProvider(),
    engine: getAuditEngine(),
    attribution: decodeAttribution(request.cookies.get(attributionCookieName)?.value),
    ip: clientIp(request.headers),
  });
  return NextResponse.json(result.body, { status: result.status });
}
