import LeadForm from "@/components/LeadForm";
import { PageHero } from "@/components/ui";
import { getProducts } from "@/lib/products";
import { meta } from "@/lib/seo";

export const metadata = meta("Request a Quote", "Request a quote for inverters, batteries, solar power systems and energy management solutions.", "/quote");

export default async function Quote({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams;
  const products = await getProducts();
  const selected = products.find((p) => p.slug === product)?.name ?? "";
  return (
    <>
      <PageHero eyebrow="Quotes" title="Request a Quote" intro="Tell us the product you are interested in, your location and what you need to power." />
      <section className="section"><div className="wrap max-w-3xl">
        <LeadForm key={selected} kind="quote" productOptions={[...products.map((p) => p.name), "Not sure yet"]} defaults={{ product: selected }} />
      </div></section>
    </>
  );
}
