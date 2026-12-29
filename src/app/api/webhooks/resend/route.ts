import { createHmac, timingSafeEqual } from "node:crypto";

/** Receives delivery events from Resend and records problems in the server logs. */
export async function POST(req: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook is not configured.", { status: 503 });

  const id = req.headers.get("svix-id") ?? "";
  const timestamp = req.headers.get("svix-timestamp") ?? "";
  const signatures = req.headers.get("svix-signature") ?? "";
  const body = await req.text();
  // Reject old messages so a captured request cannot be replayed later.
  if (!id || !(Math.abs(Date.now() / 1000 - Number(timestamp)) < 300)) return new Response("Invalid request.", { status: 401 });

  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest();
  const valid = signatures.split(" ").some((part) => {
    const given = Buffer.from(part.split(",")[1] ?? "", "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
  if (!valid) return new Response("Invalid signature.", { status: 401 });

  let event: { type?: string; data?: { email_id?: string } };
  try { event = JSON.parse(body); } catch { return new Response("Invalid request.", { status: 400 }); }
  const line = `Resend ${event.type} for email ${event.data?.email_id ?? "unknown"}`;
  if (/bounced|complained|failed|delayed|suppressed/.test(event.type ?? "")) console.error(line);
  else console.log(line);
  return Response.json({ received: true });
}
