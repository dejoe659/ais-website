import { z } from "zod";

export const investorTypes = ["Individual investor", "Institutional investor", "Venture capital / private equity", "Strategic / corporate partner", "Lender", "Other"] as const;
export const enquiryTypes = ["Business enquiry", "Product enquiry", "Partnership", "Investor enquiry"] as const;

export type Field = {
  name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean; options?: readonly string[]; autoComplete?: string;
};

const name: Field = { name: "fullName", label: "Full name", required: true, autoComplete: "name" };
const email: Field = { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" };
const phone: Field = { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" };
const company: Field = { name: "company", label: "Company / organisation", autoComplete: "organization" };
const message: Field = { name: "message", label: "Message", type: "textarea", required: true };

export const forms = {
  contact: {
    submit: "Send message",
    success: "Thank you. Your message has been sent.",
    fields: [name, email, phone, { name: "enquiryType", label: "Enquiry type", type: "select", options: enquiryTypes, required: true }, { name: "subject", label: "Subject", required: true }, message] as Field[],
  },
  quote: {
    submit: "Request a quote",
    success: "Thank you. Your quote request has been sent.",
    fields: [name, email, phone, company, { name: "product", label: "Product", type: "select", required: true }, message] as Field[],
  },
  investor: {
    submit: "Request Investor Deck",
    success: "Thank you. Your investor deck request has been sent.",
    fields: [name, { ...company, required: true }, email, phone, { name: "investorType", label: "Investor type", type: "select", options: investorTypes, required: true }, message] as Field[],
  },
};
export type FormKind = keyof typeof forms;

/** One set of rules, used by both the browser and the server. */
export function schemaFor(kind: FormKind) {
  const shape: Record<string, z.ZodType<string>> = {};
  for (const f of forms[kind].fields) {
    const max = f.type === "textarea" ? 4000 : 200;
    let rule: z.ZodType<string> = z.string().trim().max(max, `Please keep this under ${max} characters.`);
    const base = z.string().trim().max(max, `Please keep this under ${max} characters.`);
    if (f.type === "email") rule = base.pipe(z.email("Enter a valid email address."));
    else if (f.type === "tel") rule = base.regex(/^$|^\+?[0-9\s().-]{7,25}$/, "Enter a valid phone number.");
    else if (f.name === "message") rule = base.min(10, "Please write at least 10 characters.");
    else if (f.required) rule = base.min(1, `${f.label} is required.`);
    if (f.options) rule = base.refine((v) => f.options!.includes(v), `Choose an option for ${f.label.toLowerCase()}.`);
    shape[f.name] = rule;
  }
  return z.object(shape);
}

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of error.issues) out[String(i.path[0])] ??= i.message;
  return out;
}
