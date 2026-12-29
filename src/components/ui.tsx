import Link from "next/link";
import type { ReactNode } from "react";

/** Renders text, highlighting [placeholders]. */
export function T({ children }: { children: string }) {
  return <>{children.split(/(\[[^\]]*\])/).map((part, i) => part.startsWith("[") ? <mark key={i} className="ph">{part}</mark> : part)}</>;
}

/** Longer headlines get smaller type so they still fit the screen. */
export const headline = (text: string) =>
  text.length > 90 ? "text-2xl leading-snug sm:text-3xl lg:text-4xl" : text.length > 45 ? "text-3xl leading-tight sm:text-4xl lg:text-5xl" : "text-4xl leading-tight sm:text-5xl lg:text-6xl";

export function Logo({ name, src, light = false }: { name: string; src: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center font-display text-lg font-extrabold ${light ? "text-white" : "text-navy"}`}>
      {src
        // Height is fixed and width follows the file, so the logo is never stretched.
        ? <img src={src} alt={name} className={light ? "h-16 w-auto rounded-lg bg-white p-2" : "h-11 w-auto"} />
        : <span className="text-2xl tracking-wide">{name}</span>}
    </Link>
  );
}

export function Heading({ eyebrow, title, children, light }: { eyebrow: string; title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${light ? "!text-emerald-300" : ""}`}>{eyebrow}</p>
      <h2 className={`h2 ${light ? "!text-white" : ""}`}>{title}</h2>
      {children && <p className={`mt-5 whitespace-pre-line text-base leading-relaxed sm:text-lg ${light ? "text-slate-300" : "text-slate-600"}`}>{children}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="bg-navy text-white">
      <div className="wrap rise py-16 sm:py-24">
        <p className="eyebrow !text-emerald-300">{eyebrow}</p>
        <h1 className={`max-w-4xl font-extrabold !text-white ${headline(title)}`}><T>{title}</T></h1>
        <p className="mt-6 max-w-3xl whitespace-pre-line text-base leading-relaxed text-slate-300 sm:text-lg"><T>{intro}</T></p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
