import type { Tool } from "./types";

export const tools = [
  {
    slug: "reputation-audit",
    name: "Free reputation audit",
    description: "Start with the free version of Arya, your Audit agent: a review of your reviews and local SEO. The Knowtly team fulfils it manually within two business days during early access.",
    status: "live",
    category: "Reviews and Maps",
  },
  {
    slug: "review-request-checklist",
    name: "Review request checklist",
    description: "A practical checklist for a consistent review-request process.",
    status: "soon",
    category: "Reviews",
  },
] satisfies Tool[];

export const liveTools = tools.filter((tool) => tool.status === "live");
