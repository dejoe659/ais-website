import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getContent, sections, type Section } from "@/lib/content";
import { sectionNames } from "../labels";
import Editor from "./Editor";

export default async function EditSection({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const { section } = await params;
  if (!sections.includes(section as Section)) notFound();
  return (
    <div className="max-w-3xl">
      <Link href="/admin/content" className="text-sm underline">Back to website content</Link>
      <h1 className="mt-3 mb-6 text-3xl font-extrabold">{sectionNames[section][0]}</h1>
      <Editor key={section} section={section} initial={await getContent(section as Section)} />
    </div>
  );
}
