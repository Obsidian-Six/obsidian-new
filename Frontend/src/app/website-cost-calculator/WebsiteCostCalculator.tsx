"use client";

import { useMemo, useState } from "react";
import type Contact from "@/lib/models/contact.types";
import { handleContactUsFormSubmission } from "@/lib/services/contact.api";

/**
 * Indicative ranges in rupees, before GST. Keep them in line with
 * content/blogs/2026-12-05-website-development-cost-india.md.
 */
const TYPES = [
  { id: "brochure", label: "Business website", hint: "5 to 8 pages that explain what you do", low: 25000, high: 40000, yearly: [20000, 35000] },
  { id: "leadgen", label: "Custom lead generation website", hint: "Custom design, SEO-ready, built to bring enquiries", low: 90000, high: 150000, yearly: [25000, 50000] },
  { id: "store", label: "E-commerce store", hint: "Products, cart, payments and order emails", low: 250000, high: 500000, yearly: [40000, 90000] },
  { id: "app", label: "Web app or portal", hint: "Logins, dashboards, custom workflows", low: 300000, high: 800000, yearly: [60000, 150000] },
] as const;

const PAGES = [
  { id: "s", label: "Up to 8 pages", low: 0, high: 0 },
  { id: "m", label: "9 to 20 pages", low: 15000, high: 40000 },
  { id: "l", label: "More than 20 pages", low: 40000, high: 100000 },
] as const;

const FEATURES = [
  { id: "cms", label: "Blog or admin panel to edit content", low: 15000, high: 40000 },
  { id: "pay", label: "Online payments", low: 15000, high: 35000 },
  { id: "booking", label: "Booking or appointment system", low: 20000, high: 60000 },
  { id: "crm", label: "CRM or WhatsApp lead integration", low: 10000, high: 30000 },
  { id: "lang", label: "Second language", low: 15000, high: 40000 },
  { id: "copy", label: "We write the content for you", low: 10000, high: 40000 },
  { id: "migrate", label: "Move an old site without losing Google rankings", low: 10000, high: 30000 },
] as const;

const inr = (n: number) => "₹" + new Intl.NumberFormat("en-IN").format(Math.round(n / 1000) * 1000);

export default function WebsiteCostCalculator() {
  const [type, setType] = useState<string>("leadgen");
  const [pages, setPages] = useState<string>("s");
  const [features, setFeatures] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const estimate = useMemo(() => {
    const t = TYPES.find((x) => x.id === type)!;
    const p = PAGES.find((x) => x.id === pages)!;
    const f = FEATURES.filter((x) => features.includes(x.id));
    return {
      type: t,
      low: t.low + p.low + f.reduce((a, x) => a + x.low, 0),
      high: t.high + p.high + f.reduce((a, x) => a + x.high, 0),
      summary: [t.label, p.label, ...f.map((x) => x.label)].join("; "),
    };
  }, [type, pages, features]);

  const toggle = (id: string) => setFeatures((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const contact: Contact = {
      firstName: name,
      email,
      phone,
      selectedServices: ["Website Development", `Estimate ${inr(estimate.low)} to ${inr(estimate.high)}`, estimate.summary],
      companyName: "Website cost calculator",
    };
    handleContactUsFormSubmission(contact).finally(() => setState("sent"));
  };

  const card = (active: boolean) =>
    `w-full rounded-2xl border p-4 text-left transition ${active ? "border-[#052D69] bg-[#E6F0F9]" : "border-slate-200 bg-white hover:border-slate-400"}`;
  const input = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#052D69]";

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-8">
        <fieldset>
          <legend className="text-lg font-bold text-slate-900">1. What kind of website do you need?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {TYPES.map((t) => (
              <button type="button" key={t.id} onClick={() => setType(t.id)} aria-pressed={type === t.id} className={card(type === t.id)}>
                <span className="block font-semibold text-slate-900">{t.label}</span>
                <span className="mt-1 block text-sm text-slate-600">{t.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-lg font-bold text-slate-900">2. How many pages?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {PAGES.map((p) => (
              <button type="button" key={p.id} onClick={() => setPages(p.id)} aria-pressed={pages === p.id} className={card(pages === p.id)}>
                <span className="block font-semibold text-slate-900">{p.label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-lg font-bold text-slate-900">3. Which extras do you need?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <label key={f.id} className={`${card(features.includes(f.id))} flex cursor-pointer items-start gap-3`}>
                <input type="checkbox" className="mt-1 h-4 w-4 accent-[#052D69]" checked={features.includes(f.id)} onChange={() => toggle(f.id)} />
                <span className="text-sm font-medium text-slate-900">{f.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="lg:col-span-2">
        <div className="lg:sticky lg:top-28 rounded-3xl border border-slate-200 bg-[#F9F9FB] p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Indicative one-time cost</p>
          <p className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-[#052D69]" aria-live="polite">
            {inr(estimate.low)} to {inr(estimate.high)}
          </p>
          <p className="mt-2 text-sm text-slate-600">Before 18% GST.</p>
          <p className="mt-4 text-sm text-slate-700">
            Yearly running cost (hosting, domain, email, maintenance): about{" "}
            <strong>
              {inr(estimate.type.yearly[0])} to {inr(estimate.type.yearly[1])}
            </strong>
            .
          </p>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            This is a rough guide, not a quote. The final fixed price depends on design depth, content and integrations.
          </p>

          <hr className="my-6 border-slate-200" />

          {state === "sent" ? (
            <p className="rounded-xl bg-white p-4 text-sm font-semibold text-[#052D69]" role="status">
              Thank you. We have your selections and will send a fixed quote within one working day.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <p className="text-base font-bold text-slate-900">Get a fixed quote for this in 24 hours</p>
              <input className={input} required placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className={input} required type="tel" placeholder="Phone or WhatsApp number" aria-label="Phone or WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <input className={input} required type="email" placeholder="Work email" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit" disabled={state === "sending"} className="w-full rounded-full bg-[#052D69] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0a3f8f] disabled:opacity-60">
                {state === "sending" ? "Sending..." : "Send me a fixed quote"}
              </button>
              <a
                href={`https://wa.me/918085652729?text=${encodeURIComponent(`Hi Obsidian Six, I used the website cost calculator (${estimate.summary}). Please share a quote.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full border border-[#25D366] bg-white px-7 py-3 text-center text-sm font-bold text-[#128C4B] transition hover:bg-[#25D366]/10"
              >
                Chat on WhatsApp
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
