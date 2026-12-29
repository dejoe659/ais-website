import "server-only";
import { cache } from "react";
import defaults from "@content/site.json";
import { db, hasDatabase } from "./db";
import { conform } from "./shape";

export type Content = typeof defaults;
export type Section = keyof Content;
export const sections = Object.keys(defaults) as Section[];

const stored = cache(async (): Promise<Record<string, unknown>> => {
  if (!hasDatabase) return {};
  const { rows } = await (await db()).query("SELECT key, data FROM content");
  return Object.fromEntries(rows.map((r) => [r.key, r.data]));
});

/** Saved edits from /admin, falling back to content/site.json. */
export async function getContent<K extends Section>(key: K): Promise<Content[K]> {
  return conform(defaults[key], (await stored())[key]) as Content[K];
}
export const getSettings = () => getContent("settings");
export const defaultsFor = (key: Section) => defaults[key];
