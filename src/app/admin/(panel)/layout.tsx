import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/content";
import { logout } from "../actions";
import Nav from "./Nav";

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = await getSettings();
  return (
    <div className="grid min-h-screen grid-cols-[minmax(0,1fr)] content-start lg:grid-cols-[17rem_minmax(0,1fr)] lg:content-stretch">
      <header className="flex min-w-0 flex-col bg-navy pb-2 text-white lg:sticky lg:top-0 lg:h-screen lg:pb-4">
        <div className="flex items-center justify-between gap-3 px-4 py-4">
          <Link href="/admin" className="flex items-center gap-3">
            {s.logo ? <img src={s.logo} alt={s.name} className="h-11 w-auto rounded-lg bg-white p-1.5" /> : <span className="font-display text-xl font-extrabold">{s.name}</span>}
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Admin</span>
          </Link>
          <form action={logout} className="lg:hidden"><button className="btn btn-light btn-sm"><LogOut className="size-4" aria-hidden />Sign out</button></form>
        </div>
        <Nav />
        <div className="hidden space-y-2 border-t border-white/10 px-4 pt-4 lg:block">
          <a href="/" target="_blank" className="btn btn-light btn-sm w-full">View website <ExternalLink className="size-4" aria-hidden /></a>
          <form action={logout}><button className="btn btn-light btn-sm w-full"><LogOut className="size-4" aria-hidden />Sign out</button></form>
        </div>
      </header>
      <main className="min-w-0 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-right lg:hidden"><a href="/" target="_blank" className="text-sm font-semibold text-electric underline">View website</a></p>
          {children}
        </div>
      </main>
    </div>
  );
}
