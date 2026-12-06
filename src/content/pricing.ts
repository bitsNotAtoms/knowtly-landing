import type { Pricing } from "./types";

const paid = {
  monthlyFirstLocation: 79,
  annualFirstLocationMonthlyEquivalent: 66,
  locationsTwoToTen: 49,
  locationsElevenPlus: 35,
  smsCreditsPrice: 10,
  smsCreditsAmount: 200,
  smsPerLocation: 300,
  geoGridKeywordsPerLocation: 5,
};

export const pricing: Pricing = {
  free: {
    name: "Free",
    price: "$0",
    detail: "One location",
    includes: ["Google review monitoring", "Maps listing audit"],
  },
  paid: {
    ...paid,
    fairUse: `Fair use: each paid location includes ${paid.smsPerLocation} SMS and ${paid.geoGridKeywordsPerLocation} geo-grid keywords per month. Extra SMS credits cost $${paid.smsCreditsPrice} per ${paid.smsCreditsAmount} credits.`,
  },
  foundingPrice: "Early-access customers lock in launch pricing. Your price stays the same as we add features.",
};

export function priceForLocations(locations: number, annual: boolean) {
  const safeLocations = Math.max(1, Math.floor(locations));
  const first = annual ? pricing.paid.annualFirstLocationMonthlyEquivalent : pricing.paid.monthlyFirstLocation;
  const midTier = Math.max(0, Math.min(safeLocations, 10) - 1) * pricing.paid.locationsTwoToTen;
  const highTier = Math.max(0, safeLocations - 10) * pricing.paid.locationsElevenPlus;
  const monthlyEquivalent = first + midTier + highTier;
  return annual ? { monthlyEquivalent, yearly: monthlyEquivalent * 12 } : { monthlyEquivalent, yearly: null };
}
