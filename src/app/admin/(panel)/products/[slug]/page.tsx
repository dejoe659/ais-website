import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getCategories, getProduct } from "@/lib/products";
import ProductForm from "./ProductForm";

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const product = slug === "new" ? undefined : await getProduct(slug);
  if (slug !== "new" && !product) notFound();
  return <ProductForm key={slug} product={product} categories={await getCategories()} />;
}
