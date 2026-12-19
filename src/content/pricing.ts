import type { Pricing } from "./types";
import type { Currency } from "@/lib/currency";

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
    fairUse: `Fair use: each paid location includes ${paid.geoGridKeywordsPerLocation} geo-grid keywords per month. US text message (SMS) requests are coming soon. When available, each paid location will include ${paid.smsPerLocation} SMS per month; extra SMS credits will cost $${paid.smsCreditsPrice} per ${paid.smsCreditsAmount} credits. WhatsApp and email review requests are included under fair use.`,
  },
  foundingPrice: "Early-access customers lock in launch pricing. Your price stays the same as we add features.",
};

export const indiaPricing = {
  monthlyPerLocation: 2999,
  annualPerLocation: 29990,
  annualMonthlyDisplay: 2499,
  fairUse: "Each paid location includes 5 geo-grid keywords per month. WhatsApp and email review requests are included under fair use.",
} as const;

export const pricingOffers = [
  { "@type": "Offer", price: paid.monthlyFirstLocation, priceCurrency: "USD", description: "Per location, month to month" },
  { "@type": "Offer", price: indiaPricing.monthlyPerLocation, priceCurrency: "INR", eligibleRegion: "IN", description: "Per location, month to month" },
];

export function formatPrice(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(amount);
}

// Marketing calculator only. Product billing is maintained in the separate app.
export function priceForLocations(locations: number, annual: boolean, currency: Currency = "USD") {
  const safeLocations = Math.max(1, Math.floor(locations));
  if (currency === "INR") {
    const yearly = annual ? safeLocations * indiaPricing.annualPerLocation : null;
    return { monthlyEquivalent: yearly === null ? safeLocations * indiaPricing.monthlyPerLocation : yearly / 12, yearly };
  }
  const first = annual ? pricing.paid.annualFirstLocationMonthlyEquivalent : pricing.paid.monthlyFirstLocation;
  const midTier = Math.max(0, Math.min(safeLocations, 10) - 1) * pricing.paid.locationsTwoToTen;
  const highTier = Math.max(0, safeLocations - 10) * pricing.paid.locationsElevenPlus;
  const monthlyEquivalent = first + midTier + highTier;
  return annual ? { monthlyEquivalent, yearly: monthlyEquivalent * 12 } : { monthlyEquivalent, yearly: null };
}
