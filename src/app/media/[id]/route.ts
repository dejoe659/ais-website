import { db, hasDatabase } from "@/lib/db";

/** Serves files uploaded in the admin area. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasDatabase || !/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });
  const { rows } = await (await db()).query("SELECT mime, body FROM files WHERE id = $1", [id]);
  if (!rows.length) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(rows[0].body), {
    headers: {
      "Content-Type": rows[0].mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Disposition": rows[0].mime === "application/pdf" ? 'attachment; filename="document.pdf"' : "inline",
    },
  });
}
