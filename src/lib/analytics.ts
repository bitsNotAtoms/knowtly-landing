"use client";

import type { PostHog } from "posthog-js";
import { getBrowserAttribution } from "./attribution";

type EventName = "cta_click" | "waitlist_submitted" | "audit_request_submitted" | "contact_submitted";

let client: Promise<PostHog | null> | null = null;

// posthog-js is loaded on demand so pages don't ship it when analytics is off (fake mode or no key).
function getClient() {
  if (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER_MODE !== "live" || !process.env.NEXT_PUBLIC_POSTHOG_KEY) return Promise.resolve(null);
  client ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
      cross_subdomain_cookie: true,
      person_profiles: "identified_only",
    });
    return posthog;
  }).catch(() => null);
  return client;
}

export function track(event: EventName, properties: { niche?: string; cta?: string } = {}) {
  void getClient().then((posthog) => posthog?.capture(event, { ...getBrowserAttribution(), ...properties }));
}
