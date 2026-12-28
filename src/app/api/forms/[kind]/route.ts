import { NextResponse } from "next/server";
import { deliver } from "@/lib/deliver";
import { fieldErrors, forms, schemaFor, type FormKind } from "@/lib/forms";
import { getProducts } from "@/lib/products";

// Basic per-instance throttle. Use a shared store or your host's firewall for stronger protection.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 8;
}

const fail = (message: string, status: number, errors?: Record<string, string>) =>
  NextResponse.json({ ok: false, message, errors }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!Object.hasOwn(forms, kind)) return fail("Unknown form.", 404);
  if (!req.headers.get("content-type")?.includes("application/json")) return fail("Unsupported request.", 415);

  const raw = await req.text();
  if (raw.length > 20_000) return fail("Your message is too long.", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail("Invalid request.", 400); }
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);
  if (body.website) return fail("Your submission could not be accepted.", 400); // honeypot

  const parsed = schemaFor(kind as FormKind).safeParse(body);
  if (!parsed.success) return fail("Please correct the highlighted fields.", 422, fieldErrors(parsed.error));
  const data = parsed.data as Record<string, string>;

  if (kind === "quote") {
    const names = [...(await getProducts()).map((p) => p.name), "Not sure yet"];
    if (!names.includes(data.product)) return fail("Please correct the highlighted fields.", 422, { product: "Choose a product from the list." });
  }
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return fail("Too many requests. Please try again in a few minutes.", 429);

  try {
    const result = await deliver(kind, data);
    if (result === "not-configured") return fail("Online submissions are not set up yet, so your message was not sent. Please contact us by WhatsApp, phone or email.", 503);
    const success = forms[kind as FormKind].success;
    return NextResponse.json({ ok: true, message: result === "sent" ? success : "Test mode: your details passed validation and were saved on this computer only. Configure email delivery before going live." });
  } catch (e) {
    console.error("Form delivery failed:", e instanceof Error ? e.message : e);
    return fail("We could not send your message. Please try again shortly.", 502);
  }
}
