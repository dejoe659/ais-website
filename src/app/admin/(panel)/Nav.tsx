"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Building2, FileText, House, LayoutGrid, Mail, Package, Scale, Tags, TrendingUp } from "lucide-react";
import { sectionNames } from "./content/labels";

const icons: Record<string, typeof Package> = { settings: Building2, home: House, products: FileText, categories: Tags, investors: TrendingUp, contact: Mail, careers: Briefcase, legal: Scale };

export default function Nav() {
  const path = usePathname();
  const item = (href: string, label: string, Icon: typeof Package, active: boolean) => (
    <li key={href} className="shrink-0">
      <Link href={href} aria-current={active ? "page" : undefined} className={`flex min-h-11 items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${active ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>
        <Icon className="size-4 shrink-0" aria-hidden />{label}
      </Link>
    </li>
  );
  const list = "flex gap-1 overflow-x-auto p-1 lg:flex-col lg:overflow-visible";
  const heading = "hidden px-4 pt-5 pb-1 text-xs font-bold uppercase tracking-widest text-slate-400 lg:block";
  return (
    <nav aria-label="Admin" className="min-w-0 px-2 lg:flex-1 lg:overflow-y-auto">
      <p className={heading}>Manage</p>
      <ul className={list}>
        {item("/admin", "Products", Package, path === "/admin" || path.startsWith("/admin/products"))}
        {item("/admin/content", "Website content", LayoutGrid, path === "/admin/content")}
      </ul>
      <p className={heading}>Pages and settings</p>
      <ul className={list}>
        {Object.entries(sectionNames).map(([key, [name]]) => item(`/admin/content/${key}`, name, icons[key] ?? FileText, path === `/admin/content/${key}`))}
      </ul>
    </nav>
  );
}
