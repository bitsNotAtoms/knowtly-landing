import { pricing } from "./pricing";
import type { Feature } from "./types";

export const features = [
  {
    slug: "review-monitoring",
    name: "Review monitoring and replies",
    shortDescription: "Track Google, Facebook, and Yelp reviews in one place.",
    description: "Knowtly watches for new reviews and prepares a reply that matches the moment. You decide when it goes out.",
    status: "launch",
    benefits: ["Monitor Google, Facebook, and Yelp", "Draft replies or post after approval", "Keep response work from slipping through the cracks"],
  },
  {
    slug: "review-requests",
    name: "Review requests",
    shortDescription: "Ask customers by SMS and email at the right time.",
    description: "Send a clear, respectful review request after a completed service. Every customer gets the same chance to share publicly.",
    status: "launch",
    benefits: ["SMS and email requests", "Clear request timing", "Straightforward customer follow-up"],
  },
  {
    slug: "feedback-recovery",
    name: "Feedback recovery",
    shortDescription: "Catch concerns early and follow up with care.",
    description: "Knowtly helps you respond when a customer needs attention. It does not hide negative feedback or limit public review options.",
    status: "launch",
    benefits: ["Surface customer concerns", "Create a practical follow-up plan", "Keep public review access open to every customer"],
  },
  {
    slug: "maps-listing-audit",
    name: "Maps listing audit",
    shortDescription: "Find listing gaps that make local discovery harder.",
    description: "Review the details customers and search engines see on your Maps listing, then work through the fixes with approval.",
    status: "launch",
    benefits: ["Check core listing information", "Spot missing details", "Prioritize practical fixes"],
  },
  {
    slug: "geo-grid-rank-tracker",
    name: "Geo-grid Maps rank tracker",
    shortDescription: "See where you appear across the areas you serve.",
    description: "Track Maps visibility by area instead of relying on one search from one location.",
    status: "launch",
    benefits: ["Location-based visibility checks", `${pricing.paid.geoGridKeywordsPerLocation} geo-grid keywords per paid location`, "Clear reporting for service areas"],
  },
  {
    slug: "crm-webhooks",
    name: "CRM webhooks",
    shortDescription: "Connect reputation work to your existing workflow.",
    description: "Send useful reputation events to your CRM so your team can act without copying details between tools.",
    status: "launch",
    benefits: ["Event-based handoffs", "Keep customer work connected", "Use your existing CRM process"],
  },
] satisfies Feature[];

export const launchFeatures = features.filter((feature) => feature.status === "launch");
