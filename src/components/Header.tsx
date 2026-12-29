"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./ui";

const links = [
  { href: "/", label: "Company" },
  { href: "/products", label: "Products" },
  { href: "/investors", label: "Investor Relations" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ name, logo }: { name: string; logo: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Logo name={name} src={logo} />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href) ? "page" : undefined}
                  className={`border-b-2 py-2 text-sm font-semibold transition-colors ${current(l.href) ? "border-electric text-navy" : "border-transparent text-slate-600 hover:text-navy"}`}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact" className="btn btn-primary hidden lg:inline-flex">Contact Us</Link>
        <button type="button" className="grid size-11 place-items-center rounded-lg text-navy lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}<span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="wrap py-3">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} aria-current={current(l.href) ? "page" : undefined} className="block border-b border-slate-100 py-3.5 font-semibold text-navy aria-[current=page]:text-electric">{l.label}</Link></li>
            ))}
            <li className="py-3"><Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">Contact Us</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
