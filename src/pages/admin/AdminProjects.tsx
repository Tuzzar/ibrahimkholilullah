import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2, Save, Upload } from "lucide-react";
import { PageHeader, btn } from "@/components/admin/ui";

type Project = {
  id: string;
  title: string;
  category: string;
  cover: string;
  aspect: string;
  live_url: string | null;
  case_study_url: string | null;
  order_index: number;
  published: boolean;
};

const DEFAULT_CATEGORIES = ["E-commerce", "Institute", "Portfolio", "Agency"];

const getInitialCustomCategories = (): string[] => {
  try {
    const saved = localStorage.getItem("custom_project_categories");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
};

const empty: Omit<Project, "id"> = {
  title: "",
  category: "E-commerce",
  cover: "",
  aspect: "tall",
  live_url: "",
  case_study_url: "",
  order_index: 0,
  published: true,
};

const AdminProjects = () => {
  const [items, setItems] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [uploading, setUploading] = useState(false);
  const [customCategories, setCustomCategories] = useState<string[]>(getInitialCustomCategories);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState("");

  const load = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("order_index", { ascending: true });
    if (error) toast.error(error.message);
    else setItems((data as Project[]) ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const allCategories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    items.forEach((p) => {
      if (p.category?.trim()) set.add(p.category.trim());
    });
    customCategories.forEach((c) => {
      if (c?.trim()) set.add(c.trim());
    });
    if (editing?.category?.trim()) {
      set.add(editing.category.trim());
    }
    return Array.from(set);
  }, [items, customCategories, editing?.category]);

  const handleAddCategory = () => {
    const trimmed = newCategoryInput.trim();
    if (!trimmed) {
      toast.error("Please enter a category name");
      return;
    }
    const existing = allCategories.find((c) => c.toLowerCase() === trimmed.toLowerCase());
    const finalCategory = existing || trimmed;

    if (!existing) {
      const updated = [...customCategories, trimmed];
      setCustomCategories(updated);
      try {
        localStorage.setItem("custom_project_categories", JSON.stringify(updated));
      } catch {
        // ignore
      }
    }

    setEditing((prev) => (prev ? { ...prev, category: finalCategory } : prev));
    setNewCategoryInput("");
    setIsAddingCategory(false);
    toast.success(`Category "${finalCategory}" added`);
  };

  const closeEditor = () => {
    setEditing(null);
    setIsAddingCategory(false);
    setNewCategoryInput("");
  };

  const save = async () => {
    if (!editing?.title || !editing?.cover) {
      toast.error("Title and cover image required");
      return;
    }
    const payload = {
      title: editing.title,
      category: editing.category ?? "E-commerce",
      cover: editing.cover,
      aspect: editing.aspect ?? "tall",
      live_url: editing.live_url || null,
      case_study_url: editing.case_study_url || null,
      order_index: editing.order_index ?? items.length + 1,
      published: editing.published ?? true,
    };
    const { error } = editing.id
      ? await supabase.from("projects").update(payload).eq("id", editing.id)
      : await supabase.from("projects").insert(payload);
    if (error) toast.error(error.message);
    else {
      toast.success("Saved");
      closeEditor();
      load();
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const { data, error } = await supabase.from("projects").delete().eq("id", id).select("id");
    if (error) toast.error(error.message);
    else if (!data?.length) toast.error("Not deleted — your account may not have permission.");
    else {
      toast.success("Deleted");
      load();
    }
  };

  const upload = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const name = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from("project-covers").upload(name, file);
      if (error) throw error;
      const { data } = supabase.storage.from("project-covers").getPublicUrl(name);
      setEditing((p) => ({ ...(p ?? empty), cover: data.publicUrl }));
      toast.success("Image uploaded");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Projects"
        description="Your portfolio. The order here is the order on the homepage and Projects page."
        actions={
          <button onClick={() => setEditing(empty)} className={btn.primary}>
            <Plus size={14} /> New project
          </button>
        }
      />

      <div className="space-y-3">
        {items.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3 hover:border-[hsl(var(--gold))]/40 transition-colors"
          >
            <img src={p.cover} alt="" className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-tx truncate">{p.title}</p>
              <p className="text-[11px] tracking-[2px] uppercase text-txm mt-1">
                {p.category} · {p.aspect} · #{p.order_index} {p.published ? "" : "· DRAFT"}
              </p>
            </div>
            <button onClick={() => setEditing(p)} className="text-[11px] tracking-[2px] uppercase text-txm hover:text-gold">
              Edit
            </button>
            <button onClick={() => remove(p.id)} className="text-txm hover:text-red-400">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {items.length === 0 && <p className="text-txm">No projects yet.</p>}
      </div>

      {editing && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-6 overflow-y-auto overscroll-contain"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          onClick={closeEditor}
        >
          <div
            className="bg-[hsl(0_0%_7%)] border border-white/10 rounded-2xl shadow-2xl max-w-xl w-full p-8 my-auto max-h-[85vh] overflow-y-auto overscroll-contain"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-serif-display text-2xl text-tx mb-6">
              {editing.id ? "Edit project" : "New project"}
            </h2>
            <div className="space-y-4">
              <Field label="Title">
                <input
                  value={editing.title ?? ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Category">
                {!isAddingCategory ? (
                  <div className="flex gap-2">
                    <select
                      value={editing.category ?? "E-commerce"}
                      onChange={(e) => {
                        if (e.target.value === "__NEW__") {
                          setIsAddingCategory(true);
                        } else {
                          setEditing({ ...editing, category: e.target.value });
                        }
                      }}
                      className="input flex-1"
                    >
                      {allCategories.map((c) => (
                        <option key={c} value={c} className="bg-background text-tx">
                          {c}
                        </option>
                      ))}
                      <option value="__NEW__" className="bg-background text-gold font-medium">
                        + Add New Category...
                      </option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setIsAddingCategory(true)}
                      className="px-3.5 py-2 border border-border hover:border-[hsl(var(--gold))] hover:text-gold text-[11px] tracking-[1.5px] uppercase text-txm whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer"
                      title="Add a new category"
                    >
                      <Plus size={12} /> New
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 p-3 border border-[hsl(var(--gold))]/40 bg-white/[0.02]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] tracking-[2px] uppercase text-gold">
                        New Category
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingCategory(false);
                          setNewCategoryInput("");
                        }}
                        className="text-txf hover:text-tx text-xs cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        autoFocus
                        placeholder="e.g. Real Estate, Restaurant, Branding"
                        value={newCategoryInput}
                        onChange={(e) => setNewCategoryInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddCategory();
                          } else if (e.key === "Escape") {
                            setIsAddingCategory(false);
                            setNewCategoryInput("");
                          }
                        }}
                        className="input flex-1"
                      />
                      <button
                        type="button"
                        onClick={handleAddCategory}
                        className="px-4 py-2 border border-[hsl(var(--gold))] bg-[hsl(var(--gold))] text-background hover:bg-transparent hover:text-gold text-[11px] tracking-[2px] uppercase font-semibold transition-all cursor-pointer"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingCategory(false);
                          setNewCategoryInput("");
                        }}
                        className="px-3 py-2 border border-border hover:border-txm text-[11px] tracking-[1px] uppercase text-txm cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                    <p className="text-[11px] text-txf">
                      Type the category name and click Add (or press Enter).
                    </p>
                  </div>
                )}
              </Field>
              <Field label="Aspect (visual size)">
                <select
                  value={editing.aspect ?? "tall"}
                  onChange={(e) => setEditing({ ...editing, aspect: e.target.value })}
                  className="input"
                >
                  {["tall", "short", "wide"].map((c) => (
                    <option key={c} value={c} className="bg-background">
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Cover image URL">
                <input
                  value={editing.cover ?? ""}
                  onChange={(e) => setEditing({ ...editing, cover: e.target.value })}
                  className="input"
                />
                <label className="mt-2 flex items-center gap-2 text-[11px] tracking-[2px] uppercase text-txm cursor-pointer hover:text-gold w-fit">
                  <Upload size={12} />
                  {uploading ? "Uploading…" : "or upload file"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
                  />
                </label>
                {editing.cover && <img src={editing.cover} alt="" className="mt-3 max-h-40" />}
              </Field>
              <Field label="Live URL (optional)">
                <input
                  value={editing.live_url ?? ""}
                  onChange={(e) => setEditing({ ...editing, live_url: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Case study URL (optional)">
                <input
                  value={editing.case_study_url ?? ""}
                  onChange={(e) => setEditing({ ...editing, case_study_url: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Order (lower = first)">
                <input
                  type="number"
                  value={editing.order_index ?? 0}
                  onChange={(e) => setEditing({ ...editing, order_index: Number(e.target.value) })}
                  className="input"
                />
              </Field>
              <label className="flex items-center gap-2 text-[11px] tracking-[2px] uppercase text-txm">
                <input
                  type="checkbox"
                  checked={editing.published ?? true}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                Published
              </label>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={save}
                className="flex-1 flex items-center justify-center gap-2 inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Save size={14} /> Save
              </button>
              <button
                onClick={closeEditor}
                className="px-6 py-3 border border-border text-[11px] tracking-[3px] uppercase text-txm hover:text-tx cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="text-[11px] tracking-[2px] uppercase text-txm">{label}</label>
    <div className="mt-2">{children}</div>
  </div>
);

export default AdminProjects;