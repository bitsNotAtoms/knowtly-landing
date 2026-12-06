export const attributionCookieName = "knowtly_attribution";
export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type UtmKey = (typeof utmKeys)[number];

export type Attribution = Partial<Record<UtmKey, string>> & {
  landing_path?: string;
  referrer?: string;
};

export function decodeAttribution(raw: string | undefined): Attribution {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Record<string, unknown>;
    const result: Attribution = {};
    for (const key of [...utmKeys, "landing_path", "referrer"] as const) {
      if (typeof parsed[key] === "string") result[key] = parsed[key].slice(0, 500);
    }
    return result;
  } catch {
    return {};
  }
}

export function getBrowserAttribution(): Attribution {
  if (typeof document === "undefined") return {};
  const value = document.cookie.split("; ").find((entry) => entry.startsWith(`${attributionCookieName}=`))?.split("=").slice(1).join("=");
  return decodeAttribution(value);
}
