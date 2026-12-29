import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/content";

/** Lets phones and desktops install the website like an app. */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const s = await getSettings();
  const custom = s.favicon && s.favicon !== "/images/ais-icon.png";
  return {
    name: s.name, short_name: s.name, description: s.description,
    start_url: "/", scope: "/", display: "standalone",
    background_color: "#ffffff", theme_color: "#081a34",
    icons: custom ? [{ src: s.favicon, sizes: "any" }] : [
      { src: "/images/app-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/app-512.png", sizes: "512x512", type: "image/png" },
      { src: "/images/app-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
