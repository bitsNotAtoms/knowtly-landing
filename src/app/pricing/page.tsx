import { PricingPage } from "@/components/pricing-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Simple per-location pricing", "One practical plan for reviews and local SEO. Early-access customers lock in launch pricing.", "/pricing");

export default function Pricing() {
  return <PricingPage currency="USD" />;
}
