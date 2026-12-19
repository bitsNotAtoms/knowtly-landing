export const home = {
  title: "AI Agents for Reviews and Local SEO",
  category: "Agentic reputation management and local SEO",
  headline: "Your reviews and your Google Maps ranking, run by AI agents.",
  summary: "Remy, Milo and Arya do the work. You approve it.",
  teamSummary: "Get more reviews, move up on Google Maps, and find what holds your business back with a team that handles the repeat work.",
  activity: [
    { slug: "reviews", detail: "Reply drafted to a 2★ review." },
    { slug: "local-seo", detail: "Weekly Google post and updated holiday hours." },
    { slug: "audit", detail: "Fix plan ready. Score: 62/100." },
  ],
  loop: [
    { name: "Audit", detail: "An agent checks the starting point" },
    { name: "Plan", detail: "Agents build the work queue" },
    { name: "Act", detail: "Remy and Milo carry out the fixes you approve." },
    { name: "Report", detail: "Agents show what changed" },
    { name: "Re-audit", detail: "The agent loop starts again" },
  ],
} as const;
