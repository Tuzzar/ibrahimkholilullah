import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardHeader, Field, PageHeader, btn } from "@/components/admin/ui";
import { DEFAULT_CONTENT, fetchSiteContent, saveSection, type SectionKey, type SiteContent } from "@/lib/siteContent";

const SECTIONS: { id: SectionKey; label: string }[] = [
  { id: "status", label: "Status" },
  { id: "hero", label: "Hero" },
  { id: "stats", label: "Stats" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Testimonials" },
  { id: "bn", label: "বাংলা" },
];

const AdminContent = () => {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [saved, setSaved] = useState<SiteContent>(DEFAULT_CONTENT);
  const [busy, setBusy] = useState<SectionKey | null>(null);

  useEffect(() => {
    fetchSiteContent().then((c) => {
      setContent(c);
      setSaved(c);
    });
  }, []);

  const dirty = (k: SectionKey) => JSON.stringify(content[k]) !== JSON.stringify(saved[k]);

  const save = async (k: SectionKey) => {
    setBusy(k);
    const { error } = await saveSection(k, content[k]);
    setBusy(null);
    if (error) return toast.error(error.message);
    setSaved((s) => ({ ...s, [k]: content[k] }));
    toast.success("Saved — live on the site now");
  };

  const set = <K extends SectionKey>(k: K, v: SiteContent[K]) => setContent((c) => ({ ...c, [k]: v }));

  const SaveBar = ({ k }: { k: SectionKey }) => (
    <div className="flex items-center justify-end gap-3 px-5 md:px-6 pb-5 md:pb-6">
      {dirty(k) && <span className="text-[12px] text-gold">Unsaved changes</span>}
      <button onClick={() => save(k)} disabled={!dirty(k) || busy === k} className={btn.primary}>
        <Save size={14} /> {busy === k ? "Saving…" : "Save"}
      </button>
    </div>
  );

  const { hero, stats, about, testimonials, status, bn } = content;

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Homepage"
        description="Edit the words on your homepage. Each section saves on its own and goes live instantly."
      />

      <div className="sticky top-16 lg:top-0 z-20 -mx-4 sm:mx-0 px-4 sm:px-0 py-3 mb-6 bg-[hsl(var(--background)/0.85)] backdrop-blur-xl">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 inline-flex items-center gap-2 h-9 px-4 rounded-full border border-white/10 text-[12px] text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-colors"
            >
              {s.label}
              {dirty(s.id) && <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))]" />}
            </a>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {/* STATUS */}
        <Card>
          <div id="status" className="scroll-mt-32" />
          <CardHeader title="Now building" hint="A small live status in the corner of the site (desktop). Example: “Inventory dashboard for an e-commerce brand”." />
          <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end p-5 md:p-6">
            <Field label="What are you working on?">
              <input className="input" value={status.text} maxLength={60} onChange={(e) => set("status", { ...status, text: e.target.value })} />
            </Field>
            <button
              onClick={() => set("status", { ...status, visible: !status.visible })}
              className={`inline-flex items-center gap-2 h-11 px-4 rounded-full text-[11px] tracking-[1.5px] uppercase cursor-pointer ${
                status.visible ? "bg-emerald-500/15 text-emerald-400" : "bg-white/[0.05] text-txf"
              }`}
            >
              {status.visible ? <Eye size={13} /> : <EyeOff size={13} />} {status.visible ? "Shown" : "Hidden"}
            </button>
          </div>
          <SaveBar k="status" />
        </Card>

        {/* HERO */}
        <Card>
          <div id="hero" className="scroll-mt-32" />
          <CardHeader title="Hero" hint="The first thing visitors see." />
          <div className="grid sm:grid-cols-2 gap-4 p-5 md:p-6">
            <Field label="First name">
              <input className="input" value={hero.firstName} onChange={(e) => set("hero", { ...hero, firstName: e.target.value })} />
            </Field>
            <Field label="Last name (gold)">
              <input className="input" value={hero.lastName} onChange={(e) => set("hero", { ...hero, lastName: e.target.value })} />
            </Field>
            <Field label="Small line above the name" className="sm:col-span-2">
              <input className="input" value={hero.eyebrow} onChange={(e) => set("hero", { ...hero, eyebrow: e.target.value })} />
            </Field>
            <Field label="Roles" hint="Press Enter to start a new line." className="sm:col-span-2">
              <textarea className="input" rows={2} value={hero.roles} onChange={(e) => set("hero", { ...hero, roles: e.target.value })} />
            </Field>
          </div>
          <SaveBar k="hero" />
        </Card>

        {/* STATS */}
        <Card>
          <div id="stats" className="scroll-mt-32" />
          <CardHeader title="Stats" hint="The four numbers under the hero. Keep them consistent with the rest of the site." />
          <div className="grid sm:grid-cols-2 gap-3 p-5 md:p-6">
            {stats.map((s, i) => {
              const upd = (patch: Partial<typeof s>) => set("stats", stats.map((x, j) => (j === i ? { ...x, ...patch } : x)));
              return (
                <div key={i} className="rounded-xl border border-white/[0.07] p-4 grid grid-cols-[1fr_1fr] gap-3">
                  <p className="col-span-2 font-serif-display text-3xl text-gold leading-none">
                    {s.value}
                    <span className="text-xl">{s.suffix}</span>
                  </p>
                  <Field label="Number">
                    <input type="number" min={0} className="input" value={s.value} onChange={(e) => upd({ value: Number(e.target.value) })} />
                  </Field>
                  <Field label="After number">
                    <input className="input" value={s.suffix} onChange={(e) => upd({ suffix: e.target.value })} />
                  </Field>
                  <Field label="Label" className="col-span-2">
                    <input className="input" value={s.label} onChange={(e) => upd({ label: e.target.value })} />
                  </Field>
                </div>
              );
            })}
          </div>
          <SaveBar k="stats" />
        </Card>

        {/* ABOUT */}
        <Card>
          <div id="about" className="scroll-mt-32" />
          <CardHeader title="About" hint="The short introduction on the homepage." />
          <div className="grid sm:grid-cols-2 gap-4 p-5 md:p-6">
            <Field label="Heading">
              <input className="input" value={about.heading} onChange={(e) => set("about", { ...about, heading: e.target.value })} />
            </Field>
            <Field label="Heading — gold italic part">
              <input className="input" value={about.headingAccent} onChange={(e) => set("about", { ...about, headingAccent: e.target.value })} />
            </Field>
            <Field label="Paragraph 1" className="sm:col-span-2">
              <textarea className="input" rows={4} value={about.p1} onChange={(e) => set("about", { ...about, p1: e.target.value })} />
            </Field>
            <Field label="Paragraph 2" className="sm:col-span-2">
              <textarea className="input" rows={4} value={about.p2} onChange={(e) => set("about", { ...about, p2: e.target.value })} />
            </Field>
          </div>
          <SaveBar k="about" />
        </Card>

        {/* TESTIMONIALS */}
        <Card>
          <div id="testimonials" className="scroll-mt-32" />
          <CardHeader
            title="Testimonials"
            hint="Only reviews switched to “Shown” appear on the site. Use your clients' real words."
            actions={
              <button
                className={btn.ghost}
                onClick={() => set("testimonials", [...testimonials, { quote: "", name: "", role: "", visible: false }])}
              >
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="space-y-3 p-5 md:p-6">
            {testimonials.map((t, i) => {
              const upd = (patch: Partial<typeof t>) =>
                set("testimonials", testimonials.map((x, j) => (j === i ? { ...x, ...patch } : x)));
              const move = (d: number) => {
                const arr = [...testimonials];
                const [it] = arr.splice(i, 1);
                arr.splice(i + d, 0, it);
                set("testimonials", arr);
              };
              return (
                <div key={i} className={`rounded-xl border p-4 ${t.visible ? "border-[hsl(var(--gold)/0.35)] bg-[hsl(var(--gold)/0.04)]" : "border-white/[0.07]"}`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <button
                      onClick={() => upd({ visible: !t.visible })}
                      className={`inline-flex items-center gap-2 h-8 px-3 rounded-full text-[11px] tracking-[1.5px] uppercase cursor-pointer ${
                        t.visible ? "bg-emerald-500/15 text-emerald-400" : "bg-white/[0.05] text-txf"
                      }`}
                    >
                      {t.visible ? <Eye size={13} /> : <EyeOff size={13} />} {t.visible ? "Shown" : "Hidden"}
                    </button>
                    <div className="flex items-center">
                      <button className={btn.icon} disabled={i === 0} onClick={() => move(-1)} aria-label="Move up">
                        <ArrowUp size={15} />
                      </button>
                      <button className={btn.icon} disabled={i === testimonials.length - 1} onClick={() => move(1)} aria-label="Move down">
                        <ArrowDown size={15} />
                      </button>
                      <button
                        className={btn.danger}
                        aria-label="Delete"
                        onClick={() => confirm("Delete this testimonial?") && set("testimonials", testimonials.filter((_, j) => j !== i))}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="Quote" className="sm:col-span-2">
                      <textarea className="input" rows={3} value={t.quote} onChange={(e) => upd({ quote: e.target.value })} />
                    </Field>
                    <Field label="Client name">
                      <input className="input" value={t.name} onChange={(e) => upd({ name: e.target.value })} />
                    </Field>
                    <Field label="Role / company">
                      <input className="input" value={t.role} onChange={(e) => upd({ role: e.target.value })} />
                    </Field>
                  </div>
                </div>
              );
            })}
            {testimonials.length === 0 && <p className="text-[13px] text-txf text-center py-6">No testimonials yet.</p>}
          </div>
          <SaveBar k="testimonials" />
        </Card>

        {/* BANGLA */}
        <Card>
          <div id="bn" className="scroll-mt-32" />
          <CardHeader title="বাংলা পেজের লেখা" hint="/bn পেজে যা দেখাবে। সংখ্যা, লিংক আর রিভিউ ইংরেজি অংশ থেকেই আসে।" />
          <div className="grid sm:grid-cols-2 gap-4 p-5 md:p-6">
            <Field label="নাম (প্রথম অংশ)">
              <input className="input" value={bn.hero.firstName} onChange={(e) => set("bn", { ...bn, hero: { ...bn.hero, firstName: e.target.value } })} />
            </Field>
            <Field label="নাম (সোনালি অংশ)">
              <input className="input" value={bn.hero.lastName} onChange={(e) => set("bn", { ...bn, hero: { ...bn.hero, lastName: e.target.value } })} />
            </Field>
            <Field label="নামের উপরের লাইন" className="sm:col-span-2">
              <input className="input" value={bn.hero.eyebrow} onChange={(e) => set("bn", { ...bn, hero: { ...bn.hero, eyebrow: e.target.value } })} />
            </Field>
            <Field label="Roles" hint="নতুন লাইনের জন্য Enter চাপুন।" className="sm:col-span-2">
              <textarea className="input" rows={2} value={bn.hero.roles} onChange={(e) => set("bn", { ...bn, hero: { ...bn.hero, roles: e.target.value } })} />
            </Field>
            {bn.statLabels.map((l, i) => (
              <Field key={i} label={`Stat ${i + 1}-এর লেবেল`}>
                <input className="input" value={l} onChange={(e) => set("bn", { ...bn, statLabels: bn.statLabels.map((x, j) => (j === i ? e.target.value : x)) })} />
              </Field>
            ))}
            <Field label="About শিরোনাম">
              <input className="input" value={bn.about.heading} onChange={(e) => set("bn", { ...bn, about: { ...bn.about, heading: e.target.value } })} />
            </Field>
            <Field label="About শিরোনাম (সোনালি অংশ)">
              <input className="input" value={bn.about.headingAccent} onChange={(e) => set("bn", { ...bn, about: { ...bn.about, headingAccent: e.target.value } })} />
            </Field>
            <Field label="About অনুচ্ছেদ ১" className="sm:col-span-2">
              <textarea className="input" rows={4} value={bn.about.p1} onChange={(e) => set("bn", { ...bn, about: { ...bn.about, p1: e.target.value } })} />
            </Field>
            <Field label="About অনুচ্ছেদ ২" className="sm:col-span-2">
              <textarea className="input" rows={4} value={bn.about.p2} onChange={(e) => set("bn", { ...bn, about: { ...bn.about, p2: e.target.value } })} />
            </Field>
            <Field label="Availability">
              <input className="input" value={bn.contact.availability} onChange={(e) => set("bn", { ...bn, contact: { ...bn.contact, availability: e.target.value } })} />
            </Field>
            <Field label="যোগাযোগ কার্ডের বাটন">
              <input className="input" value={bn.contact.buttonLabel} onChange={(e) => set("bn", { ...bn, contact: { ...bn.contact, buttonLabel: e.target.value } })} />
            </Field>
            <Field label="যোগাযোগ কার্ডের শিরোনাম" className="sm:col-span-2">
              <input className="input" value={bn.contact.cardTitle} onChange={(e) => set("bn", { ...bn, contact: { ...bn.contact, cardTitle: e.target.value } })} />
            </Field>
            <Field label="যোগাযোগ কার্ডের লেখা" className="sm:col-span-2">
              <textarea className="input" rows={3} value={bn.contact.cardText} onChange={(e) => set("bn", { ...bn, contact: { ...bn.contact, cardText: e.target.value } })} />
            </Field>
          </div>
          <SaveBar k="bn" />
        </Card>

        <AdvancedEditor />
      </div>
    </div>
  );
};

/** Raw key/value rows that aren't one of the sections above. */
const AdvancedEditor = () => {
  const [rows, setRows] = useState<{ key: string; value: string }[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    supabase
      .from("site_content")
      .select("key, value")
      .order("key")
      .then(({ data }) => setRows((data ?? []).map((r) => ({ key: r.key, value: JSON.stringify(r.value, null, 2) }))));
  }, [open]);

  const save = async (key: string, value: string) => {
    let parsed: unknown = value;
    try {
      parsed = JSON.parse(value);
    } catch {
      /* plain text */
    }
    const { error } = await supabase.from("site_content").upsert({ key, value: parsed as never });
    if (error) toast.error(error.message);
    else toast.success("Saved");
  };

  return (
    <Card>
      <button onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer">
        <span>
          <span className="font-serif-display text-2xl text-tx block">Advanced</span>
          <span className="text-[13px] text-txf">Raw JSON for every saved section. Only for troubleshooting.</span>
        </span>
        <span className="text-gold text-xl">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="space-y-3 px-5 md:px-6 pb-6">
          {rows.map((r, i) => (
            <div key={r.key} className="rounded-xl border border-white/[0.07] p-4">
              <code className="text-gold text-[13px]">{r.key}</code>
              <textarea
                rows={5}
                className="input font-mono text-[12px] mt-2"
                value={r.value}
                onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))}
              />
              <button onClick={() => save(r.key, r.value)} className={`${btn.ghost} mt-2`}>
                <Save size={13} /> Save
              </button>
            </div>
          ))}
          {rows.length === 0 && <p className="text-[13px] text-txf">Nothing saved yet — the site is using its default text.</p>}
        </div>
      )}
    </Card>
  );
};

export default AdminContent;
