import { useEffect, useMemo, useState } from "react";
import { Clock, Eye, MessageCircle, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardHeader, PageHeader } from "@/components/admin/ui";

type Ev = { created_at: string; type: string; name: string | null; path: string; referrer: string | null; visitor: string | null; device: string | null; seconds?: number | null };

const RANGES = [
  { d: 7, label: "7 days" },
  { d: 30, label: "30 days" },
  { d: 90, label: "90 days" },
];

const CTA_LABEL: Record<string, string> = {
  whatsapp: "WhatsApp link",
  email: "Email link",
  phone: "Phone link",
  hire_open: "Opened Hire Me form",
  hire_submit: "Sent Hire Me form",
  estimator_form: "Estimator → contact form",
};
const ctaLabel = (n: string) =>
  n.startsWith("estimator_whatsapp") ? `Estimator → WhatsApp${n.includes(":") ? ` (${n.split(":")[1]})` : ""}` : CTA_LABEL[n] ?? n;

const formatTime = (s: number) => {
  const total = Math.round(s);
  if (total < 60) return `${total}s`;
  const m = Math.floor(total / 60);
  return total % 60 ? `${m}m ${total % 60}s` : `${m}m`;
};

/** Calendar day in the admin's own timezone, so a 1am visit in Dhaka counts on that day. */
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** The database returns at most 1,000 rows per request, so read the range page by page. */
const PAGE_SIZE = 1000;
const MAX_EVENTS = 100000;
const fetchEvents = async (since: string) => {
  const rows: Ev[] = [];
  for (let from = 0; from < MAX_EVENTS; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("site_events")
      .select("*")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
    if (error) return { rows, error };
    rows.push(...((data ?? []) as Ev[]));
    if (!data || data.length < PAGE_SIZE) break;
  }
  return { rows, error: null };
};

const top = (items: (string | null)[], n = 6) => {
  const m = new Map<string, number>();
  for (const i of items) if (i) m.set(i, (m.get(i) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
};

const BarList = ({ rows, empty }: { rows: [string, number][]; empty: string }) => {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  if (!rows.length) return <p className="text-[13px] text-txf py-6 text-center">{empty}</p>;
  return (
    <ul className="space-y-2 list-none">
      {rows.map(([k, v]) => (
        <li key={k} className="relative rounded-lg overflow-hidden">
          <span className="absolute inset-y-0 left-0 bg-[hsl(var(--gold)/0.12)]" style={{ width: `${(v / max) * 100}%` }} />
          <span className="relative flex justify-between gap-3 px-3 py-2 text-[13px]">
            <span className="truncate text-tx">{k}</span>
            <span className="text-txm tabular-nums">{v}</span>
          </span>
        </li>
      ))}
    </ul>
  );
};

const AdminAnalytics = () => {
  const [days, setDays] = useState(30);
  const [events, setEvents] = useState<Ev[] | null>(null);
  const [missing, setMissing] = useState(false);
  const [needsTimeSetup, setNeedsTimeSetup] = useState(false);

  useEffect(() => {
    let alive = true;
    setEvents(null);
    const since = new Date(Date.now() - days * 86400000).toISOString();
    fetchEvents(since).then(({ rows, error }) => {
      if (!alive) return;
      if (error) {
        setMissing(/site_events|relation|schema cache/i.test(error.message));
        setEvents([]);
      } else {
        setEvents(rows);
        setNeedsTimeSetup(!!rows.length && !("seconds" in rows[0]));
      }
    });
    return () => {
      alive = false;
    };
  }, [days]);

  const s = useMemo(() => {
    const ev = events ?? [];
    const views = ev.filter((e) => e.type === "pageview");
    const ctas = ev.filter((e) => e.type === "cta");
    const visitors = new Set(views.map((v) => v.visitor).filter(Boolean)).size;
    const leads = ctas.filter((c) => c.name && /whatsapp|hire_submit|email|phone/.test(c.name)).length;

    const byDay = new Map<string, number>();
    for (let i = days - 1; i >= 0; i--) byDay.set(dayKey(new Date(Date.now() - i * 86400000)), 0);
    for (const v of views) {
      const k = dayKey(new Date(v.created_at));
      if (byDay.has(k)) byDay.set(k, (byDay.get(k) ?? 0) + 1);
    }
    const mobile = views.filter((v) => v.device === "mobile").length;

    // Per page: views, unique visitors and average time per view.
    const times = ev.filter((e) => e.type === "time");
    const totalSeconds = times.reduce((n, t) => n + (t.seconds ?? 0), 0);
    const byPage = new Map<string, { views: number; visitors: Set<string>; seconds: number }>();
    const row = (path: string) => {
      if (!byPage.has(path)) byPage.set(path, { views: 0, visitors: new Set(), seconds: 0 });
      return byPage.get(path)!;
    };
    for (const v of views) {
      const r = row(v.path);
      r.views++;
      if (v.visitor) r.visitors.add(v.visitor);
    }
    for (const t of times) row(t.path).seconds += t.seconds ?? 0;
    const pageRows = [...byPage.entries()]
      .filter(([, r]) => r.views > 0)
      .map(([path, r]) => ({ path, views: r.views, visitors: r.visitors.size, avg: r.seconds / r.views }))
      .sort((a, b) => b.views - a.views);
    return {
      views: views.length,
      visitors,
      ctas: ctas.length,
      leads,
      days: [...byDay.entries()],
      pageRows,
      avgVisit: visitors ? totalSeconds / visitors : 0,
      refs: top(views.map((v) => v.referrer ?? "Direct / unknown")),
      actions: top(ctas.map((c) => (c.name ? ctaLabel(c.name) : null)), 8),
      mobilePct: views.length ? Math.round((mobile / views.length) * 100) : 0,
    };
  }, [events, days]);

  const maxDay = Math.max(1, ...s.days.map((d) => d[1]));

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Analytics"
        description="Visits and contact clicks on your site. Private and cookie-free — no personal data is stored."
        actions={
          <div className="flex rounded-full border border-white/10 p-1">
            {RANGES.map((r) => (
              <button
                key={r.d}
                onClick={() => setDays(r.d)}
                className={`h-8 px-4 rounded-full text-[12px] cursor-pointer transition-colors ${
                  days === r.d ? "bg-[hsl(var(--gold))] text-[hsl(var(--background))]" : "text-txm hover:text-tx"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      {missing && (
        <div className="mb-6 rounded-2xl border border-[hsl(var(--gold)/0.35)] bg-[hsl(var(--gold)/0.07)] p-5 text-[14px] text-txm leading-relaxed">
          <p className="text-tx font-medium mb-1">One-time setup needed</p>
          Analytics needs its database table. Open Supabase → SQL Editor, paste the contents of{" "}
          <code className="text-gold">supabase/migrations/20261103180000_site_events.sql</code> and press Run.
        </div>
      )}

      {needsTimeSetup && (
        <div className="mb-6 rounded-2xl border border-[hsl(var(--gold)/0.35)] bg-[hsl(var(--gold)/0.07)] p-5 text-[14px] text-txm leading-relaxed">
          <p className="text-tx font-medium mb-1">One-time setup for time on page</p>
          Open Supabase → SQL Editor, paste the contents of{" "}
          <code className="text-gold">supabase/migrations/20261105120000_site_events_time.sql</code> and press Run.
        </div>
      )}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-6">
        {[
          { label: "Visitors", value: s.visitors, icon: Users, sub: `${s.mobilePct}% on mobile` },
          { label: "Page views", value: s.views, icon: Eye, sub: s.visitors ? `${(s.views / s.visitors).toFixed(1)} per visitor` : "—" },
          { label: "Avg. time per visitor", value: formatTime(s.avgVisit), icon: Clock, sub: "Time the site was on screen" },
          { label: "Contact clicks", value: s.leads, icon: MessageCircle, sub: s.visitors ? `${((s.leads / s.visitors) * 100).toFixed(1)}% of visitors` : "WhatsApp, email, form", accent: true },
        ].map((c) => (
          <div
            key={c.label}
            className={`rounded-2xl border p-5 md:p-6 ${c.accent ? "border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.08)]" : "border-white/[0.07] bg-white/[0.02]"}`}
          >
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.accent ? "bg-[hsl(var(--gold))] text-[hsl(var(--background))]" : "bg-white/[0.05] text-gold"}`}>
              <c.icon size={18} />
            </span>
            <p className="font-serif-display text-5xl text-tx mt-5 leading-none">{events ? c.value : "–"}</p>
            <p className="text-[12.5px] text-tx mt-2">{c.label}</p>
            <p className="text-[11.5px] text-txf mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      <Card className="mb-6">
        <CardHeader title="Visits per day" hint={`Last ${days} days`} />
        <div className="p-5 md:p-6">
          <div className="flex items-end gap-[3px] h-40">
            {s.days.map(([d, v]) => (
              <div key={d} className="group relative flex-1 h-full flex items-end">
                <div
                  className="w-full rounded-t-sm bg-gradient-to-t from-[hsl(var(--goldm)/0.45)] to-[hsl(var(--gold))] min-h-[2px] transition-all"
                  style={{ height: `${(v / maxDay) * 100}%`, opacity: v ? 1 : 0.25 }}
                />
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-background border border-white/10 px-2 py-1 text-[11px] text-tx opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  {new Date(`${d}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="mb-6">
        <CardHeader title="Pages" hint="Visitors, views and average time per view on each page." />
        <div className="p-5 md:p-6">
          {s.pageRows.length === 0 ? (
            <p className="text-[13px] text-txf py-6 text-center">No visits yet.</p>
          ) : (
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left text-[11px] tracking-[1.5px] uppercase text-txf">
                  <th className="font-normal pb-3">Page</th>
                  <th className="font-normal pb-3 text-right pl-3">Visitors</th>
                  <th className="font-normal pb-3 text-right pl-3">Views</th>
                  <th className="font-normal pb-3 text-right pl-3 whitespace-nowrap">Avg. time</th>
                </tr>
              </thead>
              <tbody>
                {s.pageRows.map((r) => (
                  <tr key={r.path} className="border-t border-white/[0.06]">
                    <td className="py-2.5 text-tx break-all">{r.path}</td>
                    <td className="py-2.5 text-right pl-3 text-txm tabular-nums">{r.visitors}</td>
                    <td className="py-2.5 text-right pl-3 text-txm tabular-nums">{r.views}</td>
                    <td className="py-2.5 text-right pl-3 text-gold tabular-nums whitespace-nowrap">{r.avg ? formatTime(r.avg) : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <CardHeader title="Where visitors come from" />
          <div className="p-5 md:p-6">
            <BarList rows={s.refs} empty="No visits yet." />
          </div>
        </Card>
        <Card>
          <CardHeader title="What they clicked" />
          <div className="p-5 md:p-6">
            <BarList rows={s.actions} empty="No clicks yet." />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminAnalytics;
