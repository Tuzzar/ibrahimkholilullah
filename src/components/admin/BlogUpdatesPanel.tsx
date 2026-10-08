import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Check, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { blogUpdates, type BlogUpdate } from "@/data/blogUpdates";
import { btn } from "@/components/admin/ui";

type Existing = { slug: string; title: string; excerpt: string; content: string; published: boolean };

const isPending = (u: BlogUpdate, posts: Existing[]) => {
  const cur = posts.find((p) => p.slug === u.slug);
  if (u.action === "unpublish") return !!cur?.published;
  return !cur || cur.title !== u.title || cur.excerpt !== u.excerpt || cur.content !== u.content || !cur.published;
};

const label = (u: BlogUpdate, posts: Existing[]) => {
  if (u.action === "unpublish") return { tag: "Unpublish", title: posts.find((p) => p.slug === u.slug)?.title ?? u.slug, note: u.reason };
  const exists = posts.some((p) => p.slug === u.slug);
  return { tag: exists ? "Rewrite" : "New post", title: u.title, note: u.excerpt };
};

/** Lists prepared blog rewrites that aren't in the database yet and applies them. */
const BlogUpdatesPanel = ({ posts, onApplied }: { posts: Existing[]; onApplied: () => void }) => {
  const pending = useMemo(() => blogUpdates.filter((u) => isPending(u, posts)), [posts]);
  const [busy, setBusy] = useState<string | null>(null);

  if (pending.length === 0) return null;

  const apply = async (u: BlogUpdate) => {
    const cur = posts.find((p) => p.slug === u.slug);
    if (u.action === "unpublish") {
      return supabase.from("blog_posts").update({ published: false }).eq("slug", u.slug).select("id");
    }
    const fields = { title: u.title, excerpt: u.excerpt, content: u.content, published: true };
    return cur
      ? supabase.from("blog_posts").update(fields).eq("slug", u.slug).select("id")
      : supabase.from("blog_posts").insert({ ...fields, slug: u.slug }).select("id");
  };

  const run = async (list: BlogUpdate[], key: string) => {
    setBusy(key);
    let ok = 0;
    for (const u of list) {
      const { data, error } = await apply(u);
      if (error) toast.error(`${u.slug}: ${error.message}`);
      else if (!data?.length) toast.error(`${u.slug}: not saved — check your permissions.`);
      else ok++;
    }
    setBusy(null);
    if (ok) toast.success(`${ok} update${ok > 1 ? "s" : ""} applied`);
    onApplied();
  };

  return (
    <div className="mb-6 rounded-2xl border border-[hsl(var(--gold)/0.35)] bg-gradient-to-br from-[hsl(var(--gold)/0.1)] to-transparent p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[hsl(var(--gold))] text-[hsl(var(--background))] flex items-center justify-center shrink-0">
            <Sparkles size={18} />
          </span>
          <div>
            <p className="font-serif-display text-2xl text-tx leading-tight">{pending.length} prepared updates</p>
            <p className="text-[13px] text-txm mt-1">Rewritten posts that match your real services. Review below, then apply.</p>
          </div>
        </div>
        <button className={btn.primary} disabled={!!busy} onClick={() => run(pending, "all")}>
          <Check size={14} /> {busy === "all" ? "Applying…" : "Apply all"}
        </button>
      </div>
      <ul className="mt-5 space-y-2 list-none">
        {pending.map((u) => {
          const l = label(u, posts);
          return (
            <li key={u.slug} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-background/60 border border-white/[0.07] p-3 sm:p-4">
              <span
                className={`self-start text-[10px] tracking-[2px] uppercase px-2.5 py-1 rounded-full shrink-0 ${
                  u.action === "unpublish" ? "bg-red-500/10 text-red-300" : "bg-[hsl(var(--gold)/0.15)] text-gold"
                }`}
              >
                {l.tag}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] text-tx truncate">{l.title}</span>
                <span className="block text-[12.5px] text-txf line-clamp-1">{l.note}</span>
              </span>
              <button className={btn.ghost} disabled={!!busy} onClick={() => run([u], u.slug)}>
                {busy === u.slug ? "Applying…" : "Apply"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default BlogUpdatesPanel;
