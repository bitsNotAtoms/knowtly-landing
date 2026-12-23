import type { Tool } from "./types";

export const tools = [
  {
    slug: "reputation-audit",
    name: "Free reputation audit",
    description: "Start with the free version of Arya, your Audit agent: scores for your reviews and local SEO, a comparison with three nearby businesses and a ranked fix plan, emailed to you in minutes.",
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
