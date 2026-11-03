import { useEffect, useMemo, useState } from "react";
import { Eye, MessageCircle, MousePointerClick, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardHeader, PageHeader } from "@/components/admin/ui";

type Ev = { created_at: string; type: string; name: string | null; path: string; referrer: string | null; visitor: string | null; device: string | null };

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

const dayKey = (d: Date) => d.toISOString().slice(0, 10);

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

  useEffect(() => {
    setEvents(null);
    const since = new Date(Date.now() - days * 86400000).toISOString();
    supabase
      .from("site_events")
      .select("created_at, type, name, path, referrer, visitor, device")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(20000)
      .then(({ data, error }) => {
        if (error) {
          setMissing(/site_events|relation|schema cache/i.test(error.message));
          setEvents([]);
        } else setEvents(data ?? []);
      });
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
      const k = v.created_at.slice(0, 10);
      if (byDay.has(k)) byDay.set(k, (byDay.get(k) ?? 0) + 1);
    }
    const mobile = views.filter((v) => v.device === "mobile").length;
    return {
      views: views.length,
      visitors,
      ctas: ctas.length,
      leads,
      days: [...byDay.entries()],
      pages: top(views.map((v) => v.path)),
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

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-6">
        {[
          { label: "Visitors", value: s.visitors, icon: Users, sub: `${s.mobilePct}% on mobile` },
          { label: "Page views", value: s.views, icon: Eye, sub: s.visitors ? `${(s.views / s.visitors).toFixed(1)} per visitor` : "—" },
          { label: "Contact clicks", value: s.leads, icon: MessageCircle, sub: "WhatsApp, email, form", accent: true },
          { label: "All CTA clicks", value: s.ctas, icon: MousePointerClick, sub: s.visitors ? `${((s.ctas / s.visitors) * 100).toFixed(1)}% of visitors` : "—" },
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
                  {new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        <Card>
          <CardHeader title="Top pages" />
          <div className="p-5 md:p-6">
            <BarList rows={s.pages} empty="No visits yet." />
          </div>
        </Card>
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
