import { useCallback, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { dict } from "./dict";

export type Lang = "en" | "bn";

const SITE = "https://ibrahimkholilullah.com";

export const langOf = (pathname: string): Lang => (pathname === "/bn" || pathname.startsWith("/bn/") ? "bn" : "en");

/** "/bn/about" → "/about" */
export const stripLang = (pathname: string) => (langOf(pathname) === "bn" ? pathname.slice(3) || "/" : pathname);

/** "/about" + "bn" → "/bn/about" */
export const localize = (path: string, lang: Lang) => {
  if (lang === "en") return path;
  if (path === "/") return "/bn";
  if (path.startsWith("/#")) return `/bn${path.slice(1)}`;
  return `/bn${path}`;
};

export const useI18n = () => {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const to = useCallback((path: string) => localize(path, lang), [lang]);
  const switchTo = useMemo(() => localize(stripLang(pathname), lang === "bn" ? "en" : "bn"), [pathname, lang]);
  return { lang, t: dict[lang], to, switchTo, dateLocale: lang === "bn" ? "bn-BD" : "en-GB" };
};

type SeoProps = {
  title: string;
  description: string;
  /** Path without the language prefix, e.g. "/about". */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Page exists in one language only (blog posts): canonical stays on this path, no alternates. */
  single?: boolean;
  children?: React.ReactNode;
};

/** Title, description, canonical, hreflang and <html lang> for a public page. */
export const Seo = ({ title, description, path, ogTitle, ogDescription, single, children }: SeoProps) => {
  const { lang } = useI18n();
  const url = (p: string) => `${SITE}${p === "/" ? "/" : p}`;
  const self = single ? url(path) : url(localize(path, lang));
  return (
    <Helmet>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={self} />
      {!single && <link rel="alternate" hrefLang="en" href={url(path)} />}
      {!single && <link rel="alternate" hrefLang="bn" href={url(localize(path, "bn"))} />}
      {!single && <link rel="alternate" hrefLang="x-default" href={url(path)} />}
      <meta property="og:url" content={self} />
      <meta property="og:title" content={ogTitle ?? title} />
      <meta property="og:description" content={ogDescription ?? description} />
      <meta property="og:locale" content={lang === "bn" ? "bn_BD" : "en_US"} />
      {children}
    </Helmet>
  );
};
