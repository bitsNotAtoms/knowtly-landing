"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { formatPrice, indiaPricing, pricing } from "@/content/pricing";
import { CurrencyProvider, useCurrency } from "./currency-provider";
import { CurrencySwitch } from "./currency-switch";
import type { Currency } from "@/lib/currency";

function Teaser() {
  const { currency } = useCurrency();
  return <section className={`section shell pricing-teaser${currency === "INR" ? " pricing-teaser-inr" : ""}`}>
    <div className="price-mark"><span>from</span><strong>{formatPrice(currency === "INR" ? indiaPricing.monthlyPerLocation : pricing.paid.monthlyFirstLocation, currency)}</strong><small>per location<br />per month</small></div>
    <div><p className="eyebrow">Simple pricing</p><h2>One paid plan. Every launch feature.</h2><p>{pricing.foundingPrice}</p><CurrencySwitch /><Link className="text-action" href="/pricing">See the full pricing model <ArrowUpRightIcon aria-hidden="true" size={18} /></Link></div>
  </section>;
}

export function HomePricing({ currency }: { currency: Currency }) {
  return <CurrencyProvider initialCurrency={currency}><Teaser /></CurrencyProvider>;
}
