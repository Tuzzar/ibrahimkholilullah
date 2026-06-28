import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

type Row = { key: string; value: any };

const AdminContent = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [newKey, setNewKey] = useState("");

  const load = async () => {
    const { data } = await supabase.from("site_content").select("key, value").order("key");
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const save = async (r: Row) => {
    let parsed: any = r.value;
    if (typeof r.value === "string") {
      try {
        parsed = JSON.parse(r.value);
      } catch {
        parsed = r.value;
      }
    }
    const { error } = await supabase
      .from("site_content")
      .upsert({ key: r.key, value: parsed });
    if (error) toast.error(error.message);
    else toast.success("Saved");
  };

  const add = async () => {
    if (!newKey.trim()) return;
    const { error } = await supabase
      .from("site_content")
      .insert({ key: newKey.trim(), value: "" });
    if (error) toast.error(error.message);
    else {
      setNewKey("");
      load();
    }
  };

  const remove = async (key: string) => {
    if (!confirm(`Delete "${key}"?`)) return;
    await supabase.from("site_content").delete().eq("key", key);
    load();
  };

  return (
    <div className="max-w-4xl">
      <p className="text-[10px] tracking-[3px] uppercase text-gold">Editable</p>
      <h1 className="font-serif-display text-4xl font-light text-tx mt-2">Site Content</h1>
      <p className="text-txm mt-3 text-sm">
        Key/value editor for any text used on the site. Value can be plain text or JSON.
      </p>

      <div className="mt-8 flex gap-2">
        <input
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder="new.content.key"
          className="input flex-1"
        />
        <button
          onClick={add}
          className="flex items-center gap-2 px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
        >
          <Plus size={14} /> Add
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {rows.map((r, i) => (
          <div key={r.key} className="border border-border p-4">
            <div className="flex items-center justify-between mb-2">
              <code className="text-gold text-sm">{r.key}</code>
              <button onClick={() => remove(r.key)} className="text-txm hover:text-red-400">
                <Trash2 size={14} />
              </button>
            </div>
            <textarea
              value={typeof r.value === "string" ? r.value : JSON.stringify(r.value, null, 2)}
              onChange={(e) =>
                setRows((rs) => rs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))
              }
              rows={4}
              className="input font-mono text-sm"
            />
            <button
              onClick={() => save(r)}
              className="mt-2 px-4 py-2 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
            >
              Save
            </button>
          </div>
        ))}
        {rows.length === 0 && <p className="text-txm">No content entries yet.</p>}
      </div>
    </div>
  );
};

export default AdminContent;