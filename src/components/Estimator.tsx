import { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { openHireModalWith } from "@/components/HireModal";
import { saveEstimatorLead } from "@/lib/leads";

/**
 * Project estimator: pick a project type and features, get a rough timeline,
 * then send the whole brief to WhatsApp in one tap. No prices — on purpose.
 */

type Range = [number, number]; // working days

const TYPES: { id: string; label: string; hint: string; days: Range; includes?: string[] }[] = [
  { id: "landing", label: "Landing page", hint: "One page, one goal", days: [5, 8] },
  { id: "portfolio", label: "Portfolio site", hint: "Personal brand & work", days: [7, 12] },
  { id: "business", label: "Business website", hint: "Multi-page company site", days: [12, 20] },
  { id: "ecommerce", label: "E-commerce store", hint: "Products, cart & checkout", days: [25, 35], includes: ["admin"] },
  { id: "webapp", label: "Web app / dashboard", hint: "Custom tool for your team", days: [30, 45], includes: ["admin", "auth"] },
];

const FEATURES: { id: string; label: string; days: Range }[] = [
  { id: "admin", label: "Admin dashboard", days: [5, 8] },
  { id: "orders", label: "Order & vendor management", days: [7, 12] },
  { id: "auth", label: "User accounts & login", days: [4, 6] },
  { id: "payments", label: "Online payments", days: [3, 5] },
  { id: "tracking", label: "Server-side tracking (Meta CAPI)", days: [2, 4] },
  { id: "bilingual", label: "Bangla + English", days: [3, 5] },
  { id: "blog", label: "Blog / content editor", days: [3, 5] },
  { id: "design", label: "Custom UI/UX design system", days: [4, 7] },
  { id: "seo", label: "Advanced SEO setup", days: [2, 3] },
];

const WHATSAPP = "8801758891503";

const formatRange = ([a, b]: Range) => {
  if (b <= 10) return `${a}–${b} days`;
  const wa = Math.max(1, Math.round(a / 5));
  const wb = Math.max(wa + 1, Math.round(b / 5));
  return `${wa}–${wb} weeks`;
};

const Estimator = () => {
  const [type, setType] = useState("business");
  const [picked, setPicked] = useState<string[]>([]);

  const current = TYPES.find((t) => t.id === type)!;
  const included = useMemo(() => current.includes ?? [], [current]);

  const range = useMemo<Range>(() => {
    let [a, b] = current.days;
    for (const f of FEATURES) {
      if (picked.includes(f.id) && !included.includes(f.id)) {
        a += f.days[0];
        b += f.days[1];
      }
    }
    // Features overlap with each other in practice — don't stack them linearly.
    const extra = [a - current.days[0], b - current.days[1]];
    return [current.days[0] + Math.round(extra[0] * 0.75), current.days[1] + Math.round(extra[1] * 0.75)];
  }, [current, picked, included]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const featureLabels = FEATURES.filter((f) => picked.includes(f.id) || included.includes(f.id)).map((f) => f.label);

  const message = [
    "Hi Ibrahim! I'd like to discuss a project.",
    "",
    `Project: ${current.label}`,
    featureLabels.length ? `Features: ${featureLabels.join(", ")}` : null,
    `Estimated timeline: ${formatRange(range)}`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const chip = (active: boolean, locked = false) =>
    `inline-flex items-center gap-2 px-4 h-10 rounded-full border text-[13px] transition-all ${
      locked
        ? "border-[hsl(var(--gold)/0.25)] bg-[hsl(var(--gold)/0.06)] text-gold/80 cursor-default"
        : active
          ? "border-[hsl(var(--gold))] bg-[hsl(var(--gold)/0.12)] text-tx cursor-pointer"
          : "border-border text-txm hover:border-white/20 hover:text-tx cursor-pointer"
    }`;

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-px bg-border border border-border rounded-2xl overflow-hidden">
      {/* Builder */}
      <div className="bg-background p-6 md:p-10 space-y-10">
        <div>
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-4">
            <span className="text-gold font-serif-display text-base mr-2">01</span> What are we building?
          </p>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
            {TYPES.map((t) => {
              const active = t.id === type;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id)}
                  aria-pressed={active}
                  data-spotlight
                  className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                    active ? "border-[hsl(var(--gold))] bg-[hsl(var(--gold)/0.08)]" : "border-border hover:border-white/20"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className={`font-serif-display text-xl ${active ? "text-gold" : "text-tx"}`}>{t.label}</span>
                    {active && <Check size={16} className="text-gold" />}
                  </span>
                  <span className="block text-[12.5px] text-txf mt-1">{t.hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-4">
            <span className="text-gold font-serif-display text-base mr-2">02</span> What should it do?
          </p>
          <div className="flex flex-wrap gap-2">
            {FEATURES.map((f) => {
              const locked = included.includes(f.id);
              const active = locked || picked.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={locked}
                  aria-pressed={active}
                  onClick={() => toggle(f.id)}
                  className={chip(active, locked)}
                  title={locked ? `Included with ${current.label.toLowerCase()}` : undefined}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      active ? "border-[hsl(var(--gold))] bg-[hsl(var(--gold))]" : "border-white/25"
                    }`}
                  >
                    {active && <Check size={10} strokeWidth={3} className="text-[hsl(var(--background))]" />}
                  </span>
                  {f.label}
                  {locked && <span className="text-[10px] tracking-[1.5px] uppercase text-gold/70">included</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="bg-bgc p-6 md:p-10 flex flex-col">
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf">Estimated timeline</p>
        <p key={formatRange(range)} className="font-serif-display text-5xl md:text-6xl text-gold leading-none mt-4 animate-fade-up">
          {formatRange(range)}
        </p>
        <p className="text-[12.5px] text-txf mt-3">Rough estimate — the final plan is confirmed after a short call.</p>

        <div className="mt-8 pt-6 border-t border-border flex-1">
          <p className="text-[11px] tracking-[2px] uppercase text-txf mb-3">Your brief</p>
          <p className="font-serif-display text-2xl text-tx">{current.label}</p>
          <ul className="mt-3 space-y-1.5 list-none">
            {featureLabels.length === 0 && <li className="text-[13px] text-txf">No extra features selected.</li>}
            {featureLabels.map((l) => (
              <li key={l} className="flex items-center gap-2 text-[13.5px] text-txm">
                <span className="text-gold text-[10px]">✦</span> {l}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-2.5">
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
            data-track={`estimator_whatsapp:${type}`}
            onClick={() => saveEstimatorLead(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 h-12 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[12px] tracking-[2px] uppercase font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={16} /> Send brief on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => openHireModalWith({ message: message.replace(/^Hi Ibrahim! I'd like to discuss a project\.\n\n/, "") })}
            data-track="estimator_form"
            className="w-full h-12 rounded-full border border-border text-[12px] tracking-[2px] uppercase text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-colors cursor-pointer"
          >
            Or use the contact form
          </button>
        </div>
      </div>
    </div>
  );
};

export default Estimator;
