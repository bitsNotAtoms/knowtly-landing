"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { AuditField, AuditResponse } from "@/lib/audit-core";
import { track } from "@/lib/analytics";
import { nicheOptions } from "./lead-form";

const failed: AuditResponse = { ok: false, error: "We couldn't send your request. Check your connection and try again.", field: null };

/** Outreach links carry the business: ?maps=<Google Maps link>&name=<business>&ref=<which message>. */
function googleMapsLink(value: string | null) {
  try {
    const { protocol, hostname } = new URL(value ?? "");
    return protocol === "https:" && /^(maps\.app\.goo\.gl|((www|maps)\.)?google\.[a-z.]{2,6})$/.test(hostname) ? value! : "";
  } catch {
    return "";
  }
}

export function AuditForm() {
  const router = useRouter();
  const params = useSearchParams();
  const prefilled = googleMapsLink(params.get("maps"));
  const prefilledName = params.get("name")?.trim().slice(0, 80) ?? "";
  const linkedNiche = nicheOptions.find((option) => option.value === params.get("niche"))?.value ?? "";
  const [choosing, setChoosing] = useState(!prefilled);
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<Extract<AuditResponse, { ok: false }> | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");
    setPending(true);
    setProblem(null);
    const result: AuditResponse = await fetch("/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: text("email"),
        mapsUrl: choosing ? text("mapsUrl") : prefilled,
        businessName: choosing ? text("businessName") : prefilledName,
        niche: text("niche") || linkedNiche || null,
        locations: text("locations"),
        marketingOptIn: data.get("marketingOptIn") === "on",
        ref: params.get("ref")?.slice(0, 100) ?? null,
        honeypot: text("honeypot"),
      }),
    }).then((response) => response.json() as Promise<AuditResponse>).catch(() => failed);
    if (result.ok) {
      track("audit_request_submitted", { niche: text("niche") || linkedNiche || undefined });
      router.push(`/tools/reputation-audit/thanks${result.delayed ? "?delayed=1" : ""}`);
      return; // stays "pending" until the next page shows, so it can't be sent twice
    }
    if (result.field === "mapsUrl") setChoosing(true);
    setProblem(result);
    setPending(false);
  }

  const aria = (field: AuditField) => problem?.field === field ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};
  const fieldError = (field: AuditField) => problem?.field === field ? <span className="field-error" id={`${field}-error`} role="alert">{problem.error}</span> : null;

  return <form className="lead-form audit-form" onSubmit={submit} noValidate>
    <label className="trap" aria-hidden="true">Leave this empty<input name="honeypot" tabIndex={-1} autoComplete="off" /></label>
    {choosing ? null : <p className="audit-for">Audit for <strong>{prefilledName || "your business on Google Maps"}</strong> <button type="button" className="text-link" onClick={() => setChoosing(true)}>Not you? Change it</button></p>}
    <label>Email<input name="email" type="email" required autoComplete="email" {...aria("email")} />{fieldError("email")}</label>
    {choosing ? <>
      <label>Google Maps link<input name="mapsUrl" type="text" inputMode="url" required autoComplete="off" defaultValue={prefilled} placeholder="https://maps.app.goo.gl/..." {...aria("mapsUrl")} />{fieldError("mapsUrl")}<small>Open your business in Google Maps, tap Share and copy the link.</small></label>
      <label>Business name (optional)<input name="businessName" autoComplete="organization" maxLength={160} defaultValue={prefilledName} /></label>
      <label>Type of business (optional)<select name="niche" defaultValue={linkedNiche}><option value="">Choose one</option>{nicheOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
      <label>Number of locations (optional)<input name="locations" type="number" inputMode="numeric" min="1" max="10000" /></label>
    </> : null}
    <label className="check-row"><input name="marketingOptIn" type="checkbox" /><span>Also send me tips on reviews and local SEO, and Knowtly news. You can stop them at any time.</span></label>
    {problem && !problem.field ? <p className="form-error" role="alert">{problem.error}</p> : null}
    <button className="button button-primary" disabled={pending} type="submit">{pending ? "Sending..." : "Email me my free audit"}</button>
  </form>;
}
