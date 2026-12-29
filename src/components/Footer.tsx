import Link from "next/link";
import { getSettings } from "@/lib/content";
import { Email, Phone, Social, WhatsApp } from "./Contacts";
import { Logo, T } from "./ui";

const columns = [
  { title: "Company", links: [["About Us", "/#about"], ["Our Mission", "/#mission"], ["Our Vision", "/#vision"], ["Careers", "/careers"], ["Sustainability", "/#sustainability"]] },
  { title: "Products", links: [["Solar Inverters", "/products/category/solar-inverters"], ["Hybrid Inverters", "/products/category/hybrid-inverters"], ["Off-Grid Inverters", "/products/category/off-grid-inverters"], ["Battery Storage", "/products/category/battery-energy-storage-systems"], ["Energy Solutions", "/products/category/energy-management-solutions"]] },
  { title: "Investor Relations", links: [["Investor Overview", "/investors#overview"], ["Investment Case", "/investors#why-invest"], ["Request Investor Deck", "/investors#request-deck"], ["Investor Resources", "/investors#resources"]] },
];

export default async function Footer() {
  const s = await getSettings();
  return (
    <footer className="bg-navy text-sm text-slate-300">
      <div className="wrap pt-16 pb-28">
        <Logo name={s.name} src={s.logo} light />
        <p className="mt-3 max-w-sm">{s.tagline}</p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="mb-4 font-display text-base font-bold text-white">{c.title}</p>
              <ul className="space-y-1">{c.links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="mb-4 font-display text-base font-bold text-white">Contact</p>
            <ul className="space-y-1.5 break-words">
              <li className="font-semibold text-white">{s.name}</li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><T>{s.address}</T></li>
              <li>Phone: <Phone /></li>
              <li>WhatsApp: <WhatsApp /></li>
              <li>Email: <Email /></li>
              {s.social.some((x) => x.url) && <li><Social /></li>}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} <T>{s.name}</T>. All rights reserved.</p>
          <p className="flex gap-6"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms and Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
