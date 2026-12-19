import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { currencyCookieMaxAge, selectCurrency } from "@/lib/currency";
import { pricingFaqsForCurrency } from "@/content/faqs";
import { proxy } from "@/proxy";

describe("marketing currency selection", () => {
  it.each([
    [{}, "USD"],
    [{ country: "IN" }, "INR"],
    [{ country: "US" }, "USD"],
    [{ country: "IN", preference: "USD" }, "USD"],
    [{ country: "US", preference: "INR" }, "INR"],
    [{ country: "IN", preference: "INR", override: "USD" }, "USD"],
    [{ country: "US", preference: "USD", override: "INR" }, "INR"],
    [{ country: "IN", preference: "invalid", override: "invalid" }, "INR"],
  ])("selects currency for %j", (input, expected) => {
    expect(selectCurrency(input)).toBe(expected);
  });

  it.each(["/", "/pricing"])("rewrites %s to a static INR page before rendering", (path) => {
    const response = proxy(new NextRequest(`https://www.knowtly.app${path}?currency=INR&utm_source=test`));
    const target = new URL(response.headers.get("x-middleware-rewrite")!);
    expect(target.pathname).toBe(path === "/" ? "/regional/inr" : "/regional/inr/pricing");
    expect(target.searchParams.get("utm_source")).toBe("test");
  });

  it("uses the country header even when attribution was already recorded", () => {
    const response = proxy(new NextRequest("https://www.knowtly.app/pricing", { headers: {
      "x-vercel-ip-country": "IN", cookie: "knowtly_attribution=existing",
    } }));
    expect(response.headers.get("x-middleware-rewrite")).toContain("/regional/inr/pricing");
  });

  it("lets a saved USD preference override Indian geolocation", () => {
    const response = proxy(new NextRequest("https://www.knowtly.app/pricing", { headers: {
      "x-vercel-ip-country": "IN", cookie: "knowtly_currency=USD",
    } }));
    expect(response.headers.get("x-middleware-rewrite")).toBeNull();
  });

  it("passes internal static routes through without changing attribution", () => {
    for (const path of ["/regional/inr", "/regional/inr/pricing"]) {
      const response = proxy(new NextRequest(`https://www.knowtly.app${path}`));
      expect(response.headers.get("x-middleware-rewrite")).toBeNull();
      expect(response.headers.get("location")).toBeNull();
      expect(response.headers.get("set-cookie")).toBeNull();
    }
  });

  it("keeps localhost USD and leaves unrelated routes alone", () => {
    for (const path of ["/", "/pricing", "/agents/audit?currency=INR"]) {
      expect(proxy(new NextRequest(`http://localhost:3100${path}`)).headers.get("x-middleware-rewrite")).toBeNull();
    }
    expect(currencyCookieMaxAge).toBe(31536000);
  });

  it("uses the regional annual and additional-location answers", () => {
    const inr = pricingFaqsForCurrency("INR");
    expect(inr[1].answer).toBe("Annual billing is ₹29,990 per location per year, 12 months for the price of 10, paid in advance.");
    expect(inr[2].answer).toBe("Every location costs ₹2,999 a month. There are no tiers.");
  });
});
