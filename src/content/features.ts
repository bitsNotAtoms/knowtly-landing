import { pricing } from "./pricing";
import type { Feature } from "./types";

export const features = [
  {
    slug: "review-monitoring",
    name: "Review monitoring and replies",
    shortDescription: "Track Google and Facebook reviews in one inbox.",
    description: "Remy, your Reviews agent, drafts replies in your voice and the reviewer's language. Positive replies post automatically; negative ones wait for approval. Yelp monitoring with one-tap posting in the US is coming soon.",
    status: "launch",
    benefits: ["Monitor Google and Facebook", "Post positive replies automatically; approve negative replies", "Get instant negative-review alerts with a ready reply"],
  },
  {
    slug: "review-requests",
    name: "Review requests",
    shortDescription: "Ask every customer by WhatsApp or email after the job.",
    description: "Remy, your Reviews agent, sends one request to every customer after a job is marked done through a webhook or Zapier, with CSV upload as a backup. Everyone gets the same Google, Facebook and private-feedback options. US text message (SMS) requests are coming soon.",
    status: "launch",
    benefits: ["WhatsApp or email requests, plus one reminder", "Quiet hours, consent, opt-outs and a 90-day repeat-request limit", "QR code and review link for counters, invoices and receipts"],
  },
  {
    slug: "feedback-recovery",
    name: "Feedback recovery",
    shortDescription: "Catch concerns early and follow up with care.",
    description: "Remy, your Reviews agent, drafts private responses to complaints from the feedback page for you to approve and send. Every customer keeps the same public review options.",
    status: "launch",
    benefits: ["Surface customer concerns", "Create a practical follow-up plan", "Keep public review access open to every customer"],
  },
  {
    slug: "maps-listing-audit",
    name: "Maps listing audit",
    shortDescription: "Find listing gaps that make local discovery harder.",
    description: "Arya, your Audit agent, scores your Google Business Profile out of 100 against the top three nearby competitors, checks contact details and assigns a ranked fix plan for approval.",
    status: "launch",
    benefits: ["Check name, address and phone across Google, your website, Facebook and Yelp", "Assign fixes to the right agent or the owner", "Re-audit monthly and show score history"],
  },
  {
    slug: "geo-grid-rank-tracker",
    name: "Geo-grid Maps rank tracker",
    shortDescription: "See where you appear across the areas you serve.",
    description: "Milo, your Local SEO agent, tracks Maps rank weekly on a grid around your business. It works for service-area businesses with no storefront.",
    status: "launch",
    benefits: ["Location-based visibility checks", `${pricing.paid.geoGridKeywordsPerLocation} geo-grid keywords per paid location`, "Clear reporting for service areas"],
  },
  {
    slug: "crm-webhooks",
    name: "CRM webhooks",
    shortDescription: "Connect reputation work to your existing workflow.",
    description: "Start review requests when a job is marked done in your existing software through a webhook or Zapier. CSV upload is the backup.",
    status: "launch",
    benefits: ["Trigger requests from completed jobs", "Connect through a webhook or Zapier", "Use CSV upload as a backup"],
  },
] satisfies Feature[];

export const launchFeatures = features.filter((feature) => feature.status === "launch");
