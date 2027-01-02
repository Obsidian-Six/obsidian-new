"use client";

import { useEffect } from "react";
import { trackMeta } from "@/lib/meta-pixel";

/** Counts taps on any WhatsApp, phone or email link as a Meta "Contact" event. */
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.includes("wa.me/")) trackMeta("Contact", "WhatsApp");
      else if (href.startsWith("tel:")) trackMeta("Contact", "Phone");
      else if (href.startsWith("mailto:")) trackMeta("Contact", "Email");
    };
    // Capture phase, so a link that stops propagation is still counted.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
