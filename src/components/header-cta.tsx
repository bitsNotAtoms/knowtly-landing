"use client";

import { usePathname } from "next/navigation";
import { PrimaryCta } from "./primary-cta";

// Contact-only pages (e.g. clinics) must not show an early-access or signup CTA.
export function HeaderCta({ signupEnabled, hiddenOn }: { signupEnabled: boolean; hiddenOn: string[] }) {
  if (hiddenOn.includes(usePathname())) return null;
  return <PrimaryCta signupEnabled={signupEnabled} className="button button-primary nav-cta" />;
}
