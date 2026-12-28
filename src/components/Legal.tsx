import { PageHero, T } from "./ui";

export default function Legal({ title, sections }: { title: string; sections: string[][] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro="[Effective date]. Draft template: have a qualified lawyer review it before launch." />
      <section className="section"><div className="wrap max-w-3xl space-y-10">
        {sections.map(([h, p]) => <div key={h}><h2 className="text-2xl font-bold">{h}</h2><p className="mt-3 leading-relaxed"><T>{p}</T></p></div>)}
      </div></section>
    </>
  );
}
