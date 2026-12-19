"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { currencyCookieMaxAge, currencyCookieName, parseCurrency, type Currency } from "@/lib/currency";

const CurrencyContext = createContext<{ currency: Currency; setCurrency: (value: Currency) => void } | null>(null);

const currencyChangeEvent = "knowtly:currency-change";

function subscribe(onChange: () => void) {
  window.addEventListener(currencyChangeEvent, onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener(currencyChangeEvent, onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

export function CurrencyProvider({ initialCurrency, children }: { initialCurrency: Currency; children: React.ReactNode }) {
  const currency = useSyncExternalStore(subscribe, () => {
    const preference = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${currencyCookieName}=`))?.split("=")[1];
    return parseCurrency(new URL(location.href).searchParams.get("currency")) ?? parseCurrency(preference) ?? initialCurrency;
  }, () => initialCurrency);

  function setCurrency(value: Currency) {
    document.cookie = `${currencyCookieName}=${value}; Path=/; Max-Age=${currencyCookieMaxAge}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    const url = new URL(location.href);
    url.searchParams.set("currency", value);
    window.history.replaceState(null, "", url);
    // All currency consumers update together, including prefetched pages, while
    // the server snapshot stays identical to the selected static HTML.
    window.dispatchEvent(new Event(currencyChangeEvent));
  }

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("Currency controls require CurrencyProvider");
  return context;
}
