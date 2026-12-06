import { ImageResponse } from "next/og";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Reputation work, kept moving";
  const description = searchParams.get("description") ?? "Practical reputation work for local businesses.";
  return new ImageResponse(<div style={{ background: "#f3f5f8", color: "#12151b", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }}><div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700, letterSpacing: "-2px" }}><span style={{ width: 54, height: 54, display: "flex", alignItems: "center", justifyContent: "center", background: "#3157e8", color: "white", fontSize: 26, letterSpacing: 0 }}>K</span>Knowtly</div><div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: "1000px" }}><div style={{ display: "flex", fontSize: 78, lineHeight: .94, letterSpacing: "-5px", fontWeight: 700 }}>{title}</div><div style={{ display: "flex", color: "#5c6470", fontSize: 30, lineHeight: 1.35 }}>{description}</div></div><div style={{ display: "flex", width: "100%", height: 12, background: "#3157e8" }} /></div>, { width: 1200, height: 630 });
}
