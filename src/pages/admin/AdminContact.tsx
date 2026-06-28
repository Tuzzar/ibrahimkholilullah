import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

type Row = {
  id: string;
  label: string;
  value: string;
  href: string | null;
  type: string;
  order_index: number;
};

const AdminContact = () => {
  const [rows, setRows] = useState<Row[]>([]);

  const load = async () => {
    const { data } = await supabase.from("contact_info").select("*").order("order_index");
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const update = (id: string, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const save = async (r: Row) => {
    const { error } = await supabase
      .from("contact_info")
      .update({
        label: r.label,
        value: r.value,
        href: r.href || null,
        type: r.type,
        order_index: r.order_index,
      })
      .eq("id", r.id);
    if (error) toast.error(error.message);
    else toast.success("Saved");
  };

  const add = async () => {
    const { error } = await supabase
      .from("contact_info")
      .insert({ label: "New", value: "", type: "text", order_index: rows.length + 1 });
    if (error) toast.error(error.message);
    else load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this row?")) return;
    await supabase.from("contact_info").delete().eq("id", id);
    load();
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[3px] uppercase text-gold">Public</p>
          <h1 className="font-serif-display text-4xl font-light text-tx mt-2">Contact Info</h1>
        </div>
        <button
          onClick={add}
          className="flex items-center gap-2 px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
        >
          <Plus size={14} /> Add Row
        </button>
      </div>

      <div className="mt-10 space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="border border-border p-4 grid md:grid-cols-12 gap-3 items-end">
            <Mini label="Order" cls="md:col-span-1">
              <input
                type="number"
                value={r.order_index}
                onChange={(e) => update(r.id, { order_index: Number(e.target.value) })}
                className="input"
              />
            </Mini>
            <Mini label="Label" cls="md:col-span-2">
              <input value={r.label} onChange={(e) => update(r.id, { label: e.target.value })} className="input" />
            </Mini>
            <Mini label="Value" cls="md:col-span-3">
              <input value={r.value} onChange={(e) => update(r.id, { value: e.target.value })} className="input" />
            </Mini>
            <Mini label="Link (optional)" cls="md:col-span-4">
              <input
                value={r.href ?? ""}
                onChange={(e) => update(r.id, { href: e.target.value })}
                className="input"
              />
            </Mini>
            <div className="md:col-span-2 flex gap-2">
              <button
                onClick={() => save(r)}
                className="flex-1 py-2 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
              >
                Save
              </button>
              <button onClick={() => remove(r.id)} className="text-txm hover:text-red-400">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Mini = ({ label, cls, children }: { label: string; cls?: string; children: React.ReactNode }) => (
  <div className={cls}>
    <label className="text-[9px] tracking-[2px] uppercase text-txf">{label}</label>
    <div className="mt-1">{children}</div>
  </div>
);

export default AdminContact;