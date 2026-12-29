import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getContent, sections, type Section } from "@/lib/content";
import PageTitle from "../PageTitle";
import { sectionNames } from "./labels";

export default async function ContentIndex() {
  await requireAdmin();
  // Count the [placeholders] still waiting for real company details.
  const left = Object.fromEntries(await Promise.all(sections.map(async (key: Section) => [key, JSON.stringify(await getContent(key)).match(/\[[^\[\]{}"]*[a-z0-9][^\[\]{}"]*\]/gi)?.length ?? 0])));
  return (
    <>
      <PageTitle title="Website content" about="Edit the wording, images and contact details on each page." />
      <ul className="grid gap-4 sm:grid-cols-2">
        {Object.entries(sectionNames).map(([key, [name, about]]) => (
          <li key={key}>
            <Link href={`/admin/content/${key}`} className="panel group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-electric hover:shadow-md">
              <h2 className="flex items-center justify-between gap-3 text-lg font-bold">{name}<ArrowRight className="size-4 shrink-0 text-electric transition-transform group-hover:translate-x-1" aria-hidden /></h2>
              <p className="mt-1 text-sm">{about}</p>
              {left[key] > 0 && <p className="mt-4 self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">{left[key]} placeholder{left[key] > 1 ? "s" : ""} to fill in</p>}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
