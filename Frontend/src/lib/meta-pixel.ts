/**
 * Sends a standard event to the Meta pixel loaded in app/layout.tsx, so ads can
 * learn who becomes a lead and not only who visits. No personal details are sent.
 * Never throws: an ad blocker must not break a form.
 */
export function trackMeta(event: "Lead" | "Contact", source: string): void {
  try {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    fbq?.("track", event, { content_name: source });
  } catch (error) {
    console.error("Meta pixel error:", error);
  }
}
