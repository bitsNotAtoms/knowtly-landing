"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm } from "./lead-form";
import type { Niche } from "@/content/types";

const allowed = ["auto-repair", "body-shop", "home-services", "legal", "healthcare", "other"] as const;

export function NicheLeadForm() {
  const niche = useSearchParams().get("niche");
  const defaultNiche: Niche = allowed.includes(niche as (typeof allowed)[number]) ? niche as Niche : "auto-repair";
  return <LeadForm type="waitlist" defaultNiche={defaultNiche} />;
}
