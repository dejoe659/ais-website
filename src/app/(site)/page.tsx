import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Gauge, Handshake, Leaf, Lightbulb, PlugZap, ShieldCheck, Sun, Wrench } from "lucide-react";
import { Heading, T } from "@/components/ui";
import ProductCard from "@/components/ProductCard";
import { site } from "@/config/site";
import { getProducts } from "@/lib/products";
import { meta } from "@/lib/seo";

export const metadata = { ...meta("Company", site.description, "/"), title: { absolute: `${site.name} | ${site.tagline}` } };

const values = [
  [ShieldCheck, "Reliability", "Power solutions people can depend on."],
  [Lightbulb, "Innovation", "Better ways to generate, store and manage energy."],
  [Leaf, "Sustainability", "Decisions made with the long term in mind."],
  [Handshake, "Integrity", "Clear information and commitments we keep."],
] as const;
const reasons = [
  [PlugZap, "Complete solutions", "Inverters, storage, solar and energy management from one partner."],
  [Gauge, "Designed around your load", "Systems sized to how you actually use power."],
  [Wrench, "Support beyond the sale", "Guidance on installation, operation and maintenance."],
] as const;
const impact = [
  [Sun, "Renewable energy adoption", "Making solar practical for more homes, businesses and communities."],
  [BatteryCharging, "Reliable electricity", "Storage and backup that keep essential loads running."],
  [Gauge, "Energy efficiency", "Visibility and control that reduce wasted energy."],
  [Leaf, "Environmental sustainability", "Helping customers rely less on fuel-burning generation."],
  [Lightbulb, "Technological innovation", "Smarter power electronics and energy management."],
] as const;

export default async function Home() {
  const featured = (await getProducts()).slice(1, 4);
  return (
    <>
      <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-navy lg:min-h-[720px]">
        <Image src="/images/hero.svg" alt="Illustration of solar panels, wind turbines, an inverter and battery storage" fill preload sizes="100vw" className="-z-20 object-cover object-right" />
        <div className="absolute inset-0 -z-10 bg-navy/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/85 lg:to-navy/20" />
        <div className="wrap rise py-20">
          <p className="eyebrow !text-emerald-300"><T>{site.name}</T></p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] !text-white sm:text-6xl lg:text-7xl">Powering a Smarter, More Sustainable Future.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">We deliver innovative inverter and energy storage solutions designed to make reliable, efficient, and sustainable power accessible to businesses and communities.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="btn btn-primary">Explore Our Products <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="#about" className="btn btn-light">Learn About Our Company</Link>
          </div>
        </div>
      </section>

      <section aria-label="Company statistics" className="border-b border-slate-200">
        <dl className="wrap grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-navy sm:text-4xl"><T>{s.value}</T> <span className="text-lg text-electric">{s.unit}</span></dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Heading eyebrow="Who we are" title="An energy technology company built around dependable power.">
              <T>{`${site.name} works on inverter, energy storage and solar power solutions for homes, businesses and communities.`}</T>
            </Heading>
            <p className="mt-4 text-slate-600"><T>[Add your company history: when and where you were founded, what you make or supply, and who you serve.]</T></p>
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/solar-installation.svg" alt="Illustration of a building fitted with solar panels" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="wrap mt-16 grid gap-6 md:grid-cols-2">
          <div id="mission" className="reveal rounded-2xl bg-mist p-8">
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="mt-3 leading-relaxed">To make reliable, efficient and sustainable power accessible to businesses and communities.</p>
          </div>
          <div id="vision" className="reveal rounded-2xl bg-mist p-8">
            <h3 className="text-2xl font-bold">Our Vision</h3>
            <p className="mt-3 leading-relaxed">A future where clean, dependable energy is within everyone&apos;s reach.</p>
          </div>
        </div>
      </section>

      <section id="values" className="section bg-mist">
        <div className="wrap">
          <Heading eyebrow="What guides us" title="Our Core Values" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, title, text]) => (
              <li key={title} className="card reveal"><Icon className="size-8 text-electric" aria-hidden /><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed">{text}</p></li>
            ))}
          </ul>
          <h2 className="h2 mt-20">Why Choose Us</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {reasons.map(([Icon, title, text]) => (
              <li key={title} className="reveal border-t-2 border-leaf pt-6"><Icon className="size-7 text-leaf" aria-hidden /><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed">{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sustainability" className="section bg-navy">
        <div className="wrap">
          <Heading light eyebrow="Our impact" title="Progress you can power.">Where our work is aimed: cleaner generation, dependable supply and smarter use of energy.</Heading>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {impact.map(([Icon, title, text]) => (
              <li key={title} className="bg-navy p-7 transition-colors hover:bg-[#0d2a50] sm:last:col-span-2 lg:last:col-span-1"><Icon className="size-7 text-emerald-300" aria-hidden /><h3 className="mt-5 text-lg font-bold !text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Products" title="Technology for every power need." />
            <Link href="/products" className="btn btn-outline">View all products <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>
    </>
  );
}
