export type IndustrySlug = "auto-repair" | "home-services" | "legal";

export type AgentSlug = "reviews" | "local-seo" | "audit";

export type AgentDefinition = {
  slug: AgentSlug;
  name: string;
  cta: string;
  outcome: string;
  summary: string;
  liveFeatures: string[];
  comingSoonFeatures: string[];
  industryExamples: Record<IndustrySlug, string>;
};

export const agents = [
  {
    slug: "reviews",
    name: "Remy, your Reviews agent",
    cta: "See Remy",
    outcome: "More reviews. Every one answered.",
    summary: "Gets more reviews and replies to every one. Review requests go to every customer by WhatsApp or email; negative replies wait for your approval.",
    liveFeatures: [
      "Starts automatically when a job is marked done, from the software the business already uses through a webhook or Zapier. CSV upload is a backup.",
      "Sends one review request to every customer by WhatsApp or email, plus one reminder.",
      "Gives every customer the same ask on one page, with Google, Facebook and private-feedback options side by side.",
      "Respects quiet hours, consent and opt-outs, and never asks the same customer twice within 90 days.",
      "Creates a QR code and review link for the counter, invoices and receipts.",
      "Pulls Google and Facebook reviews into one inbox.",
      "Drafts replies in the business's voice and in the reviewer's language. Positive replies post automatically; negative ones wait for the owner's approval.",
      "Public replies never share customer details, admit fault or offer refunds. For legal businesses, it never confirms or implies a client relationship.",
      "Sends an instant alert for every negative review, with a reply ready to approve.",
      "Drafts private responses to complaints from the feedback page, for the owner to approve and send.",
    ],
    comingSoonFeatures: [
      "Text message (SMS) requests in the US.",
      "Yelp monitoring with one-tap posting in the US. Never asks for Yelp reviews.",
      "Review widgets for the business's website.",
      "Customer satisfaction surveys, kept separate from review asks.",
      "A staff leaderboard showing which team members bring in the most reviews.",
    ],
    industryExamples: {
      "auto-repair": "After a brake job or oil change is marked done, it asks every customer by WhatsApp or email and drafts measured replies. Negative replies wait for shop approval.",
      "home-services": "After an HVAC repair or plumbing call is marked done, it asks every customer by WhatsApp or email and drafts replies. Negative replies wait for owner approval.",
      legal: "Prepares the same respectful review request for every customer on the firm's chosen timing. Public replies never confirm or imply a client relationship; negative replies wait for attorney approval.",
    },
  },
  {
    slug: "local-seo",
    name: "Milo, your Local SEO agent",
    cta: "See Milo",
    outcome: "Move up on Google Maps.",
    summary: "Works on your Google Maps ranking with a complete Google Business Profile, weekly posts and local rank tracking. Profile edits and posts need your approval.",
    liveFeatures: [
      "Keeps the Google Business Profile complete: hours, special hours, categories, services and description. Changes go live only after the owner approves.",
      "Schedules weekly Google Business Profile posts for the owner's approval before they go live.",
      "Tracks Maps rank weekly on a grid around the business, for up to five keywords. Works for service-area businesses with no storefront.",
      "Shows calls, direction requests, website clicks and the searches that found the business.",
    ],
    comingSoonFeatures: [
      "Checks whether ChatGPT, Gemini and Perplexity recommend the business.",
      "Keeps the business's name, address and hours consistent across directories.",
    ],
    industryExamples: {
      "auto-repair": "Prepares updated shop hours, repair categories and services for approval, schedules weekly Google posts and tracks Maps rank around the shop.",
      "home-services": "Tracks Maps rank across the service area, even without a storefront, and prepares profile updates and weekly Google posts for approval.",
      legal: "Prepares practice categories, office hours, services and weekly Google posts for approval, and tracks local Maps rank for the firm.",
    },
  },
  {
    slug: "audit",
    name: "Arya, your Audit agent",
    cta: "See Arya",
    outcome: "Find what holds you back.",
    summary: "Scores your Google Business Profile against nearby competitors and builds a ranked fix plan. Remy, your Reviews agent, and Milo, your Local SEO agent, carry out the fixes you approve.",
    liveFeatures: [
      "Scores the Google Business Profile out of 100 against the top three nearby competitors.",
      "Checks that the name, address and phone match across Google, the website, Facebook and Yelp.",
      "Builds a ranked fix plan and hands each fix to Remy, Milo or the owner. Fixes that need approval wait for the owner.",
      "Re-audits monthly and shows the score history.",
      "Runs free as the free audit",
    ],
    comingSoonFeatures: [
      "Website SEO and AI-search audit.",
      "Social profile audits.",
      "A weekly summary of changes and competitor activity.",
    ],
    industryExamples: {
      "auto-repair": "Scores the shop's Google Business Profile against three nearby competitors and ranks the fixes for the agents or owner to carry out after approval.",
      "home-services": "Scores the Google Business Profile, checks contact details across Google, the website, Facebook and Yelp, and assigns a ranked fix plan.",
      legal: "Compares the firm's Google Business Profile with three nearby competitors and assigns a ranked fix plan for owner approval.",
    },
  },
] satisfies AgentDefinition[];

export const agentBySlug = Object.fromEntries(agents.map((agent) => [agent.slug, agent])) as Record<AgentSlug, AgentDefinition>;
