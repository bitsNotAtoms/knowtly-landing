"use server";

import { cookies, headers } from "next/headers";
import { attributionCookieName, decodeAttribution } from "./attribution";
import { getEmailProvider } from "./email";
import { clientIp, getLeadRepository, submitLeadWithDependencies, type LeadActionState } from "./lead-core";

export async function submitLead(previous: LeadActionState, formData: FormData) {
  const requestHeaders = await headers();
  return submitLeadWithDependencies(previous, formData, {
    repository: getLeadRepository(),
    email: getEmailProvider(),
    attribution: decodeAttribution((await cookies()).get(attributionCookieName)?.value),
    ip: clientIp(requestHeaders) ?? "unknown",
  });
}
