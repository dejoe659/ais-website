import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Gauge, Handshake, Leaf, Lightbulb, PlugZap, ShieldCheck, Sun, Wrench } from "lucide-react";
import InvestorBand from "@/components/InvestorBand";
import { Heading, T, headline } from "@/components/ui";
import ProductCard from "@/components/ProductCard";
import { getContent, getSettings } from "@/lib/content";
import { getProducts } from "@/lib/products";
import { meta } from "@/lib/seo";

export async function generateMetadata() {
  const s = await getSettings();
  return { ...(await meta("Company", s.description, "/")), title: { absolute: `${s.name} | ${s.tagline}` } };
}

const valueIcons = [ShieldCheck, Lightbulb, Leaf, Handshake];
const reasonIcons = [PlugZap, Gauge, Wrench];
const impactIcons = [Sun, BatteryCharging, Gauge, Leaf, Lightbulb];

export default async function Home() {
  const [c, settings, products] = await Promise.all([getContent("home"), getSettings(), getProducts()]);
  const featured = products.slice(0, 3);
  return (
    <>
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-navy lg:min-h-[600px]">
        {c.heroImage && <Image src={c.heroImage} alt="" fill preload unoptimized={c.heroImage.startsWith("https")} sizes="100vw" className="-z-20 object-cover object-right" />}
        <div className="absolute inset-0 -z-10 bg-navy/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/85 lg:to-navy/20" />
        <div className="wrap rise py-20">
          <p className="eyebrow !text-emerald-300"><T>{settings.name}</T></p>
          <h1 className={`max-w-3xl font-extrabold !text-white ${headline(c.headline)}`}><T>{c.headline}</T></h1>
          <p className="mt-5 max-w-2xl whitespace-pre-line text-base leading-relaxed text-slate-200 sm:text-lg"><T>{c.heroText}</T></p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="btn btn-primary">{c.primaryButton} <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="#about" className="btn btn-light">{c.secondaryButton}</Link>
          </div>
        </div>
      </section>

      {c.stats.length > 0 && (
        <section aria-label="Company statistics" className="border-b border-slate-200">
          <dl className="wrap grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-navy sm:text-4xl"><T>{s.value}</T> <span className="text-lg text-electric">{s.unit}</span></dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section id="about" className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Heading eyebrow={c.about.eyebrow} title={c.about.title}>
              <T>{c.about.text}</T>
            </Heading>
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl">
            {c.about.image && <Image src={c.about.image} alt="" fill unoptimized={c.about.image.startsWith("https")} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
          </div>
        </div>
        {c.story.length > 0 && (
          <div className="wrap mt-14 grid gap-8 md:grid-cols-3">
            {c.story.map(({ title, text }, i) => (
              <div key={i} className="reveal border-t-2 border-electric pt-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 whitespace-pre-line text-[0.95rem] leading-relaxed"><T>{text}</T></p>
              </div>
            ))}
          </div>
        )}
        <div className="wrap mt-14 grid gap-6 md:grid-cols-2">
          <div id="mission" className="reveal rounded-2xl bg-mist p-8">
            <h3 className="text-2xl font-bold">{c.mission.title}</h3>
            <p className="mt-3 leading-relaxed"><T>{c.mission.text}</T></p>
          </div>
          <div id="vision" className="reveal rounded-2xl bg-mist p-8">
            <h3 className="text-2xl font-bold">{c.vision.title}</h3>
            <p className="mt-3 leading-relaxed"><T>{c.vision.text}</T></p>
          </div>
        </div>
      </section>

      {(c.values.length > 0 || c.reasons.length > 0) && (
      <section id="values" className="section bg-mist">
        <div className="wrap">
          {c.values.length > 0 && (
            <>
              <Heading eyebrow="What guides us" title={c.valuesTitle} />
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {c.values.map(({ title, text }, i) => { const Icon = valueIcons[i % valueIcons.length]; return (
                  <li key={title} className="card reveal"><Icon className="size-8 text-electric" aria-hidden /><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed">{text}</p></li>
                ); })}
              </ul>
            </>
          )}
          {c.reasons.length > 0 && (
            <>
              <h2 className={`h2 ${c.values.length ? "mt-20" : ""}`}>{c.reasonsTitle}</h2>
              <ul className="mt-10 grid gap-8 md:grid-cols-3">
                {c.reasons.map(({ title, text }, i) => { const Icon = reasonIcons[i % reasonIcons.length]; return (
                  <li key={title} className="reveal border-t-2 border-leaf pt-6"><Icon className="size-7 text-leaf" aria-hidden /><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed">{text}</p></li>
                ); })}
              </ul>
            </>
          )}
        </div>
      </section>
      )}

      <section id="sustainability" className="section bg-navy">
        <div className="wrap">
          <Heading light eyebrow="Our impact" title={c.impactTitle}>{c.impactIntro}</Heading>
          {c.impact.length > 0 && <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {c.impact.map(({ title, text }, i) => { const Icon = impactIcons[i % impactIcons.length]; return (
              <li key={title} className="bg-navy p-7 transition-colors hover:bg-[#0d2a50] sm:last:col-span-2 lg:last:col-span-1"><Icon className="size-7 text-emerald-300" aria-hidden /><h3 className="mt-5 text-lg font-bold !text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p></li>
            ); })}
          </ul>}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Products" title={c.productsTitle} />
            <Link href="/products" className="btn btn-outline">View all products <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      <InvestorBand content={c.investor} />
    </>
  );
}
