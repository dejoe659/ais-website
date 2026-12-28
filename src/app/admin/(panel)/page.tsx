import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getCategories, getProducts } from "@/lib/products";

export default async function Admin({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const [{ saved, deleted }, products, categories] = await Promise.all([searchParams, getProducts(), getCategories()]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold">Products ({products.length})</h1>
        <Link href="/admin/products/new" className="btn btn-primary">Add product</Link>
      </div>
      {(saved || deleted) && <p role="status" className="mt-5 rounded-lg bg-emerald-50 p-4 text-emerald-900">{saved ? "Product saved." : "Product deleted."}</p>}
      <ul className="mt-6 divide-y divide-slate-100 rounded-2xl bg-white">
        {products.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div><p className="font-bold text-navy">{p.name}</p><p className="text-sm text-slate-500">{categories.find((c) => c.slug === p.category)?.name}</p></div>
            <Link href={`/admin/products/${p.slug}`} className="btn btn-outline">Edit<span className="sr-only"> {p.name}</span></Link>
          </li>
        ))}
        {!products.length && <li className="p-5">No products yet.</li>}
      </ul>
    </>
  );
}
