import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  FolderKanban,
  Inbox,
  Mail,
  MessageSquareQuote,
  Plus,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardHeader } from "@/components/admin/ui";
import { fetchSiteContent, type SiteContent } from "@/lib/siteContent";

type Msg = { id: string; name: string; email: string; message: string; read: boolean; created_at: string };

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const timeAgo = (iso: string) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ projects: 0, drafts: 0, posts: 0, postDrafts: 0, messages: 0, unread: 0 });
  const [recent, setRecent] = useState<Msg[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const count = (q: PromiseLike<{ count: number | null }>) => q.then((r) => r.count ?? 0);
      const [projects, drafts, posts, postDrafts, messages, unread, rec, sc] = await Promise.all([
        count(supabase.from("projects").select("id", { count: "exact", head: true })),
        count(supabase.from("projects").select("id", { count: "exact", head: true }).eq("published", false)),
        count(supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", true)),
        count(supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("published", false)),
        count(supabase.from("contact_messages").select("id", { count: "exact", head: true })),
        count(supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("read", false)),
        supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(5),
        fetchSiteContent(),
      ]);
      setStats({ projects, drafts, posts, postDrafts, messages, unread });
      setRecent((rec.data as Msg[]) ?? []);
      setContent(sc);
      setLoaded(true);
    })();
  }, []);

  const name = (user?.email ?? "").split("@")[0];
  const liveTestimonials = content?.testimonials.filter((t) => t.visible).length ?? 0;

  const cards = [
    { label: "Unread messages", value: stats.unread, sub: `${stats.messages} total`, to: "/admin/messages", icon: Inbox, accent: stats.unread > 0 },
    { label: "Projects", value: stats.projects, sub: stats.drafts ? `${stats.drafts} hidden` : "all live", to: "/admin/projects", icon: FolderKanban },
    { label: "Blog posts", value: stats.posts, sub: stats.postDrafts ? `${stats.postDrafts} drafts` : "all published", to: "/admin/blog", icon: BookOpen },
    { label: "Testimonials", value: liveTestimonials, sub: "shown on site", to: "/admin/content#testimonials", icon: MessageSquareQuote },
  ];

  const checklist = [
    { done: liveTestimonials > 0, label: "Publish at least one real client testimonial", to: "/admin/content#testimonials" },
    { done: stats.posts >= 6, label: "Reach 6+ published blog posts for SEO", to: "/admin/blog" },
    { done: stats.unread === 0, label: "Reply to every new message", to: "/admin/messages" },
    { done: stats.projects >= 6, label: "Show 6+ projects in your portfolio", to: "/admin/projects" },
  ];
  const doneCount = checklist.filter((c) => c.done).length;

  const actions = [
    { label: "New project", to: "/admin/projects", icon: Plus },
    { label: "Write a blog post", to: "/admin/blog", icon: BookOpen },
    { label: "Edit homepage", to: "/admin/content", icon: FileText },
    { label: "Open inbox", to: "/admin/messages", icon: Mail },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-[hsl(var(--gold)/0.12)] via-white/[0.02] to-transparent p-6 md:p-10 mb-6">
        <div aria-hidden className="absolute -right-6 -bottom-10 font-serif-display italic text-[9rem] md:text-[12rem] leading-none text-[hsl(var(--gold)/0.06)] select-none">
          Studio
        </div>
        <p className="relative text-[11px] tracking-[3px] uppercase text-gold">
          {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <h1 className="relative font-serif-display text-4xl md:text-6xl font-light text-tx mt-3 leading-[1.05]">
          {greeting()}, <em className="italic text-gold capitalize">{name || "there"}</em>
        </h1>
        <p className="relative text-[14px] text-txm mt-3 max-w-lg">
          {stats.unread > 0
            ? `You have ${stats.unread} new message${stats.unread > 1 ? "s" : ""} waiting. Here's everything else at a glance.`
            : "Inbox zero. Here's how your site is doing at a glance."}
        </p>
        <div className="relative flex flex-wrap gap-2 mt-6">
          {actions.map((a) => (
            <Link
              key={a.label}
              to={a.to}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/[0.05] border border-white/10 text-[12.5px] text-tx hover:border-[hsl(var(--gold))] hover:text-gold transition-colors"
            >
              <a.icon size={14} /> {a.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-6">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className={`group relative rounded-2xl border p-5 md:p-6 transition-all hover:-translate-y-0.5 ${
              c.accent
                ? "border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.08)]"
                : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.15]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.accent ? "bg-[hsl(var(--gold))] text-[hsl(var(--background))]" : "bg-white/[0.05] text-gold"}`}>
                <c.icon size={18} />
              </span>
              <ArrowUpRight size={16} className="text-txf group-hover:text-gold transition-colors" />
            </div>
            <p className="font-serif-display text-5xl text-tx mt-5 leading-none">{loaded ? c.value : "–"}</p>
            <p className="text-[12.5px] text-tx mt-2">{c.label}</p>
            <p className="text-[11.5px] text-txf mt-0.5">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4 md:gap-6">
        {/* Recent messages */}
        <Card>
          <CardHeader
            title="Latest messages"
            hint="From the Hire Me form"
            actions={
              <Link to="/admin/messages" className="text-[11px] tracking-[2px] uppercase text-gold hover:opacity-75 shrink-0">
                View all →
              </Link>
            }
          />
          <ul className="p-3 md:p-4 list-none">
            {recent.map((m) => (
              <li key={m.id}>
                <Link to="/admin/messages" className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors">
                  <span className="w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center text-[13px] text-tx shrink-0">
                    {m.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex items-center gap-2">
                      <span className={`truncate text-[13.5px] ${m.read ? "text-txm" : "text-tx font-medium"}`}>{m.name}</span>
                      {!m.read && <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))] shrink-0" />}
                    </span>
                    <span className="block text-[12.5px] text-txf truncate">{m.message}</span>
                  </span>
                  <span className="text-[11px] text-txf shrink-0">{timeAgo(m.created_at)}</span>
                </Link>
              </li>
            ))}
            {loaded && recent.length === 0 && <li className="p-6 text-center text-[13px] text-txf">No messages yet.</li>}
          </ul>
        </Card>

        {/* Checklist */}
        <Card>
          <CardHeader title="Site health" hint={`${doneCount} of ${checklist.length} done`} />
          <div className="px-5 md:px-6 mt-4">
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--goldm))] to-[hsl(var(--gold))] transition-all duration-700"
                style={{ width: `${(doneCount / checklist.length) * 100}%` }}
              />
            </div>
          </div>
          <ul className="p-3 md:p-4 list-none">
            {checklist.map((c) => (
              <li key={c.label}>
                <Link to={c.to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors">
                  {c.done ? <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> : <Circle size={18} className="text-txf shrink-0" />}
                  <span className={`text-[13px] ${c.done ? "text-txf line-through" : "text-tx"}`}>{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
