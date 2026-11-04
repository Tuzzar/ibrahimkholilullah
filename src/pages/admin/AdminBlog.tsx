import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { PlusCircle, Pencil, Trash2, Eye, EyeOff, X, Save, Upload } from "lucide-react";
import { PageHeader, btn } from "@/components/admin/ui";
import BlogUpdatesPanel from "@/components/admin/BlogUpdatesPanel";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

const EMPTY: Omit<Post, "id" | "created_at" | "published_at"> = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image: null,
  published: false,
};

function toSlug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

const AdminBlog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [editing, setEditing] = useState<Partial<Post> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const uploadCover = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const name = `blog/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from("project-covers").upload(name, file);
      if (error) throw error;
      const { data } = supabase.storage.from("project-covers").getPublicUrl(name);
      setEditing((prev) => ({ ...prev, cover_image: data.publicUrl }));
      toast.success("Cover uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const load = async () => {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setPosts(data);
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => setEditing({ ...EMPTY });
  const openEdit = (p: Post) => setEditing({ ...p });
  const close = () => setEditing(null);

  const handleSave = async () => {
    if (!editing?.title || !editing.slug || !editing.excerpt) {
      alert("Title, slug, and excerpt are required.");
      return;
    }
    setSaving(true);
    const fields = {
      title: editing.title,
      slug: editing.slug,
      excerpt: editing.excerpt,
      content: editing.content ?? "",
      cover_image: editing.cover_image ?? null,
      published: editing.published ?? false,
    };
    const { data, error } = editing.id
      ? await supabase.from("blog_posts").update(fields).eq("id", editing.id).select("id")
      : await supabase.from("blog_posts").insert(fields).select("id");
    setSaving(false);
    // Keep the editor open on failure so nothing that was typed is lost.
    if (error) {
      toast.error(error.code === "23505" ? "This slug is already used by another post. Change the slug and save again." : error.message);
      return;
    }
    if (!data?.length) {
      toast.error("Not saved — your account may not have permission.");
      return;
    }
    toast.success("Saved");
    close();
    load();
  };

  const togglePublish = async (p: Post) => {
    const { data, error } = await supabase
      .from("blog_posts")
      .update({ published: !p.published })
      .eq("id", p.id)
      .select("id");
    if (error) toast.error(error.message);
    else if (!data?.length) toast.error("Not changed — your account may not have permission.");
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    setDeleting(id);
    const { data, error } = await supabase.from("blog_posts").delete().eq("id", id).select("id");
    setDeleting(null);
    if (error) toast.error(error.message);
    else if (!data?.length) toast.error("Not deleted — your account may not have permission.");
    load();
  };

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Blog"
        description={`${posts.length} posts. Regular articles help you rank on Google.`}
        actions={
          <button onClick={openNew} className={btn.primary}>
            <PlusCircle size={14} /> New post
          </button>
        }
      />

      <BlogUpdatesPanel posts={posts} onApplied={load} />

      {/* POST LIST */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden divide-y divide-white/[0.06]">
        {posts.length === 0 && (
          <p className="px-6 py-10 text-txf text-[11px] tracking-[2px] uppercase text-center">
            No posts yet. Click "New Post" to start.
          </p>
        )}
        {posts.map((p) => (
          <div key={p.id} className="flex items-start gap-4 px-4 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className={`text-[10px] tracking-[2px] rounded-full uppercase font-semibold px-2 py-0.5 ${
                    p.published
                      ? "bg-[hsl(120_18%_51%/0.15)] text-[hsl(120_40%_60%)]"
                      : "bg-border text-txf"
                  }`}
                >
                  {p.published ? "Published" : "Draft"}
                </span>
                <span className="text-[11px] text-txf">{fmtDate(p.created_at)}</span>
              </div>
              <p className="font-serif-display text-base text-tx truncate">{p.title}</p>
              <p className="text-[11px] text-txm truncate mt-0.5">/blog/{p.slug}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                title={p.published ? "Unpublish" : "Publish"}
                onClick={() => togglePublish(p)}
                className="p-1.5 text-txf hover:text-gold transition-colors"
              >
                {p.published ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
              <button
                title="Edit"
                onClick={() => openEdit(p)}
                className="p-1.5 text-txf hover:text-gold transition-colors"
              >
                <Pencil size={14} />
              </button>
              <button
                title="Delete"
                onClick={() => handleDelete(p.id)}
                disabled={deleting === p.id}
                className="p-1.5 text-txf hover:text-[hsl(0_62%_55%)] transition-colors disabled:opacity-40"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDITOR MODAL */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center overflow-y-auto py-10 px-4">
          <div className="w-full max-w-3xl bg-background border border-border">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="font-serif-display text-xl font-light text-tx">
                {editing.id ? "Edit Post" : "New Post"}
              </h2>
              <button onClick={close} className="text-txf hover:text-tx transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              {/* Title */}
              <div>
                <label className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">Title *</label>
                <input
                  className="input"
                  value={editing.title ?? ""}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditing((prev) => ({
                      ...prev,
                      title,
                      slug: prev?.id ? prev.slug ?? "" : toSlug(title),
                    }));
                  }}
                  placeholder="Post title…"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">
                  Slug * <span className="text-txf normal-case tracking-normal text-[11px]">(URL: /blog/slug)</span>
                </label>
                <input
                  className="input font-mono"
                  value={editing.slug ?? ""}
                  onChange={(e) =>
                    setEditing((prev) => ({ ...prev, slug: toSlug(e.target.value) }))
                  }
                  placeholder="post-url-slug"
                />
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">
                  Excerpt * <span className="text-txf normal-case tracking-normal text-[11px]">(Google search result description)</span>
                </label>
                <textarea
                  className="input min-h-[70px] resize-y"
                  value={editing.excerpt ?? ""}
                  onChange={(e) => setEditing((prev) => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Short description shown in Google search results…"
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">Cover Image</label>
                {editing.cover_image && (
                  <img src={editing.cover_image} alt="" className="w-full aspect-[16/9] object-cover rounded-xl border border-white/10 mb-3" />
                )}
                <label className={`${btn.ghost} mb-3`}>
                  <Upload size={13} /> {uploading ? "Uploading…" : "Upload image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => e.target.files?.[0] && uploadCover(e.target.files[0])}
                  />
                </label>
                <input
                  className="input"
                  value={editing.cover_image ?? ""}
                  onChange={(e) =>
                    setEditing((prev) => ({
                      ...prev,
                      cover_image: e.target.value || null,
                    }))
                  }
                  placeholder="https://…"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">
                  Content (HTML) <span className="text-txf normal-case tracking-normal text-[11px]">— use &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;strong&gt;, &lt;a&gt;</span>
                </label>
                <textarea
                  className="input min-h-[280px] resize-y font-mono text-[12px] leading-relaxed"
                  value={editing.content ?? ""}
                  onChange={(e) => setEditing((prev) => ({ ...prev, content: e.target.value }))}
                  placeholder="<h2>Section Title</h2>&#10;<p>Your content here…</p>"
                />
              </div>

              {/* Published toggle */}
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() =>
                    setEditing((prev) => ({ ...prev, published: !prev?.published }))
                  }
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    editing.published ? "bg-[hsl(var(--gold))]" : "bg-border"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-background transition-transform ${
                      editing.published ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </div>
                <span className="text-[11px] tracking-[2px] uppercase text-txm">
                  {editing.published ? "Published" : "Draft"}
                </span>
              </label>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button onClick={close} className="px-5 py-2 border border-border text-[11px] tracking-[2px] uppercase text-txm hover:text-tx transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2 bg-[hsl(var(--gold))] text-background text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-80 disabled:opacity-50 transition-opacity"
              >
                <Save size={13} /> {saving ? "Saving…" : "Save Post"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlog;
