"use client";

import { useState } from "react";
import { formatPrice, priceForLocations } from "@/content/pricing";
import { useCurrency } from "./currency-provider";

export function PricingCalculator() {
  const { currency } = useCurrency();
  const [annual, setAnnual] = useState(false);
  const [locations, setLocations] = useState(1);
  const result = priceForLocations(locations, annual, currency);
  return <section className="calculator" aria-labelledby="calculator-title">
    <div>
      <p className="eyebrow">Price by location</p>
      <h2 id="calculator-title">A clear total before you talk to us.</h2>
    </div>
    <div className="calculator-controls">
      <div className="billing-toggle" role="group" aria-label="Billing period">
        <button className={!annual ? "is-active" : ""} aria-pressed={!annual} type="button" onClick={() => setAnnual(false)}>Monthly</button>
        <button className={annual ? "is-active" : ""} aria-pressed={annual} type="button" onClick={() => setAnnual(true)}>Annual</button>
      </div>
      <label htmlFor="locations">Locations <input id="locations" min="1" max="10000" type="number" value={locations} onChange={(event) => setLocations(Math.max(1, Number(event.target.value) || 1))} /></label>
    </div>
    <p className="calculator-total" aria-live="polite"><strong>{formatPrice(annual ? result.yearly! : result.monthlyEquivalent, currency)}</strong>{annual ? " billed yearly" : " per month"}</p>
    {annual && currency === "USD" ? <p>{formatPrice(result.monthlyEquivalent, currency)} monthly equivalent.</p> : null}
  </section>;
}
