/** Keeps edited content in the same shape as the defaults in content/site.json. Used by server and browser. */
export const blanks: Record<string, unknown> = {
  social: { label: "", url: "" },
  stats: { value: "", unit: "", label: "" },
  values: { title: "", text: "" },
  reasons: { title: "", text: "" },
  impact: { title: "", text: "" },
  points: { title: "", text: "" },
  overview: { title: "", text: "", note: "" },
  items: { slug: "", name: "", description: "" },
  resources: { title: "", description: "", documents: [] },
  documents: { name: "", url: "" },
  roles: { title: "", location: "", description: "" },
  privacy: { heading: "", text: "" },
  terms: { heading: "", text: "" },
};
/** Lists whose length is tied to the page design. */
export const fixed = new Set(["enquiries"]);
export const isLink = (key: string) => ["url", "logo", "favicon", "mapEmbedUrl", "image", "heroImage"].includes(key);

export function conform(template: unknown, value: unknown, key = ""): unknown {
  if (typeof template === "string") {
    if (typeof value !== "string") return template;
    const v = value.slice(0, 20_000);
    // Only site paths and https links, so nobody can plant a script link.
    if (isLink(key) && v && !/^(\/(?!\/)|https:\/\/)/.test(v.trim())) return template;
    return isLink(key) ? v.trim() : v;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return template;
    const blank = blanks[key] ?? template[0];
    if (fixed.has(key)) return template.map((t, i) => conform(t, value[i], key));
    return value.slice(0, 100).map((v) => conform(blank, v, key));
  }
  const source = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  return Object.fromEntries(Object.entries(template as object).map(([k, t]) => [k, conform(t, source[k], k)]));
}
