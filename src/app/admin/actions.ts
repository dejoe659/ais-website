"use server";
import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { defaultsFor, sections, type Section } from "@/lib/content";
import { conform } from "@/lib/shape";
import { getCategories, getProducts, productSchema } from "@/lib/products";

export type State = { error?: string };
const attempts = new Map<string, number[]>();

export async function login(_: State, form: FormData): Promise<State> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (attempts.get(ip) ?? []).filter((t) => Date.now() - t < 15 * 60_000);
  if (recent.length >= 5) return { error: "Too many attempts. Please wait 15 minutes." };
  if (!checkPassword(String(form.get("password") ?? ""))) {
    attempts.set(ip, [...recent, Date.now()]);
    return { error: "Incorrect password." };
  }
  attempts.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const TYPES: Record<string, (b: Buffer) => boolean> = {
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": (b) => b.subarray(0, 4).toString("hex") === "89504e47",
  "image/webp": (b) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP",
  "application/pdf": (b) => b.subarray(0, 5).toString() === "%PDF-",
};

async function upload(file: File, kind: "image" | "pdf") {
  const body = Buffer.from(await file.arrayBuffer());
  const allowed = kind === "pdf" ? file.type === "application/pdf" : file.type.startsWith("image/");
  if (!allowed || !TYPES[file.type]?.(body)) throw new Error(`${file.name}: use ${kind === "pdf" ? "a PDF file" : "a JPG, PNG or WebP image"}.`);
  const id = randomUUID();
  await (await db()).query("INSERT INTO files (id, mime, body) VALUES ($1, $2, $3)", [id, file.type, body]);
  return `/media/${id}`;
}

const lines = (v: FormDataEntryValue | null) => String(v ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
/** "Label: value" per line. */
const pairs = (v: FormDataEntryValue | null, field: string) => lines(v).map((l) => {
  const i = l.indexOf(":");
  if (i < 1 || i === l.length - 1) throw new Error(`${field}: write each line as "Name: detail" (problem line: ${l}).`);
  return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
});
const chosen = (v: FormDataEntryValue | null): v is File => v instanceof File && v.size > 0;

const refresh = () => { revalidatePath("/", "layout"); revalidatePath("/sitemap.xml"); };

export async function saveProduct(_: State, form: FormData): Promise<State> {
  await requireAdmin();
  try {
    const original = String(form.get("original") ?? "");
    const name = String(form.get("name") ?? "").trim();
    const slug = String(form.get("slug") ?? "").trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const category = String(form.get("category") ?? "");
    if (slug === "new") return { error: "Choose a different web address." };
    if (!(await getCategories()).some((c) => c.slug === category)) return { error: "Choose a category." };
    if (slug !== original && (await getProducts()).some((p) => p.slug === slug)) return { error: "Another product already uses that web address." };

    const images = lines(form.get("images"));
    for (const file of form.getAll("newImages").filter(chosen)) images.push(await upload(file, "image"));
    if (!images.length) return { error: "Add at least one image." };

    const downloads = [];
    for (const [i, label] of ["Product brochure", "Technical datasheet"].entries()) {
      const file = form.get(`file${i}`);
      const url = chosen(file) ? await upload(file, "pdf") : form.get(`remove${i}`) ? "" : String(form.get(`url${i}`) ?? "");
      downloads.push({ name: label, url });
    }

    const parsed = productSchema.safeParse({
      slug, name, category, images, downloads,
      summary: String(form.get("summary") ?? "").trim(),
      overview: lines(form.get("overview")),
      specifications: pairs(form.get("specifications"), "Specifications").map(([label, value]) => ({ label, value })),
      features: pairs(form.get("features"), "Features").map(([title, text]) => ({ title, text })),
      applications: lines(form.get("applications")),
    });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return { error: issue.path[0] === "slug" ? "Web address: use lowercase letters, numbers and hyphens." : issue.message };
    }
    const pool = await db();
    const data = JSON.stringify(parsed.data);
    if (original) {
      const done = await pool.query("UPDATE products SET slug = $1, data = $2, updated_at = now() WHERE slug = $3", [slug, data, original]);
      if (!done.rowCount) return { error: "This product no longer exists." };
    } else {
      await pool.query("INSERT INTO products (slug, data) VALUES ($1, $2)", [slug, data]);
    }
  } catch (e) {
    console.error("Saving product failed:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error && /^(Specifications|Features)|: use /.test(e.message) ? e.message : "Could not save. Please try again." };
  }
  refresh();
  redirect("/admin?saved=1");
}

export async function deleteProduct(form: FormData) {
  await requireAdmin();
  await (await db()).query("DELETE FROM products WHERE slug = $1", [String(form.get("slug"))]);
  refresh();
  redirect("/admin?deleted=1");
}

export async function uploadFile(form: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return { error: "Choose a file." };
  if (file.size > 3_900_000) return { error: "The file must be smaller than 3.9 MB." };
  try {
    return { url: await upload(file, form.get("kind") === "pdf" ? "pdf" : "image") };
  } catch (e) {
    return { error: e instanceof Error && e.message.includes(": use ") ? e.message : "Upload failed. Please try again." };
  }
}

export async function saveContent(key: string, value: unknown): Promise<{ error?: string; data?: unknown }> {
  await requireAdmin();
  if (!sections.includes(key as Section)) return { error: "Unknown section." };
  const map = (value as { mapEmbedUrl?: unknown })?.mapEmbedUrl;
  // Accept Google's whole <iframe> snippet as well as the bare address.
  if (typeof map === "string" && map.includes("<iframe")) (value as { mapEmbedUrl: string }).mapEmbedUrl = map.match(/src="([^"]+)"/)?.[1] ?? "";
  const data = conform(defaultsFor(key as Section), value) as Record<string, unknown>;

  if (key === "categories") {
    const items = data.items as { slug: string; name: string }[];
    for (const c of items) {
      c.name = c.name.trim();
      c.slug = (c.slug || c.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (!c.name || !c.slug) return { error: "Every category needs a name." };
    }
    if (new Set(items.map((c) => c.slug)).size !== items.length) return { error: "Two categories have the same web address." };
    const orphan = (await getProducts()).find((p) => !items.some((c) => c.slug === p.category));
    if (orphan) return { error: `"${orphan.name}" still uses a category you removed or renamed. Move that product first.` };
  }
  try {
    await (await db()).query("INSERT INTO content (key, data) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET data = $2, updated_at = now()", [key, JSON.stringify(data)]);
  } catch (e) {
    console.error("Saving content failed:", e instanceof Error ? e.message : e);
    return { error: "Could not save. Please try again." };
  }
  refresh();
  return { data };
}
