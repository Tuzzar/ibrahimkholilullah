import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { Card, CardHeader, Field, PageHeader, btn } from "@/components/admin/ui";
import { DEFAULT_CONTENT, fetchSiteContent, saveSection, type SiteContent } from "@/lib/siteContent";

type Contact = SiteContent["contact"];

const AdminContact = () => {
  const [c, setC] = useState<Contact>(DEFAULT_CONTENT.contact);
  const [saved, setSaved] = useState<Contact>(DEFAULT_CONTENT.contact);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchSiteContent().then((s) => {
      setC(s.contact);
      setSaved(s.contact);
    });
  }, []);

  const dirty = JSON.stringify(c) !== JSON.stringify(saved);

  const save = async () => {
    setBusy(true);
    const { error } = await saveSection("contact", c);
    setBusy(false);
    if (error) return toast.error(error.message);
    setSaved(c);
    toast.success("Saved — live on the site now");
  };

  const setItem = (i: number, patch: Partial<Contact["items"][number]>) =>
    setC({ ...c, items: c.items.map((x, j) => (j === i ? { ...x, ...patch } : x)) });

  const move = (i: number, d: number) => {
    const items = [...c.items];
    const [it] = items.splice(i, 1);
    items.splice(i + d, 0, it);
    setC({ ...c, items });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Contact"
        description="The contact list and the “Ready to work together?” card at the bottom of your homepage."
        actions={
          <button onClick={save} disabled={!dirty || busy} className={btn.primary}>
            <Save size={14} /> {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
          </button>
        }
      />

      <div className="grid xl:grid-cols-[1.6fr_1fr] gap-6 items-start">
        <Card>
          <CardHeader
            title="Contact list"
            hint="Leave the link empty for plain text (e.g. Location)."
            actions={
              <button className={btn.ghost} onClick={() => setC({ ...c, items: [...c.items, { label: "", value: "", href: "" }] })}>
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="space-y-3 p-5 md:p-6">
            {c.items.map((it, i) => (
              <div key={i} className="rounded-xl border border-white/[0.07] p-4">
                <div className="grid sm:grid-cols-[140px_1fr] gap-3">
                  <Field label="Label">
                    <input className="input" value={it.label} onChange={(e) => setItem(i, { label: e.target.value })} />
                  </Field>
                  <Field label="Shown text">
                    <input className="input" value={it.value} onChange={(e) => setItem(i, { value: e.target.value })} />
                  </Field>
                  <Field label="Link" className="sm:col-span-2">
                    <input
                      className="input"
                      placeholder="https://…  ·  mailto:…  ·  empty for none"
                      value={it.href}
                      onChange={(e) => setItem(i, { href: e.target.value })}
                    />
                  </Field>
                </div>
                <div className="flex justify-end mt-2">
                  <button className={btn.icon} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">
                    <ArrowUp size={15} />
                  </button>
                  <button className={btn.icon} disabled={i === c.items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">
                    <ArrowDown size={15} />
                  </button>
                  <button
                    className={btn.danger}
                    aria-label="Delete"
                    onClick={() => confirm(`Remove “${it.label || "this row"}”?`) && setC({ ...c, items: c.items.filter((_, j) => j !== i) })}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Availability" hint="Shown in green at the end of the list." />
            <div className="p-5 md:p-6">
              <input className="input" value={c.availability} onChange={(e) => setC({ ...c, availability: e.target.value })} />
            </div>
          </Card>
          <Card>
            <CardHeader title="Call-to-action card" />
            <div className="space-y-4 p-5 md:p-6">
              <Field label="Title">
                <input className="input" value={c.cardTitle} onChange={(e) => setC({ ...c, cardTitle: e.target.value })} />
              </Field>
              <Field label="Text">
                <textarea className="input" rows={4} value={c.cardText} onChange={(e) => setC({ ...c, cardText: e.target.value })} />
              </Field>
              <Field label="Button">
                <input className="input" value={c.buttonLabel} onChange={(e) => setC({ ...c, buttonLabel: e.target.value })} />
              </Field>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
