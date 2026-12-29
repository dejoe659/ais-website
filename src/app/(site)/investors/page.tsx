import Link from "next/link";
import { Cpu, FileText, Handshake, Layers, Leaf, Sprout, TrendingUp } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { Heading, PageHero, T } from "@/components/ui";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Investor Relations", "Business model, growth strategy, investment case, investor resources and investor deck requests.", "/investors");

const icons = [TrendingUp, Cpu, Layers, Leaf, Sprout, Handshake];

export default async function Investors() {
  const c = await getContent("investors");
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <a href="#request-deck" className="btn btn-primary">Request Investor Deck</a>
        <a href="#resources" className="btn btn-light">Investor Resources</a>
      </PageHero>

      <section id="overview" className="section">
        <div className="wrap">
          <Heading eyebrow="Investor overview" title={c.overviewTitle} />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {c.overview.map(({ title, text, note }) => (
              <div key={title} className="reveal border-t border-slate-200 pt-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed">{text}</p><p className="mt-2 text-sm leading-relaxed"><T>{note}</T></p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-invest" className="section bg-mist">
        <div className="wrap">
          <Heading eyebrow="Investment case" title={c.caseTitle} />
          <ul className={`mt-12 grid gap-6 ${c.reasons.length > 1 ? "sm:grid-cols-2 lg:grid-cols-3" : "max-w-3xl"}`}>
            {c.reasons.map(({ title, text }, i) => { const Icon = icons[i % icons.length]; return (
              <li key={title} className="card reveal"><Icon className="size-8 text-electric" aria-hidden /><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{text}</p></li>
            ); })}
          </ul>
          <p className="mt-8 rounded-xl border border-slate-200 bg-white p-6"><strong className="text-navy">Key financial and operating figures:</strong> <T>{c.figures}</T></p>
          <p className="mt-4 text-sm text-slate-600">{c.disclaimer}</p>
        </div>
      </section>

      <section id="request-deck" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr]">
          <Heading eyebrow="Investor presentation" title="Request Investor Deck">{c.deckText}</Heading>
          <div className="rounded-3xl border border-slate-200 p-6 sm:p-10"><LeadForm kind="investor" /></div>
        </div>
      </section>

      <section id="resources" className="section bg-mist">
        <div className="wrap">
          <Heading eyebrow="Investor resources" title="Documents and announcements" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.resources.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <FileText className="size-7 text-electric" aria-hidden />
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm">{r.description}</p>
                {r.documents.length ? (
                  <ul className="mt-4 space-y-2 text-sm font-semibold text-electric">{(r.documents as { name: string; url: string }[]).map((d) => <li key={d.url}><a href={d.url}>{d.name}</a></li>)}</ul>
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
