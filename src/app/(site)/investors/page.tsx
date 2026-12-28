import Link from "next/link";
import { Cpu, FileText, Handshake, Layers, Leaf, Sprout, TrendingUp } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { Heading, PageHero, T } from "@/components/ui";
import { investorResources } from "@/config/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Investor Relations", "Business model, growth strategy, investment case, investor resources and investor deck requests.", "/investors");

const overview = [
  ["Business model", "We aim to earn revenue by supplying inverter, storage and solar solutions and related services.", "[Describe actual revenue streams, sales channels and customer segments.]"],
  ["Market opportunities", "Demand for dependable and cleaner power creates room for solar, storage and energy management.", "[Name target markets and cite verified, dated market data.]"],
  ["Growth strategy", "Broaden the product range, deepen partner channels and strengthen after-sales support.", "[Add approved priorities, milestones and timelines.]"],
  ["Long-term vision", "To be a trusted name in clean, reliable energy technology.", "[Add leadership's long-term objectives.]"],
];
const reasons = [
  [TrendingUp, "Growing renewable energy market", "Interest in solar and storage is rising as users look for cleaner, more dependable power."],
  [Cpu, "Innovative energy technology", "A focus on efficient power conversion, storage and intelligent control."],
  [Layers, "Scalable business model", "A modular range that can serve homes, businesses and larger projects."],
  [Leaf, "Sustainability and environmental impact", "Products that support the shift away from fuel-burning generation."],
  [Sprout, "Long-term growth opportunities", "Room to expand into new markets, segments and services."],
  [Handshake, "Strategic partnerships", "Openness to working with distributors, installers, technology and finance partners."],
] as const;

export default function Investors() {
  return (
    <>
      <PageHero eyebrow="Investor Relations" title="Building the infrastructure for cleaner, reliable power." intro="Information for prospective investors, shareholders and business partners.">
        <a href="#request-deck" className="btn btn-primary">Request Investor Deck</a>
        <a href="#resources" className="btn btn-light">Investor Resources</a>
      </PageHero>

      <section id="overview" className="section">
        <div className="wrap">
          <Heading eyebrow="Investor overview" title="How we intend to create value." />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {overview.map(([title, text, todo]) => (
              <div key={title} className="reveal border-t border-slate-200 pt-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed">{text}</p><p className="mt-2 text-sm leading-relaxed"><T>{todo}</T></p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-invest" className="section bg-mist">
        <div className="wrap">
          <Heading eyebrow="Investment case" title="Why Invest in Us?" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([Icon, title, text]) => (
              <li key={title} className="card reveal"><Icon className="size-8 text-electric" aria-hidden /><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed">{text}</p></li>
            ))}
          </ul>
          <p className="mt-8 rounded-xl border border-slate-200 bg-white p-6"><strong className="text-navy">Key financial and operating figures:</strong> <T>[Add only audited or approved figures, with their reporting period.]</T></p>
          <p className="mt-4 text-sm text-slate-600">This page is for general information. It is not an offer to sell or a solicitation to buy securities, and forward-looking statements are not guarantees of future results.</p>
        </div>
      </section>

      <section id="request-deck" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr]">
          <Heading eyebrow="Investor presentation" title="Request Investor Deck">Tell us about yourself and your interest. The team will review your request before sharing materials.</Heading>
          <div className="rounded-3xl border border-slate-200 p-6 sm:p-10"><LeadForm kind="investor" /></div>
        </div>
      </section>

      <section id="resources" className="section bg-mist">
        <div className="wrap">
          <Heading eyebrow="Investor resources" title="Documents and announcements" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {investorResources.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <FileText className="size-7 text-electric" aria-hidden />
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm">{r.description}</p>
                {r.documents.length ? (
                  <ul className="mt-4 space-y-2 text-sm font-semibold text-electric">{r.documents.map((d) => <li key={d.url}><a href={d.url}>{d.name}</a></li>)}</ul>
                ) : <p className="mt-4 text-sm"><T>[No documents published yet]</T></p>}
              </div>
            ))}
            <div className="rounded-2xl bg-navy p-7 text-slate-300">
              <h3 className="text-lg font-bold !text-white">Investor enquiries</h3>
              <p className="mt-2 text-sm">Questions about the company or its documents?</p>
              <Link href="/contact?type=Investor+enquiry#form" className="btn btn-primary mt-5">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
