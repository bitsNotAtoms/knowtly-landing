import { NextResponse, type NextRequest } from "next/server";
import { attributionCookieName, utmKeys } from "./lib/attribution";
import { currencyCookieName, selectCurrency } from "./lib/currency";

export function proxy(request: NextRequest) {
  const legacyAgentRedirects: Record<string, string> = {
    "/agents/request": "/agents/reviews",
    "/agents/reply": "/agents/reviews",
    "/agents/recovery": "/agents/reviews",
    "/agents/rank": "/agents/local-seo",
    "/agents/visibility": "/agents/local-seo",
  };
  const destinationPath = legacyAgentRedirects[request.nextUrl.pathname];
  if (destinationPath) {
    const destination = request.nextUrl.clone();
    destination.pathname = destinationPath;
    return NextResponse.redirect(destination, 301);
  }
  // Static variants retain the public URL and canonical metadata. Their internal
  // paths must pass through unchanged when Next.js resolves the rewrite.
  if (request.nextUrl.pathname === "/regional/inr" || request.nextUrl.pathname === "/regional/inr/pricing") {
    return NextResponse.next();
  }
  const currency = selectCurrency({
    override: request.nextUrl.searchParams.get("currency"),
    preference: request.cookies.get(currencyCookieName)?.value,
    country: request.headers.get("x-vercel-ip-country"),
  });
  const localized = currency === "INR" && ["/", "/pricing"].includes(request.nextUrl.pathname);
  const destination = request.nextUrl.clone();
  destination.pathname = request.nextUrl.pathname === "/pricing" ? "/regional/inr/pricing" : "/regional/inr";
  const response = localized ? NextResponse.rewrite(destination) : NextResponse.next();
  if (request.cookies.has(attributionCookieName)) return response;
  const attribution: Record<string, string> = { landing_path: `${request.nextUrl.pathname}${request.nextUrl.search}`.slice(0, 500) };
  for (const key of utmKeys) {
    const value = request.nextUrl.searchParams.get(key);
    if (value) attribution[key] = value.slice(0, 250);
  }
  const referrer = request.headers.get("referer");
  if (referrer) attribution.referrer = referrer.slice(0, 500);
  response.cookies.set(attributionCookieName, encodeURIComponent(JSON.stringify(attribution)), {
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
    sameSite: "lax",
    secure: process.env.VERCEL_ENV === "production",
    domain: process.env.VERCEL_ENV === "production" ? ".knowtly.app" : undefined,
  });
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
