import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Powering a smarter, more sustainable future";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#081a34", color: "white" }}>
      <div style={{ fontSize: 30, color: "#6ee7b7" }}>{site.name}</div>
      <div style={{ fontSize: 68, marginTop: 24, lineHeight: 1.15 }}>Powering a Smarter, More Sustainable Future.</div>
    </div>, size);
}
