import { NextResponse, type NextRequest } from "next/server";
import { attributionCookieName, utmKeys } from "./lib/attribution";

export function proxy(request: NextRequest) {
  const legacyAgentRedirects: Record<string, string> = {
    "/agents/recovery": "/agents/reply",
    "/agents/rank": "/agents/audit",
    "/agents/visibility": "/agents/audit",
  };
  const destinationPath = legacyAgentRedirects[request.nextUrl.pathname];
  if (destinationPath) {
    const destination = request.nextUrl.clone();
    destination.pathname = destinationPath;
    return NextResponse.redirect(destination, 301);
  }
  const response = NextResponse.next();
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
