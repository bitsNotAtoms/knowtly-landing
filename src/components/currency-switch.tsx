"use client";

import { useCurrency } from "./currency-provider";

export function CurrencySwitch() {
  const { currency, setCurrency } = useCurrency();
  return <div className="billing-toggle currency-switch" role="group" aria-label="Currency">
    {(["INR", "USD"] as const).map((value) => <button key={value} type="button" className={currency === value ? "is-active" : ""} aria-pressed={currency === value} onClick={() => setCurrency(value)}>{value}</button>)}
  </div>;
}
