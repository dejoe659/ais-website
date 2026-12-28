"use client";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { fieldErrors, forms, schemaFor, type FormKind } from "@/lib/forms";

type Status = { ok: boolean; message: string } | null;

export default function LeadForm({ kind, productOptions, defaults = {} }: {
  kind: FormKind; productOptions?: string[]; defaults?: Record<string, string>;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const config = forms[kind];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus(null);
    const check = schemaFor(kind).safeParse(values);
    // Product names are verified by the server; here we only require a choice.
    const found = check.success ? {} : fieldErrors(check.error);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }

    setBusy(true);
    try {
      const res = await fetch(`/api/forms/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const json = await res.json();
      setErrors(json.errors ?? {});
      setStatus({ ok: json.ok, message: json.message });
      if (json.ok) form.reset();
    } catch {
      setStatus({ ok: false, message: "Network error. Please check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate method="post" className="grid gap-5 sm:grid-cols-2">
      {config.fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const options = f.name === "product" ? productOptions : f.options;
        const common = {
          id, name: f.name, required: f.required, autoComplete: f.autoComplete,
          defaultValue: defaults[f.name] ?? "", className: "input",
          "aria-invalid": errors[f.name] ? true : undefined,
          "aria-describedby": errors[f.name] ? `${id}-error` : undefined,
        };
        return (
          <div key={f.name} className={f.type === "textarea" || f.name === "subject" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
              {f.label} {!f.required && <span className="font-normal text-slate-500">(optional)</span>}
            </label>
            {f.type === "textarea" ? <textarea {...common} rows={5} />
              : f.type === "select" ? (
                <select {...common}>
                  <option value="">Select…</option>
                  {options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : <input {...common} type={f.type ?? "text"} />}
            {errors[f.name] && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{errors[f.name]}</p>}
          </div>
        );
      })}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Leave this empty <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="sm:col-span-2">
        <p className="mb-4 text-sm text-slate-600">We use these details only to respond to you. See our <a className="underline" href="/privacy">Privacy Policy</a>.</p>
        <button type="submit" disabled={busy} className="btn btn-primary w-full sm:w-auto">
          {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}{busy ? "Sending…" : config.submit}
        </button>
        <div aria-live="polite">
          {status && (
            <p className={`mt-4 flex gap-2 rounded-lg p-4 text-sm ${status.ok ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"}`}>
              {status.ok ? <CheckCircle2 className="size-5 shrink-0" aria-hidden /> : <AlertCircle className="size-5 shrink-0" aria-hidden />}{status.message}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
