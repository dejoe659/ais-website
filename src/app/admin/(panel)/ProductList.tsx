"use client";
import Link from "next/link";
import { useState } from "react";
import { Pencil, Search } from "lucide-react";

export type Row = { slug: string; name: string; category: string; image: string };

export default function ProductList({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState("");
  const shown = rows.filter((r) => `${r.name} ${r.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="panel overflow-hidden">
      <label className="relative block border-b border-slate-200 p-4">
        <span className="sr-only">Search products</span>
        <Search className="pointer-events-none absolute left-8 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or category" className="input !pl-11" />
      </label>
      <ul className="divide-y divide-slate-100">
        {shown.map((p) => (
          <li key={p.slug} className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-mist">
            <img src={p.image} alt="" className="h-14 w-16 shrink-0 rounded-lg border border-slate-200 bg-mist object-cover sm:w-20" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-navy">{p.name}</p>
              <p className="mt-1 inline-block max-w-full truncate rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-slate-600">{p.category}</p>
            </div>
            <Link href={`/admin/products/${p.slug}`} className="btn btn-outline btn-sm"><Pencil className="size-4" aria-hidden /><span className="sr-only sm:not-sr-only">Edit</span><span className="sr-only"> {p.name}</span></Link>
          </li>
        ))}
        {!shown.length && <li className="p-8 text-center text-sm">{rows.length ? "No products match your search." : "No products yet."}</li>}
      </ul>
    </div>
  );
}
