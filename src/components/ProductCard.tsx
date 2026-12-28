import Image from "next/image";
import Link from "next/link";
import { getCategories, type Product } from "@/lib/products";
import { T } from "./ui";

export default async function ProductCard({ product }: { product: Product }) {
  const category = (await getCategories()).find((c) => c.slug === product.category);
  const href = `/products/${product.slug}`;
  return (
    <article className="card flex flex-col !p-0 overflow-hidden">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] bg-mist">
        <Image src={product.images[0]} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-leaf">{category?.name}</p>
        <h3 className="mt-2 text-xl font-bold"><Link href={href} className="hover:text-electric"><T>{product.name}</T></Link></h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>
        <dl className="mt-5 mb-6 divide-y divide-slate-100 border-y border-slate-100 text-sm">
          {product.specifications.slice(0, 3).map((s) => (
            <div key={s.label} className="flex justify-between gap-4 py-2">
              <dt className="text-slate-500">{s.label}</dt><dd className="text-right font-semibold text-navy"><T>{s.value}</T></dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap gap-2">
          <Link href={href} className="btn btn-outline flex-1 !px-4">View Details<span className="sr-only">: {product.name}</span></Link>
          <Link href={`/quote?product=${product.slug}`} className="btn btn-primary flex-1 !px-4">Request a Quote<span className="sr-only">: {product.name}</span></Link>
        </div>
      </div>
    </article>
  );
}
