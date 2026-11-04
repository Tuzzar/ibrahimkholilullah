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

/**
 * Sent with a plain keepalive request so it still goes through while the page
 * is closing, when a normal request would be cancelled.
 */
const sendTime = (path: string, seconds: number) => {
  if (!enabled() || path.startsWith("/admin") || path.startsWith("/auth")) return;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
  void fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/site_events`, {
    method: "POST",
    keepalive: true,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
      ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify({ type: "time", path: path.slice(0, 300), seconds, visitor: visitorId() }),
  }).catch(() => undefined);
};

/** Counts the time a page is actually on screen. Returns a function that stops and records it. */
export const trackTimeOnPage = (path: string) => {
  let since = document.visibilityState === "visible" ? Date.now() : null;
  const flush = () => {
    if (since === null) return;
    // A tab left open isn't reading time: cap each stretch at 30 minutes.
    const seconds = Math.min(Math.round((Date.now() - since) / 1000), 1800);
    since = null;
    if (seconds >= 1) sendTime(path, seconds);
  };
  const onVisibility = () => {
    if (document.visibilityState === "hidden") flush();
    else since = Date.now();
  };
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", flush);
  return () => {
    flush();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", flush);
  };
};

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
