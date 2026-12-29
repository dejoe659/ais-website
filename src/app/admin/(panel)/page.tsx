import Link from "next/link";
import { CircleCheck, FileText, Mail, Package, Plus, Tags, TriangleAlert } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { formEmailReady } from "@/lib/deliver";
import { getCategories, getProducts } from "@/lib/products";
import PageTitle from "./PageTitle";
import ProductList from "./ProductList";

export default async function Admin({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const [{ saved, deleted }, products, categories, investors] = await Promise.all([searchParams, getProducts(), getCategories(), getContent("investors")]);
  const documents = investors.resources.reduce((n, r) => n + r.documents.length, 0);
  const email = formEmailReady();
  const stats = [
    { label: "Products", value: products.length, Icon: Package },
    { label: "Categories", value: categories.length, Icon: Tags },
    { label: "Investor documents", value: documents, Icon: FileText },
    { label: "Form delivery", value: email ? "Set up" : "Not set up", Icon: Mail },
  ];
  return (
    <>
      <PageTitle title={`Products (${products.length})`} about="Add, edit and remove the products shown on your website.">
        <Link href="/admin/products/new" className="btn btn-primary"><Plus className="size-4" aria-hidden />Add product</Link>
      </PageTitle>
      {(saved || deleted) && <p role="status" className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"><CircleCheck className="size-5 shrink-0" aria-hidden />{saved ? "Product saved." : "Product deleted."}</p>}
      {!email && <p className="mb-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><TriangleAlert className="size-5 shrink-0" aria-hidden />Website forms cannot deliver messages yet. See the README for the settings to add.</p>}
      <dl className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="panel p-4 sm:p-5">
            <Icon className="size-5 text-electric" aria-hidden />
            <dt className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 font-display text-2xl font-extrabold text-navy">{value}</dd>
          </div>
        ))}
      </dl>
      <ProductList rows={products.map((p) => ({ slug: p.slug, name: p.name, image: p.images[0], category: categories.find((c) => c.slug === p.category)?.name ?? "No category" }))} />
    </>
  );
}
