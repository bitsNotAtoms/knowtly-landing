import { describe, expect, it } from "vitest";
import { priceForLocations } from "@/content/pricing";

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
});
