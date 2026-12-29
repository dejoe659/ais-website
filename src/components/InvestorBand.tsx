import Link from "next/link";
import { ArrowRight, Handshake, TrendingUp, Users } from "lucide-react";
import type { Content } from "@/lib/content";
import { T } from "./ui";

const icons = [TrendingUp, Handshake, Users];

export default function InvestorBand({ content: c }: { content: Content["home"]["investor"] }) {
  return (
    <section id="investor-relations" aria-labelledby="investor-heading" className="pb-20 sm:pb-28">
      <div className="wrap">
        <div className="reveal relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-12 text-slate-300 sm:px-12 sm:py-16">
          {/* Decorative rings and grid; hidden from screen readers. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
            <div className="drift absolute -right-24 -top-32 size-96 rounded-full bg-electric/30 blur-3xl" />
            <div className="drift absolute -bottom-40 left-1/4 size-80 rounded-full bg-leaf/25 blur-3xl [animation-delay:-7s]" />
          </div>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow !text-emerald-300"><T>{c.eyebrow}</T></p>
              <h2 id="investor-heading" className="h2 !text-white"><T>{c.title}</T></h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed"><T>{c.text}</T></p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/investors" className="btn btn-primary">{c.primaryButton} <ArrowRight className="size-4 shrink-0" aria-hidden /></Link>
                <Link href="/contact?type=Investor+enquiry#form" className="btn btn-light">{c.secondaryButton}</Link>
              </div>
            </div>
            <ul className="space-y-3">
              {c.points.map(({ title, text }, i) => { const Icon = icons[i % icons.length]; return (
                <li key={i} className="reveal flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-white/25 hover:bg-white/10">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10"><Icon className="size-5 text-emerald-300" aria-hidden /></span>
                  <div><h3 className="font-bold !text-white"><T>{title}</T></h3><p className="mt-1 text-sm leading-relaxed"><T>{text}</T></p></div>
                </li>
              ); })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
