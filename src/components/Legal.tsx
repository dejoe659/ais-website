import { getContent, getSettings } from "@/lib/content";
import { PageHero, T } from "./ui";

export default async function Legal({ title, page }: { title: string; page: "privacy" | "terms" }) {
  const [legal, s] = await Promise.all([getContent("legal"), getSettings()]);
  const fill = (text: string) => text.replaceAll("{name}", s.name).replaceAll("{email}", s.email).replaceAll("{address}", s.address);
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={legal.effective} />
      <section className="section"><div className="wrap max-w-3xl space-y-10">
        {legal[page].map((x, i) => <div key={i}><h2 className="text-2xl font-bold">{x.heading}</h2><p className="mt-3 whitespace-pre-line leading-relaxed"><T>{fill(x.text)}</T></p></div>)}
      </div></section>
    </>
  );
}
