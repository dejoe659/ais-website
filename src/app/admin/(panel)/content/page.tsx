import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { sectionNames } from "./labels";

export default async function ContentIndex() {
  await requireAdmin();
  return (
    <>
      <h1 className="text-3xl font-extrabold">Website content</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {Object.entries(sectionNames).map(([key, [name, about]]) => (
          <li key={key}><Link href={`/admin/content/${key}`} className="card block h-full"><h2 className="text-lg font-bold">{name}</h2><p className="mt-1 text-sm">{about}</p></Link></li>
        ))}
      </ul>
    </>
  );
}
