import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="bg-navy text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
          <nav aria-label="Admin" className="flex gap-6 font-display font-extrabold"><Link href="/admin" className="hover:underline">Products</Link><Link href="/admin/content" className="hover:underline">Website content</Link></nav>
          <div className="flex items-center gap-4 text-sm">
            <a href="/products" target="_blank" className="hover:underline">View website</a>
            <form action={logout}><button className="btn btn-light !min-h-10 !py-2">Sign out</button></form>
          </div>
        </div>
      </header>
      <main className="wrap py-10">{children}</main>
    </>
  );
}
