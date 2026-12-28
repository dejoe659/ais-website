import "server-only";
import { cache } from "react";
import { z } from "zod";
import { db, hasDatabase } from "./db";
import productData from "@content/products.json";
import categoryData from "@content/categories.json";

/**
 * The only place the site reads catalogue data. To move to a database or CMS,
 * replace the bodies of these functions; pages do not need to change.
 */
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const categorySchema = z.object({ slug, name: z.string(), description: z.string() });
export const productSchema = z.object({
  slug,
  name: z.string().trim().min(1, "Name is required."),
  category: slug,
  images: z.array(z.string().startsWith("/")).min(1),
  summary: z.string(),
  overview: z.array(z.string()),
  specifications: z.array(z.object({ label: z.string(), value: z.string() })),
  features: z.array(z.object({ title: z.string(), text: z.string() })),
  applications: z.array(z.string()),
  downloads: z.array(z.object({ name: z.string(), url: z.string() })),
});

export type Product = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;

// Parsed at build time, so a typo in the JSON fails the build instead of breaking the live site.
const categories = z.array(categorySchema).parse(categoryData);
const products = z.array(productSchema).superRefine((list, ctx) => {
  list.forEach((p, i) => {
    if (!categories.some((c) => c.slug === p.category))
      ctx.addIssue({ code: "custom", message: `Unknown category "${p.category}"`, path: [i, "category"] });
    if (list.findIndex((o) => o.slug === p.slug) !== i)
      ctx.addIssue({ code: "custom", message: `Duplicate slug "${p.slug}"`, path: [i, "slug"] });
  });
}).parse(productData);

/** Database when DATABASE_URL is set (managed at /admin), otherwise the JSON file. */
const allProducts = cache(async (): Promise<Product[]> => {
  if (!hasDatabase) return products;
  const pool = await db(products);
  const { rows } = await pool.query("SELECT data FROM products ORDER BY position, slug");
  return rows.flatMap((r) => {
    const parsed = productSchema.safeParse(r.data);
    return parsed.success ? [parsed.data] : [];
  });
});

export async function getCategories() { return categories; }
export async function getProducts(category?: string) {
  const all = await allProducts();
  return category ? all.filter((p) => p.category === category) : all;
}
export async function getProduct(s: string) { return (await allProducts()).find((p) => p.slug === s); }
export async function getRelated(product: Product, count = 3) {
  const others = (await allProducts()).filter((p) => p.slug !== product.slug);
  return [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, count);
}
