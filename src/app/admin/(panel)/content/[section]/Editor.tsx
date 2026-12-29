"use client";
import { useState, useTransition } from "react";
import { blanks, fixed } from "@/lib/shape";
import { saveContent, uploadFile } from "../../../actions";

type Value = string | Value[] | { [k: string]: Value };
type Props = { name: string; value: Value; onChange: (v: Value) => void; label: string };

const names: Record<string, string> = {
  mapEmbedUrl: "Google Maps embed (paste the address or the whole <iframe> code)", url: "Link", slug: "Web address (leave empty to create it from the name)",
  heroText: "Banner text", heroImage: "Banner image", items: "Categories", note: "Extra note", noRoles: "Message when there are no open roles",
  favicon: "Browser tab icon", figures: "Key financial and operating figures",
};
const title = (key: string) => names[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const long = /text|intro|history|note|disclaimer|figures|description|message|noRoles/i;

function FileField({ name, value, onChange, label }: Props & { value: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pdf = name === "url";
  async function pick(file?: File) {
    if (!file) return;
    if (file.size > 3_900_000) return setError("The file must be smaller than 3.9 MB.");
    setBusy(true); setError("");
    const data = new FormData();
    data.set("file", file); data.set("kind", pdf ? "pdf" : "image");
    try {
      const result = await uploadFile(data);
      if (result.url) onChange(result.url); else setError(result.error ?? "Upload failed.");
    } catch { setError("Upload failed. Please try again."); }
    setBusy(false);
  }
  return (
    <div className="text-sm">
      <label className="block font-semibold text-navy">{label}
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Upload a file, or paste an https:// link" className="input mt-1.5" />
      </label>
      {!pdf && value && <img src={value} alt="" className="mt-2 h-20 w-auto rounded-lg border border-slate-200 bg-mist object-contain" />}
      <input type="file" aria-label={`Upload ${label}`} accept={pdf ? "application/pdf" : "image/png,image/jpeg,image/webp"} onChange={(e) => pick(e.target.files?.[0])} className="mt-2 block w-full" />
      {busy && <p>Uploading…</p>}
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  );
}

function Field({ name, value, onChange, label }: Props) {
  if (typeof value === "string") {
    if (["logo", "favicon", "image", "heroImage"].includes(name)) return <FileField {...{ name, value, onChange, label }} />;
    return (
      <label className="block text-sm font-semibold text-navy">{label}
        {long.test(name)
          ? <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className="input mt-1.5" />
          : <input value={value} onChange={(e) => onChange(e.target.value)} className="input mt-1.5" />}
      </label>
    );
  }
  if (Array.isArray(value)) {
    const locked = fixed.has(name);
    const move = (i: number, by: number) => { const next = [...value]; [next[i], next[i + by]] = [next[i + by], next[i]]; onChange(next); };
    const small = "rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold disabled:opacity-40";
    return (
      <fieldset className="space-y-3">
        <legend className="panel-title mb-3">{label}</legend>
        {value.map((item, i) => (
          <div key={i} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Item {i + 1}</p>
            {typeof item === "object" && !Array.isArray(item) && Object.entries(item).map(([k, v]) =>
              // Documents have a file to upload; social links are ordinary addresses.
              k === "url" && name === "documents"
                ? <FileField key={k} name="url" label="File (PDF)" value={v as string} onChange={(nv) => onChange(value.map((x, j) => (j === i ? { ...(item as object), [k]: nv } : x)) as Value[])} />
                : <Field key={k} name={k} label={title(k)} value={v} onChange={(nv) => onChange(value.map((x, j) => (j === i ? { ...(item as object), [k]: nv } : x)) as Value[])} />)}
            {!locked && (
              <div className="flex gap-2">
                <button type="button" className={small} disabled={i === 0} onClick={() => move(i, -1)}>Move up</button>
                <button type="button" className={small} disabled={i === value.length - 1} onClick={() => move(i, 1)}>Move down</button>
                <button type="button" className={`${small} text-red-700`} onClick={() => confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i))}>Remove</button>
              </div>
            )}
          </div>
        ))}
        {!locked && <button type="button" className={small} onClick={() => onChange([...value, structuredClone(blanks[name]) as Value])}>+ Add to {label.toLowerCase()}</button>}
      </fieldset>
    );
  }
  return (
    <fieldset className="space-y-4">
      <legend className="panel-title mb-3">{label}</legend>
      {Object.entries(value).map(([k, v]) => <Field key={k} name={k} label={title(k)} value={v} onChange={(nv) => onChange({ ...value, [k]: nv })} />)}
    </fieldset>
  );
}

export default function Editor({ section, initial }: { section: string; initial: unknown }) {
  const [data, setData] = useState(initial as Value);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [busy, start] = useTransition();
  const save = () => start(async () => {
    try {
      const result = await saveContent(section, data);
      if (result.error) return setStatus({ ok: false, message: result.error });
      setData(result.data as Value);
      setStatus({ ok: true, message: "Saved. The website is updated." });
    } catch { setStatus({ ok: false, message: "Could not save. Please try again." }); }
  });
  // Plain fields share one card; each list or group gets its own.
  const change = (v: Value) => { setData(v); setStatus(null); };
  const entries = Object.entries(data as { [k: string]: Value });
  const set = (k: string) => (v: Value) => change({ ...(data as { [k: string]: Value }), [k]: v });
  const plain = entries.filter(([, v]) => typeof v === "string");
  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }} className="space-y-5">
      {plain.length > 0 && (
        <div className="panel space-y-4 p-5 sm:p-7">
          <p className="panel-title">General</p>
          {plain.map(([k, v]) => <Field key={k} name={k} label={title(k)} value={v} onChange={set(k)} />)}
        </div>
      )}
      {entries.filter(([, v]) => typeof v !== "string").map(([k, v]) => (
        <div key={k} className="panel p-5 sm:p-7"><Field name={k} label={title(k)} value={v} onChange={set(k)} /></div>
      ))}
      <div className="panel sticky bottom-3 z-10 flex flex-wrap items-center gap-4 p-4 shadow-lg">
        <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
        {status && <p role="status" className={`min-w-0 flex-1 rounded-lg p-3 text-sm font-semibold ${status.ok ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"}`}>{status.message}</p>}
      </div>
    </form>
  );
}
