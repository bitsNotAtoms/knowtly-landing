import type { Tool } from "./types";

export const tools = [
  {
    slug: "reputation-audit",
    name: "Free reputation audit",
    description: "Request a manual review of your reviews and Maps presence. The Knowtly team sends it within two business days.",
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
