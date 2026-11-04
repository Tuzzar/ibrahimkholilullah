import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { langOf } from "@/i18n";

/**
 * Editable site copy, stored in the `site_content` table (one row per section,
 * `key` = section name, `value` = JSON). Every section has a default here, so
 * the site renders correctly even when a row is missing or the request fails.
 */

export type Stat = { value: number; suffix: string; label: string };
export type ContactItem = { label: string; value: string; href: string };
export type Testimonial = { quote: string; name: string; role: string; visible: boolean };

type SiteHero = { eyebrow: string; firstName: string; lastName: string; roles: string };
type SiteAbout = { heading: string; headingAccent: string; p1: string; p2: string };

export type SiteContent = {
  hero: SiteHero;
  stats: Stat[];
  about: SiteAbout;
  contact: {
    items: ContactItem[];
    availability: string;
    cardTitle: string;
    cardText: string;
    buttonLabel: string;
  };
  testimonials: Testimonial[];
  status: { visible: boolean; text: string };
  /** Bangla copy for /bn pages. Numbers, links and testimonials are shared with English. */
  bn: {
    hero: SiteHero;
    about: SiteAbout;
    statLabels: string[];
    contact: { availability: string; cardTitle: string; cardText: string; buttonLabel: string };
  };
};

export const DEFAULT_CONTENT: SiteContent = {
  status: { visible: false, text: "" },
  bn: {
    hero: {
      eyebrow: "ঢাকা, বাংলাদেশ · পার্সোনাল স্টুডিও",
      firstName: "ইব্রাহিম",
      lastName: "খলিলুল্লাহ",
      roles: "কাস্টম ওয়েব ডেভেলপার  ·  UI/UX ডিজাইনার\nNext.js  ·  React  ·  Node.js  ·  Meta Ads",
    },
    about: {
      heading: "এজেন্সি নই —",
      headingAccent: "কিন্তু কাজ করি এজেন্সির মতোই।",
      p1: "আমি ইব্রাহিম খলিলুল্লাহ, ঢাকার একজন কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার। ৬ বছরের বেশি সময় ধরে React, Next.js, Vite ও Node.js দিয়ে শুরু থেকে ওয়েবসাইট, ওয়েব অ্যাপ আর ই-কমার্স সিস্টেম বানাচ্ছি — নিজস্ব ডাটাবেস, সার্ভার-সাইড ট্র্যাকিং আর যারা ব্যবসা চালান তাদের জন্য বানানো অ্যাডমিন ড্যাশবোর্ডসহ।",
      p2: "একা কাজ করি, কিন্তু ডেলিভারি দিই পুরো টিমের মতো — ডিজাইন, কোড, ডাটাবেস, ট্র্যাকিং আর লঞ্চ, শুরু থেকে শেষ পর্যন্ত। কোনো পেজ বিল্ডার বা ভারী টেমপ্লেট নয়, শুধু দ্রুত ও কাস্টম সফটওয়্যার।",
    },
    statLabels: ["সম্পন্ন প্রজেক্ট", "চলমান প্রজেক্ট", "তৈরি করা ওয়েবসাইট", "পেশাদার অভিজ্ঞতা"],
    contact: {
      availability: "নতুন প্রজেক্টের জন্য প্রস্তুত",
      cardTitle: "একসাথে কাজ করতে চান?",
      cardText: "ওয়েব ডেভেলপমেন্ট, ই-কমার্স, Meta Ads ও ব্র্যান্ডিংয়ের জন্য এখন নতুন ক্লায়েন্ট নিচ্ছি। কী বানাতে চান জানান — চলুন অসাধারণ কিছু করি।",
      buttonLabel: "প্রজেক্ট শুরু করুন →",
    },
  },
  hero: {
    eyebrow: "Dhaka, Bangladesh · Personal Studio",
    firstName: "Ibrahim",
    lastName: "Kholilullah",
    roles: "Custom Web Developer  ·  UI/UX Designer\nNext.js  ·  React  ·  Node.js  ·  Meta Ads",
  },
  stats: [
    { value: 14, suffix: "+", label: "Completed Projects" },
    { value: 4, suffix: "+", label: "Ongoing Projects" },
    { value: 18, suffix: "+", label: "Developed Websites" },
    { value: 6, suffix: "+ Years", label: "Professional Experience" },
  ],
  about: {
    heading: "Not an agency —",
    headingAccent: "but works like one.",
    p1: "I'm Ibrahim Kholilullah, a custom web developer and UI/UX designer based in Dhaka. For over 6 years I've been building websites, web apps and e-commerce systems from scratch — with React, Next.js, Vite and Node.js, their own databases, server-side tracking and admin dashboards made for the people who run the business.",
    p2: "I work solo but deliver like a team — design, code, database, tracking and launch, end to end. No page builders, no bloated templates: just fast, custom software with the care and detail that only a passionate individual brings.",
  },
  contact: {
    items: [
      { label: "Email", value: "ibrahimkholilullah321@gmail.com", href: "mailto:ibrahimkholilullah321@gmail.com" },
      { label: "WhatsApp", value: "+8801758891503", href: "https://wa.me/8801758891503" },
      { label: "Instagram", value: "@ibrahimkholilullah.official", href: "https://www.instagram.com/ibrahimkholilullah.official" },
      { label: "Facebook", value: "Facebook Profile", href: "https://www.facebook.com/ibrahimkholilullah76" },
      { label: "LinkedIn", value: "Ibrahim Kholilullah", href: "https://www.linkedin.com/in/ibrahimofficail/" },
      { label: "Threads", value: "@ibrahimkholilullah.official", href: "https://www.threads.com/@ibrahimkholilullah.official" },
      { label: "Pinterest", value: "@ibrahimkholilullahofficial", href: "https://www.pinterest.com/ibrahimkholilullahofficial/" },
      { label: "Location", value: "Dhaka, Bangladesh", href: "" },
    ],
    availability: "Open for projects",
    cardTitle: "Ready to work together?",
    cardText:
      "I'm currently accepting new clients for web design, e-commerce, Meta Ads, and branding projects. Tell me what you're building — let's make it look extraordinary.",
    buttonLabel: "Start a Project →",
  },
  testimonials: [
    {
      quote:
        "Ibrahim understood our brand from the first call. The new store loads fast, looks premium, and our customers find it much easier to order.",
      name: "Nuqtah Naturals",
      role: "E-commerce brand",
      visible: false,
    },
    {
      quote:
        "Clear communication, on-time delivery and a website our students actually enjoy using. We'd work with him again without a second thought.",
      name: "Nuqtah Institute",
      role: "Education",
      visible: false,
    },
    {
      quote: "He turned my rough ideas into a portfolio that feels like me. Every detail was thought through.",
      name: "Osman Al Ahnaf",
      role: "Personal portfolio",
      visible: false,
    },
  ],
};

export type SectionKey = keyof SiteContent;
export const SECTION_KEYS = Object.keys(DEFAULT_CONTENT) as SectionKey[];

const merge = <K extends SectionKey>(key: K, value: unknown): SiteContent[K] => {
  const def = DEFAULT_CONTENT[key];
  if (Array.isArray(def)) return (Array.isArray(value) ? value : def) as SiteContent[K];
  if (value && typeof value === "object") return { ...def, ...(value as object) } as SiteContent[K];
  return def;
};

export const fetchSiteContent = async (): Promise<SiteContent> => {
  const { data, error } = await supabase.from("site_content").select("key, value").in("key", SECTION_KEYS);
  if (error || !data) return DEFAULT_CONTENT;
  const out = { ...DEFAULT_CONTENT };
  for (const row of data) {
    const key = row.key as SectionKey;
    (out as Record<SectionKey, unknown>)[key] = merge(key, row.value);
  }
  return out;
};

let cache: Promise<SiteContent> | null = null;

const BN_CONTACT_LABELS: Record<string, string> = { Email: "ইমেইল", Location: "ঠিকানা" };

/** Applies the Bangla copy over the shared content. */
const toBangla = (c: SiteContent): SiteContent => ({
  ...c,
  hero: c.bn.hero,
  about: c.bn.about,
  stats: c.stats.map((s, i) => ({
    ...s,
    label: c.bn.statLabels[i] || s.label,
    suffix: s.suffix.replace(/years?/i, "বছর"),
  })),
  contact: {
    ...c.contact,
    ...c.bn.contact,
    items: c.contact.items.map((it) => ({ ...it, label: BN_CONTACT_LABELS[it.label] ?? it.label })),
  },
});

/** Site copy for public pages, in the page's language. Renders defaults first, then the saved content. */
export const useSiteContent = () => {
  const bn = langOf(useLocation().pathname) === "bn";
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  useEffect(() => {
    let alive = true;
    cache ??= fetchSiteContent();
    cache.then((c) => alive && setContent(c));
    return () => {
      alive = false;
    };
  }, []);
  return bn ? toBangla(content) : content;
};

export const saveSection = async <K extends SectionKey>(key: K, value: SiteContent[K]) => {
  cache = null;
  return supabase.from("site_content").upsert({ key, value: value as never });
};
