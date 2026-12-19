import { ImageResponse } from "next/og";
import { brandLogo } from "@/lib/brand-assets";
import { tokens } from "@/ui/tokens";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: tokens.color.canvas, borderRadius: 14 }}>
      <div style={{ display: "flex", position: "relative", overflow: "hidden", width: 48, height: 48 }}>
        <img src={await brandLogo} alt="" width={96} height={96} style={{ position: "absolute", left: -24, top: -24 }} />
      </div>
    </div>,
    size,
  );
}
