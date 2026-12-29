import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getContent, sections, type Section } from "@/lib/content";
import PageTitle from "../../PageTitle";
import { sectionNames } from "../labels";
import Editor from "./Editor";

export default async function EditSection({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const { section } = await params;
  if (!sections.includes(section as Section)) notFound();
  return (
    <div className="max-w-3xl">
      <Link href="/admin/content" className="mb-3 inline-block text-sm font-semibold text-electric hover:underline">← Website content</Link>
      <PageTitle title={sectionNames[section][0]} about={sectionNames[section][1]} />
      <Editor key={section} section={section} initial={await getContent(section as Section)} />
    </div>
  );
}
