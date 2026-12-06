"use client";

import { useState } from "react";
import { priceForLocations } from "@/content/pricing";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function PricingCalculator() {
  const [annual, setAnnual] = useState(false);
  const [locations, setLocations] = useState(1);
  const result = priceForLocations(locations, annual);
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
    <p className="calculator-total"><strong>{currency.format(annual ? result.yearly! : result.monthlyEquivalent)}</strong>{annual ? " billed yearly" : " per month"}</p>
    {annual ? <p>{currency.format(result.monthlyEquivalent)} monthly equivalent.</p> : null}
  </section>;
}
