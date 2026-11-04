import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { Card, CardHeader, Field, LangTabs, PageHeader, btn } from "@/components/admin/ui";
import { caseStudies, localizedCaseStudy, type CaseStudy } from "@/data/caseStudies";
import { fetchOverrides, saveOverride, type CasesOverride } from "@/lib/overrides";

type Lang = "en" | "bn";

const AdminCaseStudies = () => {
  const [lang, setLang] = useState<Lang>("en");
  const [slug, setSlug] = useState(caseStudies[0].slug);
  const [edits, setEdits] = useState<CasesOverride>({});
  const [saved, setSaved] = useState("{}");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchOverrides(true).then((o) => {
      if (!alive) return;
      setEdits(o.cases[lang]);
      setSaved(JSON.stringify(o.cases[lang]));
    });
    return () => {
      alive = false;
    };
  }, [lang]);

  const base = useMemo(() => localizedCaseStudy(caseStudies.find((c) => c.slug === slug)!, lang), [slug, lang]);
  const cs: CaseStudy = { ...base, ...edits[slug] };
  const dirty = JSON.stringify(edits) !== saved;

  const switchLang = (next: Lang) => {
    if (next === lang) return;
    if (dirty && !confirm("You have unsaved changes. Switch language and discard them?")) return;
    setLang(next);
  };

  const set = (patch: Partial<CaseStudy>) => setEdits({ ...edits, [slug]: { ...edits[slug], ...patch } });

  const save = async () => {
    setBusy(true);
    const { error } = await saveOverride(`cases_${lang}`, edits);
    setBusy(false);
    if (error) return toast.error(error.message);
    setSaved(JSON.stringify(edits));
    toast.success("Saved — live on the site now");
  };

  const reset = () => {
    if (!confirm(`Reset ${cs.title} to the original text?`)) return;
    const next = { ...edits };
    delete next[slug];
    setEdits(next);
  };

  const lines = (v: string) => v.split("\n");

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Case Studies"
        description="Edit the story behind each project. Add real results whenever you have them."
        actions={
          <>
            <LangTabs lang={lang} onChange={switchLang} />
            <button className={btn.primary} onClick={save} disabled={!dirty || busy}>
              <Save size={14} /> {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
            </button>
          </>
        }
      />

      <div className="grid lg:grid-cols-[240px_1fr] gap-6 items-start">
        <ul className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar list-none lg:sticky lg:top-6">
          {caseStudies.map((c) => {
            const hasResults = !!(edits[c.slug]?.results ?? c.results).filter(Boolean).length;
            return (
              <li key={c.slug} className="shrink-0">
                <button
                  onClick={() => setSlug(c.slug)}
                  className={`w-full text-left px-4 h-11 rounded-xl text-[13px] whitespace-nowrap flex items-center justify-between gap-3 cursor-pointer border transition-colors ${
                    slug === c.slug ? "border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.1)] text-tx" : "border-transparent text-txm hover:bg-white/[0.04]"
                  }`}
                >
                  {c.title}
                  {edits[c.slug] && <span title="Edited" className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))]" />}
                  {!hasResults && <span className="sr-only">No results yet</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="space-y-6 min-w-0">
          <Card>
            <CardHeader
              title={cs.title}
              actions={
                <div className="flex gap-1">
                  <a className={btn.icon} href={`${lang === "bn" ? "/bn" : ""}/projects/${cs.slug}`} target="_blank" rel="noopener noreferrer" aria-label="Open page">
                    <ExternalLink size={15} />
                  </a>
                  <button className={btn.icon} onClick={reset} aria-label="Reset to original" title="Reset to original">
                    <RotateCcw size={15} />
                  </button>
                </div>
              }
            />
            <div className="grid sm:grid-cols-[1fr_120px] gap-4 p-5 md:p-6">
              <Field label="One-line summary">
                <input className="input" value={cs.tagline} onChange={(e) => set({ tagline: e.target.value })} />
              </Field>
              <Field label="Year">
                <input className="input" value={cs.year} onChange={(e) => set({ year: e.target.value })} />
              </Field>
              <Field label="Overview" className="sm:col-span-2">
                <textarea className="input" rows={4} value={cs.overview} onChange={(e) => set({ overview: e.target.value })} />
              </Field>
              <Field label="The challenge" className="sm:col-span-2">
                <textarea className="input" rows={4} value={cs.challenge} onChange={(e) => set({ challenge: e.target.value })} />
              </Field>
              <Field label="The approach" hint="One step per line." className="sm:col-span-2">
                <textarea className="input" rows={6} value={cs.approach.join("\n")} onChange={(e) => set({ approach: lines(e.target.value) })} />
              </Field>
              <Field label="My role" hint="One per line." className="sm:col-span-2">
                <textarea className="input" rows={3} value={cs.role.join("\n")} onChange={(e) => set({ role: lines(e.target.value) })} />
              </Field>
            </div>
          </Card>

          <Card className="border-[hsl(var(--gold)/0.3)]">
            <CardHeader title="Results" hint="Real, measurable outcomes only, e.g. “Orders doubled in 3 months”. One per line. Leave empty to hide this section." />
            <div className="p-5 md:p-6">
              <textarea
                className="input"
                rows={4}
                value={cs.results.join("\n")}
                onChange={(e) => set({ results: lines(e.target.value) })}
              />
            </div>
          </Card>

          <Card>
            <CardHeader
              title="What was built"
              actions={
                <button className={btn.ghost} onClick={() => set({ features: [...cs.features, { t: "", d: "" }] })}>
                  <Plus size={14} /> Add
                </button>
              }
            />
            <div className="space-y-3 p-5 md:p-6">
              {cs.features.map((f, i) => (
                <div key={i} className="rounded-xl border border-white/[0.07] p-4 grid sm:grid-cols-[200px_1fr_auto] gap-3 items-start">
                  <Field label="Title">
                    <input className="input" value={f.t} onChange={(e) => set({ features: cs.features.map((x, j) => (j === i ? { ...x, t: e.target.value } : x)) })} />
                  </Field>
                  <Field label="Description">
                    <input className="input" value={f.d} onChange={(e) => set({ features: cs.features.map((x, j) => (j === i ? { ...x, d: e.target.value } : x)) })} />
                  </Field>
                  <button className={`${btn.danger} sm:mt-6`} aria-label="Delete" onClick={() => set({ features: cs.features.filter((_, j) => j !== i) })}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminCaseStudies;
