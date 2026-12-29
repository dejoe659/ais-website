import Link from "next/link";
import { PageHero, T } from "@/components/ui";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Careers", "Careers in inverter, energy storage and renewable power.", "/careers");

export default async function Careers() {
  const c = await getContent("careers");
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section className="section"><div className="wrap max-w-3xl">
        <h2 className="text-3xl font-extrabold">Open roles</h2>
        {c.roles.length ? (
          <ul className="mt-6 space-y-4">{(c.roles as { title: string; location: string; description: string }[]).map((r, i) => (
            <li key={i} className="rounded-2xl border border-slate-200 p-6"><h3 className="text-xl font-bold">{r.title}</h3><p className="text-sm text-slate-500">{r.location}</p><p className="mt-3 whitespace-pre-line">{r.description}</p></li>
          ))}</ul>
        ) : <p className="mt-4"><T>{c.noRoles}</T></p>}
        <Link href="/contact" className="btn btn-primary mt-8">Contact us</Link>
      </div></section>
    </>
  );
}
