import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { getCategories, getProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return ["/", "/products", "/investors", "/contact", "/quote", "/careers", "/privacy", "/terms",
    ...categories.map((c) => `/products/category/${c.slug}`), ...products.map((p) => `/products/${p.slug}`)]
    .map((path) => ({ url: new URL(path, siteUrl).href }));
}
