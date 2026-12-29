import { adminEnabled } from "@/lib/auth";
import LoginForm from "./LoginForm";

export default function Login() {
  return (
    <main className="mx-auto max-w-sm px-5 py-24">
      <h1 className="mb-6 text-3xl font-extrabold">Website admin</h1>
      <div className="rounded-2xl bg-white p-7">
        {adminEnabled() ? <LoginForm /> : (
          <p>The admin area is switched off. Set <code>DATABASE_URL</code>, <code>ADMIN_PASSWORD</code> (12+ characters) and <code>SESSION_SECRET</code> (32+ characters), then restart or redeploy. See the README.</p>
        )}
      </div>
    </main>
  );
}
