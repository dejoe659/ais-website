import Link from "next/link";
import { site, socialLinks } from "@/config/site";
import { Email, Phone, Social, WhatsApp } from "./Contacts";
import { Logo, T } from "./ui";

const columns = [
  { title: "Company", links: [["About Us", "/#about"], ["Our Mission", "/#mission"], ["Our Vision", "/#vision"], ["Careers", "/careers"], ["Sustainability", "/#sustainability"]] },
  { title: "Products", links: [["Solar Inverters", "/products/category/solar-inverters"], ["Hybrid Inverters", "/products/category/hybrid-inverters"], ["Off-Grid Inverters", "/products/category/off-grid-inverters"], ["Battery Storage", "/products/category/battery-energy-storage-systems"], ["Energy Solutions", "/products/category/energy-management-solutions"]] },
  { title: "Investor Relations", links: [["Investor Overview", "/investors#overview"], ["Investment Case", "/investors#why-invest"], ["Request Investor Deck", "/investors#request-deck"], ["Investor Resources", "/investors#resources"]] },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-sm text-slate-300">
      <div className="wrap pt-16 pb-28">
        <Logo light />
        <p className="mt-3 max-w-sm">{site.tagline}</p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="mb-4 font-display text-base font-bold text-white">{c.title}</p>
              <ul className="space-y-3">{c.links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="mb-4 font-display text-base font-bold text-white">Contact</p>
            <ul className="space-y-3 break-words">
              <li className="font-semibold text-white">{site.name}</li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><T>{site.contact.address}</T></li>
              <li>Phone: <Phone /></li>
              <li>WhatsApp: <WhatsApp /></li>
              <li>Email: <Email /></li>
              {socialLinks.length > 0 && <li><Social /></li>}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} <T>{site.name}</T>. All rights reserved.</p>
          <p className="flex gap-6"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms and Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
