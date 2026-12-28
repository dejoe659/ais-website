import "server-only";
import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasDatabase } from "./db";

const COOKIE = "admin_session";
const HOURS = 8;
const password = () => process.env.ADMIN_PASSWORD ?? "";
const secret = () => process.env.SESSION_SECRET ?? "";

/** The admin area stays switched off until all three settings are strong enough. */
export const adminEnabled = () => hasDatabase && password().length >= 12 && secret().length >= 32;

// Changing the password or secret signs everyone out.
const sign = (value: string) => createHmac("sha256", secret() + password()).update(value).digest("hex");
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export const checkPassword = (input: string) => adminEnabled() && same(input, password());

export async function startSession() {
  const expires = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: HOURS * 3600,
  });
}
export async function endSession() { (await cookies()).delete(COOKIE); }

/** Call at the top of every admin page and action. */
export async function requireAdmin() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!adminEnabled() || !signature || !same(signature, sign(expires)) || Number(expires) < Date.now()) redirect("/admin/login");
}
