export type Currency = "USD" | "INR";

export const currencyCookieName = "knowtly_currency";
export const currencyCookieMaxAge = 60 * 60 * 24 * 365;

export function parseCurrency(value: string | null | undefined): Currency | undefined {
  return value === "INR" || value === "USD" ? value : undefined;
}

export function selectCurrency({ override, preference, country }: {
  override?: string | null;
  preference?: string | null;
  country?: string | null;
}): Currency {
  return parseCurrency(override) ?? parseCurrency(preference) ?? (country === "IN" ? "INR" : "USD");
}
