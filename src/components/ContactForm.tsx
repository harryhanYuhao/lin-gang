"use client";

import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { contact, products } from "@/content/site";

type FormState = {
  name: string;
  company: string;
  country: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  country: "",
  email: "",
  product: "",
  quantity: "",
  message: "",
};

/**
 * Frontend-only RFQ form. On submit it opens the visitor's email client with
 * a pre-filled message addressed to the sales inbox — no server or database
 * required, and no spam exposure. When a backend is added later, swap the
 * `mailto:` build for a fetch() POST.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);

  const update =
    (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const mailtoHref = useMemo(() => {
    const subject = `RFQ — ${form.product || "Packaging"} inquiry from ${form.name || "(your name)"}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Country: ${form.country}`,
      `Email: ${form.email}`,
      `Product of interest: ${form.product}`,
      `Estimated quantity: ${form.quantity}`,
      "",
      "Message:",
      form.message,
      "",
      "— Sent from lingangpack.com",
    ].join("\n");
    return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form]);

  return (
    <form className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required>
          <input
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Jane Doe"
            className={inputCls}
          />
        </Field>
        <Field label="Company">
          <input
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder="Acme Inc."
            className={inputCls}
          />
        </Field>
        <Field label="Country" required>
          <input
            type="text"
            required
            value={form.country}
            onChange={update("country")}
            placeholder="United States"
            className={inputCls}
          />
        </Field>
        <Field label="Email" required>
          <input
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="jane@acme.com"
            className={inputCls}
          />
        </Field>
        <Field label="Product of interest">
          <select value={form.product} onChange={update("product")} className={inputCls}>
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Other / Custom">Other / Custom</option>
          </select>
        </Field>
        <Field label="Estimated quantity">
          <input
            type="text"
            value={form.quantity}
            onChange={update("quantity")}
            placeholder="e.g. 50,000 pcs / month"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message">
          <textarea
            rows={5}
            value={form.message}
            onChange={update("message")}
            placeholder="Tell us about your packaging needs — dimensions, materials, target price, timeline…"
            className={`${inputCls} resize-y`}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Submitting opens your email app pre-addressed to{" "}
          <span className="font-medium text-slate-700">{contact.email}</span>. No data is stored on this site.
        </p>
        <a href={mailtoHref} className="btn-primary shrink-0">
          <Send className="h-4 w-4" />
          Send Inquiry
        </a>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="text-brand-600"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
