export const siteConfig = {
  name: "Knowtly",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.knowtly.app",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.knowtly.app",
  signupEnabled: process.env.SIGNUP_ENABLED === "true",
  isPreview: process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production",
} as const;

export { sitePositioning } from "@/content/site";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function appUrl(path: string, params: Record<string, string | undefined> = {}) {
  const url = new URL(path, siteConfig.appUrl);
  for (const [key, value] of Object.entries(params)) if (value) url.searchParams.set(key, value);
  return url.toString();
}

export const metadataBase = new URL(siteConfig.siteUrl);
