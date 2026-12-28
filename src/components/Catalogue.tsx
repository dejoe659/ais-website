import Link from "next/link";
import { getCategories, getProducts } from "@/lib/products";
import ProductCard from "./ProductCard";

export default async function Catalogue({ active }: { active?: string }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts(active)]);
  const chip = (on: boolean) => `inline-block rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${on ? "border-navy bg-navy text-white" : "border-slate-300 text-navy hover:border-navy"}`;
  return (
    <section className="section">
      <div className="wrap">
        <nav aria-label="Product categories">
          <ul className="flex flex-wrap gap-2">
            <li><Link href="/products" aria-current={!active ? "page" : undefined} className={chip(!active)}>All products</Link></li>
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/products/category/${c.slug}`} aria-current={active === c.slug ? "page" : undefined} className={chip(active === c.slug)}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        {products.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        ) : <p className="mt-10">No products are listed in this category yet. <Link className="underline" href="/contact">Ask us about it.</Link></p>}
      </div>
    </section>
  );
}
