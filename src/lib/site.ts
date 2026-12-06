export const siteConfig = {
  name: "Knowtly",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.knowtly.app",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.knowtly.app",
  signupEnabled: process.env.SIGNUP_ENABLED === "true",
  isPreview: process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production",
} as const;

export const sitePositioning = {
  title: "Knowtly: Agentic Reputation Management for Local Businesses",
  category: "Agentic reputation management for local businesses",
  explanation: "AI agents that do the work, not just alert you.",
  description: "Knowtly is the agentic reputation management platform for local businesses: AI agents that do the work, not just alert you, with owner approval.",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function appUrl(path: string, params: Record<string, string | undefined> = {}) {
  const url = new URL(path, siteConfig.appUrl);
  for (const [key, value] of Object.entries(params)) if (value) url.searchParams.set(key, value);
  return url.toString();
}

export const metadataBase = new URL(siteConfig.siteUrl);
