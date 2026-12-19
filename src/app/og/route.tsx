/* eslint-disable @next/next/no-img-element -- ImageResponse needs native image elements. */
import { ImageResponse } from "next/og";
import { home } from "@/content/home";
import { sitePositioning } from "@/content/site";
import { brandFonts, brandLogo } from "@/lib/brand-assets";
import { tokens } from "@/ui/tokens";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? home.title;
  const description = searchParams.get("description") ?? sitePositioning.description;
  const [logo, fonts] = await Promise.all([brandLogo, brandFonts]);
  return new ImageResponse(
    <div style={{ background: tokens.color.canvas, color: tokens.color.ink, fontFamily: "Inter", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700, letterSpacing: "-1.3px" }}>
        <div style={{ width: 54, height: 54, display: "flex", position: "relative", overflow: "hidden" }}><img src={logo} alt="" width={108} height={108} style={{ position: "absolute", left: -27, top: -27 }} /></div>
        Knowtly
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: "1000px" }}>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.04, letterSpacing: "-3px", fontWeight: 700 }}>{title}</div>
        <div style={{ display: "flex", color: tokens.color.muted, fontSize: 30, lineHeight: 1.35 }}>{description}</div>
      </div>
      <div style={{ display: "flex", width: "100%", height: 12, background: tokens.color.accent }} />
    </div>,
    { width: 1200, height: 630, fonts },
  );
}
