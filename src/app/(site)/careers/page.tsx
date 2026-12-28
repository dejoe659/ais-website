import Link from "next/link";
import { PageHero, T } from "@/components/ui";
import { meta } from "@/lib/seo";

export const metadata = meta("Careers", "Careers in inverter, energy storage and renewable power.", "/careers");

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Help build a more sustainable energy future." intro="We are interested in people who care about reliable, clean power." />
      <section className="section"><div className="wrap max-w-3xl">
        <h2 className="text-3xl font-extrabold">Open roles</h2>
        <p className="mt-4"><T>[List current vacancies here, or state that there are none at present.]</T></p>
        <Link href="/contact" className="btn btn-primary mt-8">Contact us</Link>
      </div></section>
    </>
  );
}
