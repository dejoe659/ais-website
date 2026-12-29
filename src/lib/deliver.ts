import "server-only";
import { appendFile, mkdir } from "node:fs/promises";

export type Delivery = "sent" | "saved-locally" | "not-configured";

export async function deliver(kind: string, data: Record<string, string>): Promise<Delivery> {
  const { FORM_WEBHOOK_URL, RESEND_API_KEY, FORM_FROM_EMAIL, FORM_TO_EMAIL, INVESTOR_TO_EMAIL } = process.env;
  const to = (kind === "investor" && INVESTOR_TO_EMAIL) || FORM_TO_EMAIL;
  const record = { kind, receivedAt: new Date().toISOString(), ...data };

  if (RESEND_API_KEY && FORM_FROM_EMAIL && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FORM_FROM_EMAIL,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `Website ${kind} request from ${data.fullName}`,
        text: Object.entries(record).map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Email provider returned ${res.status}`);
    return "sent";
  }
  if (FORM_WEBHOOK_URL) {
    const res = await fetch(FORM_WEBHOOK_URL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record), signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
    return "sent";
  }
  // Never claim success in production when nothing would receive the message.
  if (process.env.NODE_ENV === "production") return "not-configured";
  await mkdir(".data", { recursive: true });
  await appendFile(".data/submissions.jsonl", JSON.stringify(record) + "\n");
  return "saved-locally";
}

/** True when the settings needed to deliver website forms are present (values are not tested). */
export const formEmailReady = () =>
  Boolean((process.env.RESEND_API_KEY && process.env.FORM_FROM_EMAIL && process.env.FORM_TO_EMAIL) || process.env.FORM_WEBHOOK_URL);
