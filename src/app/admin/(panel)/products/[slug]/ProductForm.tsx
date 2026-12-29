"use client";
import Link from "next/link";
import { startTransition, useActionState, type FormEvent } from "react";
import type { Category, Product } from "@/lib/products";
import { deleteProduct, saveProduct } from "../../../actions";
import PageTitle from "../../PageTitle";

export default function ProductForm({ product: p, categories }: { product?: Product; categories: Category[] }) {
  const [state, action, busy] = useActionState(saveProduct, {});

  // Submitted by hand so that what you typed stays on screen if saving fails.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  const area = (name: string, label: string, value: string, hint: string, rows = 5) => (
    <label className="block text-sm font-semibold text-navy">{label}
      <span className="block font-normal text-slate-500">{hint}</span>
      <textarea name={name} rows={rows} defaultValue={value} className="input mt-1.5" />
    </label>
  );

  const card = "panel space-y-5 p-5 sm:p-7";

  return (
    <div className="max-w-3xl">
      <Link href="/admin" className="mb-3 inline-block text-sm font-semibold text-electric hover:underline">← Products</Link>
      <PageTitle title={p ? "Edit product" : "Add product"} about={p ? p.name : "Fill in the details below, then save."} />
      <form onSubmit={submit} className="space-y-5">
        <input type="hidden" name="original" value={p?.slug ?? ""} />
        <div className={card}>
        <p className="panel-title">Basic details</p>
        <label className="block text-sm font-semibold text-navy">Name
          <input name="name" required defaultValue={p?.name} className="input mt-1.5" />
        </label>
        <label className="block text-sm font-semibold text-navy">Web address
          <span className="block font-normal text-slate-500">/products/… Leave empty to create it from the name. Changing it breaks old links.</span>
          <input name="slug" defaultValue={p?.slug} className="input mt-1.5" />
        </label>
        <label className="block text-sm font-semibold text-navy">Category
          <select name="category" required defaultValue={p?.category ?? ""} className="input mt-1.5">
            <option value="">Select…</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        {area("summary", "Short description", p?.summary ?? "", "Shown on the product card.", 2)}
        </div>
        <div className={card}>
        <p className="panel-title">Description and specifications</p>
        {area("overview", "Overview", p?.overview.join("\n") ?? "", "One paragraph per line.")}
        {area("specifications", "Technical specifications", p?.specifications.map((s) => `${s.label}: ${s.value}`).join("\n") ?? "", "One per line, as Name: value. The first three appear on the card.", 7)}
        {area("features", "Features and benefits", p?.features.map((f) => `${f.title}: ${f.text}`).join("\n") ?? "", "One per line, as Title: description.")}
        {area("applications", "Applications", p?.applications.join("\n") ?? "", "One per line.", 4)}
        </div>
        <div className={card}>
        <p className="panel-title">Photos</p>
        {area("images", "Current images", p?.images.join("\n") ?? "", "The first line is the main image. Delete a line to remove that image.", 3)}
        {p && <div className="flex flex-wrap gap-3">{p.images.map((src) => <img key={src} src={src} alt="" className="h-20 w-28 rounded-lg bg-mist object-cover" />)}</div>}
        <label className="block text-sm font-semibold text-navy">Upload photos
          <span className="block font-normal text-slate-500">JPG, PNG or WebP. Keep each save under 4 MB in total.</span>
          <input type="file" name="newImages" multiple accept="image/jpeg,image/png,image/webp" className="input mt-1.5" />
        </label>
        </div>
        <div className={card}>
        <p className="panel-title">Documents</p>
        {["Product brochure", "Technical datasheet"].map((label, i) => {
          const url = p?.downloads.find((d) => d.name === label)?.url ?? "";
          return (
            <fieldset key={label}>
              <legend className="text-sm font-semibold text-navy">{label} (PDF)</legend>
              <input type="hidden" name={`url${i}`} value={url} />
              <input type="file" name={`file${i}`} accept="application/pdf" aria-label={`Upload ${label}`} className="input mt-1.5" />
              {url && <p className="mt-2 flex gap-4 text-sm"><a href={url} target="_blank" className="underline">Current file</a><label><input type="checkbox" name={`remove${i}`} /> Remove</label></p>}
            </fieldset>
          );
        })}
        </div>
        {state.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-900">{state.error}</p>}
        <div className="panel sticky bottom-3 z-10 p-4 shadow-lg"><button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save product"}</button></div>
      </form>
      {p && (
        <form action={deleteProduct} className="mt-6" onSubmit={(e) => { if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) e.preventDefault(); }}>
          <input type="hidden" name="slug" value={p.slug} />
          <button className="btn btn-sm border border-red-300 bg-white text-red-700 hover:bg-red-50">Delete product</button>
        </form>
      )}
    </div>
  );
}
