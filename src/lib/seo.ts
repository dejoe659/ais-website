import type { Metadata } from "next";
import { getSettings } from "./content";

export async function meta(title: string, description: string, path: string): Promise<Metadata> {
  const { name } = await getSettings();
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | ${name}`, description, url: path, siteName: name, type: "website", images: ["/opengraph-image"] },
  };
}
