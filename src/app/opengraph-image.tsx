import { ImageResponse } from "next/og";
import { getContent, getSettings } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Powering a smarter, more sustainable future";

export default async function Image() {
  const [{ name }, { headline }] = await Promise.all([getSettings(), getContent("home")]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#081a34", color: "white" }}>
      <div style={{ fontSize: 30, color: "#6ee7b7" }}>{name}</div>
      <div style={{ fontSize: 68, marginTop: 24, lineHeight: 1.15 }}>{headline}</div>
    </div>, size);
}
