"use client";

import { useState } from "react";
import type Contact from "@/lib/models/contact.types";
import { handleContactUsFormSubmission } from "@/lib/services/contact.api";

const WHATSAPP_NUMBER = "918085652729";

const NEEDS = {
  website: ["New business website", "Website redesign", "E-commerce store", "Web app or portal", "Website maintenance"],
  general: ["Free marketing audit", "SEO", "Google or Meta ads", "Social media", "Website development"],
} as const;

const COPY = {
  website: {
    eyebrow: "Planning a website?",
    heading: "Get a website quote in 24 hours",
    text: "Tell us what you need built. We reply within one working day with a clear scope, timeline and fixed price. No sales pressure.",
    button: "Get my quote",
    whatsapp: "Hi Obsidian Six, I need a quote for a website.",
    service: "Website Development",
  },
  general: {
    eyebrow: "Want this done for your business?",
    heading: "Get a free audit in 24 hours",
    text: "Share your details and we will review your website, ads and social pages, then send a short list of what to fix first.",
    button: "Get my free audit",
    whatsapp: "Hi Obsidian Six, I would like a free audit.",
    service: "Complete Digital Marketing",
  },
} as const;

interface Props {
  variant: keyof typeof COPY;
  /** Where the block sits, saved with the lead so we know which post and position converts. */
  source: string;
}

export default function BlogQuoteBlock({ variant, source }: Props) {
  const copy = COPY[variant];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState<string>(NEEDS[variant][0]);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const contact: Contact = {
      firstName: name,
      email,
      phone,
      selectedServices: [copy.service, need],
      companyName: `Blog quote block (${source})`,
    };
    handleContactUsFormSubmission(contact).finally(() => setState("sent"));
  };

  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#052D69]";

  return (
    <aside className="not-prose my-12 rounded-3xl border border-[#052D69]/15 bg-[#E6F0F9] p-6 md:p-8" aria-label={copy.heading}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#052D69]">{copy.eyebrow}</p>
      <p className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">{copy.heading}</p>
      <p className="mt-3 text-base leading-7 text-slate-700">{copy.text}</p>

      {state === "sent" ? (
        <p className="mt-6 rounded-xl bg-white p-4 text-sm font-semibold text-[#052D69]" role="status">
          Thank you. We have your details and will reply within one working day.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 grid gap-3 md:grid-cols-2">
          <input className={input} required placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className={input} required type="tel" placeholder="Phone or WhatsApp number" aria-label="Phone or WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input className={input} required type="email" placeholder="Work email" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <select className={input} aria-label="What do you need?" value={need} onChange={(e) => setNeed(e.target.value)}>
            {NEEDS[variant].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={state === "sending"}
              className="rounded-full bg-[#052D69] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0a3f8f] disabled:opacity-60"
            >
              {state === "sending" ? "Sending..." : copy.button}
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(copy.whatsapp)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#25D366] bg-white px-7 py-3 text-center text-sm font-bold text-[#128C4B] transition hover:bg-[#25D366]/10"
            >
              Chat on WhatsApp
            </a>
          </div>
        </form>
      )}
    </aside>
  );
}
