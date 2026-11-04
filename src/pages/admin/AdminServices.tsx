import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { Card, CardHeader, Field, LangTabs, PageHeader, btn } from "@/components/admin/ui";
import { dict, type Dict } from "@/i18n/dict";
import { fetchOverrides, saveOverride } from "@/lib/overrides";

type Lang = "en" | "bn";
type Draft = {
  items: Dict["services"]["items"];
  faqs: Dict["services"]["faqs"];
  home: Dict["home"]["services"];
};

const defaults = (l: Lang): Draft => ({ items: dict[l].services.items, faqs: dict[l].services.faqs, home: dict[l].home.services });

const AdminServices = () => {
  const [lang, setLang] = useState<Lang>("en");
  const [draft, setDraft] = useState<Draft>(defaults("en"));
  const [saved, setSaved] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchOverrides(true).then((o) => {
      if (!alive) return;
      const d = { ...defaults(lang), ...o.services[lang] };
      setDraft(d);
      setSaved(JSON.stringify(d));
    });
    return () => {
      alive = false;
    };
  }, [lang]);

  // `saved` is empty until the first load finishes, which isn't an unsaved edit.
  const dirty = !!saved && JSON.stringify(draft) !== saved;

  const switchLang = (next: Lang) => {
    if (next === lang) return;
    if (dirty && !confirm("You have unsaved changes. Switch language and discard them?")) return;
    setSaved("");
    setLang(next);
  };

  const save = async () => {
    setBusy(true);
    const { error } = await saveOverride(`services_${lang}`, draft);
    setBusy(false);
    if (error) return toast.error(error.message);
    setSaved(JSON.stringify(draft));
    toast.success("Saved — live on the site now");
  };

  const reset = () => {
    if (confirm("Reset this language to the original text?")) setDraft(defaults(lang));
  };

  const setItem = (i: number, patch: Partial<Draft["items"][number]>) =>
    setDraft({ ...draft, items: draft.items.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setHome = (i: number, patch: Partial<Draft["home"][number]>) =>
    setDraft({ ...draft, home: draft.home.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setFaq = (i: number, patch: Partial<Draft["faqs"][number]>) =>
    setDraft({ ...draft, faqs: draft.faqs.map((x, j) => (j === i ? { ...x, ...patch } : x)) });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Services"
        description="The Services page, its FAQ, and the service cards on the homepage."
        actions={
          <>
            <LangTabs lang={lang} onChange={switchLang} />
            <button className={btn.ghost} onClick={reset}>
              <RotateCcw size={13} /> Reset
            </button>
            <button className={btn.primary} onClick={save} disabled={!dirty || busy}>
              <Save size={14} /> {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
            </button>
          </>
        }
      />

      <div className="space-y-6">
        <Card>
          <CardHeader title="Services page" hint="One “what's included” item per line." />
          <div className="grid lg:grid-cols-2 gap-3 p-5 md:p-6">
            {draft.items.map((s, i) => (
              <div key={i} className="rounded-xl border border-white/[0.07] p-4 space-y-3">
                <Field label={`Service ${i + 1}`}>
                  <input className="input" value={s.name} onChange={(e) => setItem(i, { name: e.target.value })} />
                </Field>
                <Field label="Description">
                  <textarea className="input" rows={3} value={s.desc} onChange={(e) => setItem(i, { desc: e.target.value })} />
                </Field>
                <Field label="What's included">
                  <textarea
                    className="input"
                    rows={4}
                    value={s.includes.join("\n")}
                    onChange={(e) => setItem(i, { includes: e.target.value.split("\n") })}
                  />
                </Field>
                <Field label="Ideal for">
                  <input className="input" value={s.ideal} onChange={(e) => setItem(i, { ideal: e.target.value })} />
                </Field>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Homepage service cards" />
          <div className="grid lg:grid-cols-2 gap-3 p-5 md:p-6">
            {draft.home.map((s, i) => (
              <div key={i} className="rounded-xl border border-white/[0.07] p-4 space-y-3">
                <Field label={`Card ${i + 1}`}>
                  <input className="input" value={s.name} onChange={(e) => setHome(i, { name: e.target.value })} />
                </Field>
                <Field label="Description">
                  <textarea className="input" rows={2} value={s.desc} onChange={(e) => setHome(i, { desc: e.target.value })} />
                </Field>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="FAQ"
            hint="Also shown to Google as FAQ results."
            actions={
              <button className={btn.ghost} onClick={() => setDraft({ ...draft, faqs: [...draft.faqs, { q: "", a: "" }] })}>
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="space-y-3 p-5 md:p-6">
            {draft.faqs.map((f, i) => (
              <div key={i} className="rounded-xl border border-white/[0.07] p-4 space-y-3">
                <div className="flex items-start gap-2">
                  <Field label="Question" className="flex-1">
                    <input className="input" value={f.q} onChange={(e) => setFaq(i, { q: e.target.value })} />
                  </Field>
                  <button
                    className={`${btn.danger} mt-6`}
                    aria-label="Delete question"
                    onClick={() => confirm("Delete this question?") && setDraft({ ...draft, faqs: draft.faqs.filter((_, j) => j !== i) })}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <Field label="Answer">
                  <textarea className="input" rows={3} value={f.a} onChange={(e) => setFaq(i, { a: e.target.value })} />
                </Field>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminServices;
