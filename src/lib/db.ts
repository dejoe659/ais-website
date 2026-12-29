import "server-only";
import { Pool } from "pg";
import seed from "@content/products.json";

export const hasDatabase = Boolean(process.env.DATABASE_URL);
const store = globalThis as unknown as { pool?: Pool; ready?: Promise<void> };

/** Creates the tables on first use and copies in the starter products once. */
async function setup(pool: Pool) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(727001)");
    await client.query("CREATE TABLE IF NOT EXISTS products (slug text PRIMARY KEY, position serial, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())");
    await client.query("CREATE TABLE IF NOT EXISTS files (id uuid PRIMARY KEY, mime text NOT NULL, body bytea NOT NULL, created_at timestamptz NOT NULL DEFAULT now())");
    await client.query("CREATE TABLE IF NOT EXISTS meta (key text PRIMARY KEY)");
    await client.query("CREATE TABLE IF NOT EXISTS content (key text PRIMARY KEY, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())");
    const first = await client.query("INSERT INTO meta VALUES ('seeded') ON CONFLICT DO NOTHING");
    if (first.rowCount) {
      for (const p of seed) await client.query("INSERT INTO products (slug, data) VALUES ($1, $2) ON CONFLICT DO NOTHING", [p.slug, JSON.stringify(p)]);
    }
    await client.query("COMMIT");
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

export async function db() {
  store.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
  const pool = store.pool;
  store.ready ??= setup(pool).catch((e) => { store.ready = undefined; throw e; });
  await store.ready;
  return pool;
}
