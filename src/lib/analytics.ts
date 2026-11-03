import { supabase } from "@/integrations/supabase/client";

/**
 * Tiny first-party analytics: page views and call-to-action clicks go to the
 * `site_events` table. No cookies or personal data — a random id per browser
 * lets the admin count unique visitors. Only runs on the production domain.
 */

const PROD_HOST = "ibrahimkholilullah.com";
const enabled = () => typeof window !== "undefined" && window.location.hostname.replace(/^www\./, "") === PROD_HOST;

const visitorId = () => {
  try {
    let id = localStorage.getItem("ik_vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("ik_vid", id);
    }
    return id;
  } catch {
    return null;
  }
};

const externalReferrer = () => {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    return host === PROD_HOST ? null : host;
  } catch {
    return null;
  }
};

const send = (type: "pageview" | "cta", name: string | null, path = window.location.pathname) => {
  if (!enabled() || path.startsWith("/admin") || path.startsWith("/auth")) return;
  void supabase
    .from("site_events")
    .insert({
      type,
      name: name?.slice(0, 60) ?? null,
      path: path.slice(0, 300),
      referrer: type === "pageview" ? externalReferrer() : null,
      visitor: visitorId(),
      device: window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop",
    })
    .then(() => undefined);
};

export const trackPageview = (path: string) => send("pageview", null, path);
export const trackCta = (name: string) => send("cta", name);

/** Records clicks on WhatsApp/email/phone links and anything with `data-track`. */
export const installClickTracking = () => {
  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track], a[href]");
    if (!el) return;
    const explicit = el.getAttribute("data-track");
    if (explicit) return trackCta(explicit);
    const href = el.getAttribute("href") ?? "";
    if (href.includes("wa.me/")) trackCta("whatsapp");
    else if (href.startsWith("mailto:")) trackCta("email");
    else if (href.startsWith("tel:")) trackCta("phone");
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
};
