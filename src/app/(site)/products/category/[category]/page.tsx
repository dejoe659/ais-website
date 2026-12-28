import { notFound } from "next/navigation";
import Catalogue from "@/components/Catalogue";
import { PageHero } from "@/components/ui";
import { getCategories } from "@/lib/products";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export async function generateStaticParams() { return (await getCategories()).map((c) => ({ category: c.slug })); }
const find = async (p: Props["params"]) => { const { category } = await p; return (await getCategories()).find((c) => c.slug === category); };

export async function generateMetadata({ params }: Props) {
  const c = await find(params);
  return c ? meta(c.name, c.description, `/products/category/${c.slug}`) : {};
}

export default async function CategoryPage({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow="Products" title={c.name} intro={c.description} />
      <Catalogue active={c.slug} />
    </>
  );
}
