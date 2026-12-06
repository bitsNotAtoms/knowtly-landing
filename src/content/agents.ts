export type IndustrySlug = "auto-repair" | "home-services" | "legal";

export type AgentSlug = "request" | "reply" | "audit";

export type AgentDefinition = {
  slug: AgentSlug;
  name: string;
  outcome: string;
  summary: string;
  liveFeatures: string[];
  comingSoonFeatures: string[];
  industryExamples: Record<IndustrySlug, string>;
};

export const agents = [
  {
    slug: "request",
    name: "Request agent",
    outcome: "More 5-star reviews",
    summary: "Asks every customer for a review after the job, by text or email.",
    liveFeatures: [
      "Starts automatically when a job is marked done, from the software the business already uses through a webhook or Zapier. CSV upload is a backup.",
      "Sends one review ask by text or email, then one reminder if the link is not clicked.",
      "Gives every customer the same ask on one page, with Google, Facebook and private-feedback options side by side.",
      "Respects quiet hours, consent and opt-outs, and never asks the same customer twice within 90 days.",
      "Creates a QR code and review link for the counter, invoices and receipts.",
    ],
    comingSoonFeatures: [
      "Customer satisfaction surveys, kept separate from review asks.",
      "A staff leaderboard showing which team members bring in the most reviews.",
    ],
    industryExamples: {
      "auto-repair": "After a brake job or oil change is marked done, it gives every customer the same review ask by text or email.",
      "home-services": "After an HVAC repair or plumbing call is marked done, it gives every customer the same review ask by text or email.",
      legal: "After a consultation, it prepares the same respectful review ask for every eligible customer on the firm's chosen timing.",
    },
  },
  {
    slug: "reply",
    name: "Reply agent",
    outcome: "Every review answered",
    summary: "Drafts review and complaint responses in the business's voice, with the right approval controls.",
    liveFeatures: [
      "Brings Google, Facebook and Yelp reviews into one inbox.",
      "Drafts replies in the business's own voice, posts positive replies automatically, and holds negative ones for the owner's approval.",
      "Never shares customer details, admits fault or offers refunds in public. For legal businesses, it never confirms or implies a client relationship.",
      "Sends an instant alert for every negative review, with a reply ready to approve.",
      "Drafts a private response to complaints sent through the feedback page, for the owner to approve and send.",
      "For Yelp, drafts the reply; the owner posts it with one tap.",
    ],
    comingSoonFeatures: [
      "Replies in the reviewer's language.",
      "Review widgets for the business's website.",
    ],
    industryExamples: {
      "auto-repair": "Drafts a measured reply to a brake-job or oil-change review, then holds a negative reply for shop approval.",
      "home-services": "Drafts a practical reply to an HVAC repair or plumbing-call review, with a negative reply ready for approval.",
      legal: "Drafts a neutral response to a consultation review and never confirms or implies a client relationship.",
    },
  },
  {
    slug: "audit",
    name: "Audit agent",
    outcome: "A higher Maps rank",
    summary: "Audits the Google Business Profile, tracks local ranking and starts the fixes it can.",
    liveFeatures: [
      "Scores the Google Business Profile out of 100 against the top three nearby competitors.",
      "Checks that the name, address and phone match across Google, the website, Facebook and Yelp.",
      "Tracks Maps ranking every week on a grid around the business, for up to five keywords.",
      "Builds a ranked fix plan split into what Knowtly does and what the owner does, then starts the fixes it can.",
      "Re-audits monthly and shows the score history.",
      "Makes a free version available under /tools as the free audit.",
    ],
    comingSoonFeatures: [
      "Checks whether AI assistants like ChatGPT, Gemini and Perplexity recommend the business.",
      "A weekly brief explaining what changed, why and what to do next, including what customers mention most and what competitors are doing.",
    ],
    industryExamples: {
      "auto-repair": "Checks how a brake-job or oil-change search performs around the shop, then builds the next Maps fix plan.",
      "home-services": "Checks how an HVAC repair or plumbing-call search performs across the service area, then builds the next Maps fix plan.",
      legal: "Checks how the firm appears for consultation-related local searches, then builds a ranked fix plan for approval.",
    },
  },
] satisfies AgentDefinition[];

export const agentBySlug = Object.fromEntries(agents.map((agent) => [agent.slug, agent])) as Record<AgentSlug, AgentDefinition>;
