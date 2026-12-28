import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";

/** Renders text, highlighting [placeholders]. */
export function T({ children }: { children: string }) {
  return <>{children.split(/(\[[^\]]*\])/).map((part, i) => part.startsWith("[") ? <mark key={i} className="ph">{part}</mark> : part)}</>;
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-display text-lg font-extrabold ${light ? "text-white" : "text-navy"}`}>
      {site.logo
        // Height is fixed and width follows the file, so the logo is never stretched.
        ? <img src={site.logo} alt={site.name} className={`h-10 w-auto ${light ? "rounded bg-white p-1" : ""}`} />
        : <span className="text-2xl tracking-wide">{site.name}</span>}
    </Link>
  );
}

export function Heading({ eyebrow, title, children, light }: { eyebrow: string; title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${light ? "!text-emerald-300" : ""}`}>{eyebrow}</p>
      <h2 className={`h2 ${light ? "!text-white" : ""}`}>{title}</h2>
      {children && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>{children}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="bg-navy text-white">
      <div className="wrap rise py-16 sm:py-24">
        <p className="eyebrow !text-emerald-300">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-extrabold !text-white sm:text-6xl"><T>{title}</T></h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300"><T>{intro}</T></p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
