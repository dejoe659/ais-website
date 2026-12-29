import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Download, FileText } from "lucide-react";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import { T } from "@/components/ui";
import { siteUrl } from "@/config/site";
import { getCategories, getProduct, getProducts, getRelated } from "@/lib/products";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getProducts()).map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props) {
  const p = await getProduct((await params).slug);
  return p ? meta(p.name, p.summary, `/products/${p.slug}`) : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const category = (await getCategories()).find((c) => c.slug === product.category) ?? { slug: "", name: "Products" };
  const related = await getRelated(product);
  const quote = `/quote?product=${product.slug}`;
  const jsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Products", "/products"], [category.name, `/products/category/${category.slug}`], [product.name, `/products/${product.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(path, siteUrl).href })) };

  return (
    <>
      <div className="wrap pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
            <li><Link href="/products" className="hover:underline">Products</Link></li><ChevronRight className="size-4" aria-hidden />
            <li><Link href={`/products/category/${category.slug}`} className="hover:underline">{category.name}</Link></li><ChevronRight className="size-4" aria-hidden />
            <li aria-current="page"><T>{product.name}</T></li>
          </ol>
        </nav>
      </div>

      <section className="wrap grid items-start gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <Gallery images={product.images} name={product.name} />
        <div className="rise">
          <p className="eyebrow">{category.name}</p>
          <h1 className="text-4xl font-extrabold sm:text-5xl"><T>{product.name}</T></h1>
          <h2 className="mt-8 text-lg font-bold">Product overview</h2>
          {product.overview.map((p) => <p key={p} className="mt-3 text-lg leading-relaxed"><T>{p}</T></p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quote} className="btn btn-primary">Request a Quote</Link>
            <a href="#specifications" className="btn btn-outline">Technical specifications</a>
          </div>
        </div>
      </section>

      <section id="specifications" className="section bg-mist">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">Technical specifications</h2>
            <table className="mt-8 w-full overflow-hidden rounded-xl bg-white text-sm">
              <tbody>{product.specifications.map((s) => (
                <tr key={s.label} className="border-b border-slate-100 last:border-0"><th scope="row" className="p-4 text-left font-medium text-slate-600">{s.label}</th><td className="p-4 text-right font-semibold text-navy"><T>{s.value}</T></td></tr>
              ))}</tbody>
            </table>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold">Features and benefits</h2>
            <ul className="mt-8 space-y-6">{product.features.map((f) => (
              <li key={f.title} className="flex gap-4"><Check className="mt-0.5 size-6 shrink-0 text-leaf" aria-hidden /><div><h3 className="font-bold">{f.title}</h3><p className="mt-1">{f.text}</p></div></li>
            ))}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">Applications</h2>
            <ul className="mt-8 flex flex-wrap gap-3">{product.applications.map((a) => <li key={a} className="rounded-full bg-mist px-5 py-2.5 font-semibold text-navy">{a}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold">Downloads and brochures</h2>
            <ul className="mt-8 divide-y divide-slate-200 border-y border-slate-200">{product.downloads.map((d) => (
              <li key={d.name} className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-3 font-semibold text-navy"><FileText className="size-5 text-electric" aria-hidden />{d.name}</span>
                {d.url ? <a href={d.url} download className="flex items-center gap-1.5 font-semibold text-electric"><Download className="size-4" aria-hidden />Download</a> : <span className="text-sm text-slate-500">Not yet available</span>}
              </li>
            ))}</ul>
          </div>
        </div>
      </section>

      <section className="section border-t border-slate-200">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold">Related products</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      <section className="bg-navy py-16 text-center">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold !text-white">Interested in this product?</h2>
          <p className="mt-3 text-slate-300">Tell us about your site and power needs.</p>
          <Link href={quote} className="btn btn-primary mt-7">Request a Quote</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
