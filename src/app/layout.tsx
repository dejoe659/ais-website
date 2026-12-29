import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { siteUrl } from "@/config/site";
import { getSettings } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${s.name} | ${s.tagline}`, template: `%s | ${s.name}` },
    description: s.description,
    icons: s.favicon ? { icon: s.favicon, apple: s.favicon } : undefined,
    openGraph: { siteName: s.name, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#081a34" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
