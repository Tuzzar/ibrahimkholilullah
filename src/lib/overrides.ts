import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { CaseStudy } from "@/data/caseStudies";
import type { Dict } from "@/i18n/dict";
import type { Lang } from "@/i18n";

/**
 * Admin edits to copy that normally lives in code (Services page, homepage
 * service cards, case studies). Saved in `site_content`, one row per language;
 * anything not saved falls back to the text in the code.
 */

export type ServicesOverride = Partial<{
  items: Dict["services"]["items"];
  faqs: Dict["services"]["faqs"];
  home: Dict["home"]["services"];
}>;
export type CaseEdit = Partial<Pick<CaseStudy, "year" | "tagline" | "overview" | "challenge" | "approach" | "features" | "role" | "results">>;
export type CasesOverride = Record<string, CaseEdit>;

type Overrides = { services: Record<Lang, ServicesOverride>; cases: Record<Lang, CasesOverride> };

const EMPTY: Overrides = { services: { en: {}, bn: {} }, cases: { en: {}, bn: {} } };
const KEYS = ["services_en", "services_bn", "cases_en", "cases_bn"];

let cache: Promise<Overrides> | null = null;

export const fetchOverrides = (fresh = false): Promise<Overrides> => {
  if (cache && !fresh) return cache;
  cache = (async () => {
    const { data, error } = await supabase.from("site_content").select("key, value").in("key", KEYS);
    if (error || !data) return EMPTY;
    const get = (k: string) => (data.find((r) => r.key === k)?.value ?? {}) as object;
    return {
      services: { en: get("services_en"), bn: get("services_bn") },
      cases: { en: get("cases_en"), bn: get("cases_bn") },
    } as Overrides;
  })();
  return cache;
};

export const saveOverride = async (key: `${"services" | "cases"}_${Lang}`, value: object) => {
  const res = await supabase.from("site_content").upsert({ key, value: value as never });
  cache = null;
  return res;
};

export const useOverrides = () => {
  const [o, setO] = useState<Overrides>(EMPTY);
  useEffect(() => {
    let alive = true;
    fetchOverrides().then((v) => alive && setO(v));
    return () => {
      alive = false;
    };
  }, []);
  return o;
};
