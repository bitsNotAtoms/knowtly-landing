import { describe, expect, it } from "vitest";
import { formatPrice, priceForLocations, pricingOffers } from "@/content/pricing";

describe("priceForLocations", () => {
  it.each([
    [1, 79, null],
    [2, 128, null],
    [10, 520, null],
    [11, 555, null],
  ])("calculates progressive monthly pricing for %i locations", (locations, monthlyEquivalent, yearly) => {
    expect(priceForLocations(locations, false)).toEqual({ monthlyEquivalent, yearly });
  });

  it.each([
    [1, 66, 792],
    [2, 115, 1380],
    [10, 507, 6084],
    [11, 542, 6504],
  ])("calculates annual invoices for %i locations", (locations, monthlyEquivalent, yearly) => {
    expect(priceForLocations(locations, true)).toEqual({ monthlyEquivalent, yearly });
  });

  it.each([1, 3, 10, 11, 20])("uses flat INR pricing for %i locations", (locations) => {
    expect(priceForLocations(locations, false, "INR")).toEqual({ monthlyEquivalent: locations * 2999, yearly: null });
    expect(priceForLocations(locations, true, "INR").yearly).toBe(locations * 29990);
  });

  it("formats Indian prices without decimals and with Indian grouping", () => {
    expect(formatPrice(2999, "INR")).toBe("₹2,999");
    expect(formatPrice(29990, "INR")).toBe("₹29,990");
    expect(formatPrice(299900, "INR")).toBe("₹2,99,900");
    expect(formatPrice(79, "USD")).toBe("$79");
  });

  it("publishes both regional offers without changing the USD price", () => {
    expect(pricingOffers).toEqual([
      { "@type": "Offer", price: 79, priceCurrency: "USD", description: "Per location, month to month" },
      { "@type": "Offer", price: 2999, priceCurrency: "INR", eligibleRegion: "IN", description: "Per location, month to month" },
    ]);
  });
});
