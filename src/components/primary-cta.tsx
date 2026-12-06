"use client";

import { useEffect, useRef } from "react";
import { getBrowserAttribution, utmKeys } from "@/lib/attribution";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

type Props = { niche?: string; className?: string; children?: React.ReactNode; signupEnabled: boolean };

export function PrimaryCta({ niche, className = "button button-primary", children, signupEnabled }: Props) {
  // A free tier exists, so once signup is live the CTA invites people to start on it.
  children ??= signupEnabled ? "Get started free" : "Get early access";
  const ref = useRef<HTMLAnchorElement>(null);
  const fallbackHref = signupEnabled ? `${siteConfig.appUrl}/signup${niche ? `?niche=${encodeURIComponent(niche)}` : ""}` : `/early-access${niche ? `?niche=${encodeURIComponent(niche)}` : ""}`;

  useEffect(() => {
    if (!signupEnabled) return;
    const url = new URL("/signup", siteConfig.appUrl);
    if (niche) url.searchParams.set("niche", niche);
    const attribution = getBrowserAttribution();
    for (const key of utmKeys) if (attribution[key]) url.searchParams.set(key, attribution[key]!);
    if (ref.current) ref.current.href = url.toString();
  }, [niche, signupEnabled]);

  return (
    <a
      ref={ref}
      className={className}
      href={fallbackHref}
      onClick={(event) => {
        track("cta_click", { niche, cta: String(children) });
        if (!signupEnabled) {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent("knowtly:open-waitlist", { detail: { niche } }));
        }
      }}
    >
      {children}
    </a>
  );
}
