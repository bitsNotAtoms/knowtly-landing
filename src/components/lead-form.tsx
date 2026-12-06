"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { submitLead } from "@/lib/lead";
import type { LeadActionState } from "@/lib/lead-core";
import { track } from "@/lib/analytics";
import type { LeadType, Niche } from "@/content/types";

const idle: LeadActionState = { status: "idle" };
const nicheOptions: Array<{ value: Niche; label: string }> = [
  { value: "auto-repair", label: "Auto repair" }, { value: "body-shop", label: "Body shop" }, { value: "home-services", label: "Home services" }, { value: "legal", label: "Legal" }, { value: "healthcare", label: "Healthcare" }, { value: "other", label: "Other" },
];

type Props = { type: LeadType; defaultNiche?: Niche; compact?: boolean };

export function LeadForm({ type, defaultNiche = "auto-repair", compact = false }: Props) {
  const [state, action, pending] = useActionState(submitLead, idle);
  const [niche, setNiche] = useState<Niche>(defaultNiche);
  const [startedAt] = useState(() => Date.now());
  useEffect(() => {
    if (state.status !== "success") return;
    track(type === "waitlist" ? "waitlist_submitted" : type === "audit_request" ? "audit_request_submitted" : "contact_submitted", { niche: niche === "healthcare" ? "clinics" : niche });
    if (state.redirectTo) window.location.assign(state.redirectTo);
  }, [state, type, niche]);
  if (state.status === "success" && !state.redirectTo) return <div className="form-success" role="status"><h3>Thanks. We have your request.</h3><p>The Knowtly team will follow up soon.</p></div>;
  const errorFor = (field: string) => state.status === "error" ? state.fieldErrors?.[field]?.[0] : undefined;
  const fieldError = (field: string) => errorFor(field) ? <span className="field-error">{errorFor(field)}</span> : null;
  const isAudit = type === "audit_request";
  const isContact = type === "contact";
  const lockedNiche = defaultNiche === "clinics";
  return <form
    action={action}
    // Submitting through a transition skips React's automatic form reset, so typed values survive a validation error. `action` stays for no-JS submits.
    onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); startTransition(() => action(data)); }}
    className={`lead-form ${compact ? "lead-form-compact" : ""}`}
    noValidate
  >
    <input type="hidden" name="type" value={type} />
    <input type="hidden" name="startedAt" value={startedAt} />
    <label className="trap" aria-hidden="true">Leave this empty<input name="honeypot" tabIndex={-1} autoComplete="off" /></label>
    {isContact ? <label>Name<input name="name" autoComplete="name" aria-invalid={Boolean(errorFor("name"))} />{fieldError("name")}</label> : <input type="hidden" name="name" value="" />}
    <label>Business name<input name="businessName" required autoComplete="organization" aria-invalid={Boolean(errorFor("businessName"))} />{fieldError("businessName")}</label>
    <label>Email<input name="email" type="email" required autoComplete="email" aria-invalid={Boolean(errorFor("email"))} />{fieldError("email")}</label>
    {lockedNiche ? <input type="hidden" name="niche" value="clinics" /> : <label>Niche<select name="niche" value={niche} onChange={(event) => setNiche(event.target.value as Niche)}>{nicheOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>}
    {type === "waitlist" ? <label>Number of locations<input name="locations" type="number" min="1" defaultValue="1" required aria-invalid={Boolean(errorFor("locations"))} />{fieldError("locations")}</label> : <input type="hidden" name="locations" value="" />}
    <label>Google Maps URL{isAudit ? <span aria-hidden="true"> *</span> : " (optional)"}<input name="mapsUrl" type="url" required={isAudit} placeholder="https://maps.google.com/..." aria-invalid={Boolean(errorFor("mapsUrl"))} />{fieldError("mapsUrl")}</label>
    {isAudit ? <label>Website (optional)<input name="website" type="url" placeholder="https://example.com" aria-invalid={Boolean(errorFor("website"))} />{fieldError("website")}</label> : <input type="hidden" name="website" value="" />}
    {isAudit || isContact ? <label>Message (optional)<textarea name="message" rows={3} aria-invalid={Boolean(errorFor("message"))} />{fieldError("message")}</label> : <input type="hidden" name="message" value="" />}
    {niche === "healthcare" && type === "waitlist" ? <p className="healthcare-note">Healthcare is contact-only while Knowtly prepares the right safeguards. This request will go to the clinics contact flow.</p> : null}
    {state.status === "error" && (state.formError || state.fieldErrors) ? <p className="form-error" role="alert">{state.formError ?? "Please fix the highlighted fields."}</p> : null}
    <button className="button button-primary" disabled={pending} type="submit">{pending ? "Sending..." : isAudit ? "Request free audit" : niche === "healthcare" ? "Contact the team" : isContact ? "Send message" : "Get early access"}</button>
  </form>;
}
