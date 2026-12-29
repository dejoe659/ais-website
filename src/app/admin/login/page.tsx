import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { adminEnabled } from "@/lib/auth";
import { getSettings } from "@/lib/content";
import LoginForm from "./LoginForm";

export default async function Login() {
  const s = await getSettings();
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-8 bg-navy bg-[radial-gradient(circle_at_80%_20%,rgb(20_102_216/0.35),transparent_55%),radial-gradient(circle_at_10%_90%,rgb(23_145_92/0.25),transparent_50%)] p-6 text-slate-300 sm:p-12">
        <div>{s.logo ? <img src={s.logo} alt={s.name} className="h-16 w-auto rounded-lg bg-white p-2" /> : <p className="font-display text-2xl font-extrabold text-white">{s.name}</p>}</div>
        <div className="hidden max-w-md lg:block">
          <h2 className="h2 !text-white">Manage your website in one place.</h2>
          <p className="mt-4 text-lg">Update products, pages, investor documents and contact details.</p>
        </div>
        <p className="hidden text-sm lg:block">{s.tagline}</p>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="rise w-full max-w-sm">
          <span className="grid size-12 place-items-center rounded-xl bg-mist"><LockKeyhole className="size-6 text-electric" aria-hidden /></span>
          <h1 className="mt-5 text-3xl font-extrabold">Website admin</h1>
          <p className="mt-2 mb-7 text-sm">Enter your administrator password to continue.</p>
          {adminEnabled() ? <LoginForm /> : (
            <p>The admin area is switched off. Set <code>DATABASE_URL</code>, <code>ADMIN_PASSWORD</code> (12+ characters) and <code>SESSION_SECRET</code> (32+ characters), then restart or redeploy. See the README.</p>
          )}
          <p className="mt-8 text-sm"><Link href="/" className="font-semibold text-electric hover:underline">← Back to website</Link></p>
        </div>
      </div>
    </main>
  );
}
