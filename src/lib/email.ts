import { Resend } from "resend";
import type { LeadRecord } from "./lead-core";

export type LeadEmail = LeadRecord;

export interface EmailProvider {
  notifyTeam(lead: LeadEmail): Promise<void>;
  confirmSubmitter(lead: LeadEmail): Promise<void>;
}

const sender = process.env.RESEND_FROM_EMAIL ?? "Knowtly <support@knowtly.app>";
const teamEmail = process.env.CONTACT_NOTIFICATION_EMAIL ?? "support@knowtly.app";

const label = (type: LeadEmail["type"]) => type.replace("_", " ");

export function teamNotificationText(lead: LeadEmail) {
  const rows: Array<[string, string | number | null]> = [
    ["Type", label(lead.type)], ["Report ID", lead.id ?? null], ["Name", lead.name], ["Email", lead.email], ["Business", lead.business_name], ["Niche", lead.niche],
    ["Locations", lead.locations], ["Google Maps URL", lead.maps_url], ["Website", lead.website], ["Message", lead.message],
    ["UTM source", lead.utm_source], ["UTM medium", lead.utm_medium], ["UTM campaign", lead.utm_campaign], ["UTM term", lead.utm_term], ["UTM content", lead.utm_content],
    ["Landing path", lead.landing_path], ["Referrer", lead.referrer],
  ];
  return rows.filter(([, value]) => value !== null && value !== "").map(([key, value]) => `${key}: ${value}`).join("\n");
}

function confirmationText(lead: LeadEmail) {
  // Only sent when the audit service couldn't start; otherwise the report itself is the reply.
  if (lead.type === "audit_request") return "Thanks for requesting a free Knowtly audit. It is taking longer than usual, so the Knowtly team will email it to you as soon as it is ready. You don't need to do anything.";
  return "Thanks for reaching out to Knowtly. The team will follow up soon.";
}

class FakeEmailProvider implements EmailProvider {
  async notifyTeam(lead: LeadEmail) { console.info("[fake email] team notification", { to: teamEmail, text: teamNotificationText(lead) }); }
  async confirmSubmitter(lead: LeadEmail) { console.info("[fake email] submitter confirmation", { to: lead.email, text: confirmationText(lead) }); }
}

class ResendEmailProvider implements EmailProvider {
  private resend = new Resend(process.env.RESEND_API_KEY);
  async notifyTeam(lead: LeadEmail) {
    const { error } = await this.resend.emails.send({
      from: sender,
      to: teamEmail,
      replyTo: lead.email,
      subject: `New Knowtly ${label(lead.type)}: ${lead.business_name}`,
      text: teamNotificationText(lead),
    });
    if (error) throw new Error(error.message);
  }
  async confirmSubmitter(lead: LeadEmail) {
    const { error } = await this.resend.emails.send({
      from: sender,
      to: lead.email,
      subject: "We received your Knowtly request",
      text: confirmationText(lead),
    });
    if (error) throw new Error(error.message);
  }
}

export function getEmailProvider(): EmailProvider {
  return process.env.EMAIL_PROVIDER_MODE === "live" ? new ResendEmailProvider() : new FakeEmailProvider();
}
