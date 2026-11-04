import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";

/** "My stack" — pick a tool to see what it's used for. Cycles on its own until touched. */

const STACK = [
  { name: "Next.js", mono: "N" },
  { name: "React", mono: "R" },
  { name: "Vite", mono: "V" },
  { name: "Node.js", mono: "JS" },
  { name: "Supabase · Postgres", mono: "DB" },
  { name: "Tailwind CSS", mono: "TW" },
  { name: "Cloudflare", mono: "CF" },
  { name: "Meta Conversions API", mono: "CAPI" },
  { name: "Figma", mono: "UX" },
];

const Stack = () => {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % STACK.length), 3800);
    return () => window.clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const s = { ...STACK[active], ...t.stack[STACK[active].name] };

  return (
    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-16 items-start">
      <ul className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 list-none" role="tablist">
        {STACK.map((tool, i) => {
          const on = i === active;
          return (
            <li key={tool.name} className="shrink-0">
              <button
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                className={`group w-full flex items-center gap-4 text-left cursor-pointer transition-colors lg:py-3.5 lg:border-b lg:border-border px-4 h-10 lg:h-auto rounded-full lg:rounded-none border lg:border-x-0 lg:border-t-0 ${
                  on ? "border-[hsl(var(--gold))] lg:border-b-border" : "border-border"
                }`}
              >
                <span className={`hidden lg:inline font-mono text-[11px] w-6 ${on ? "text-gold" : "text-txf"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`font-serif-display whitespace-nowrap transition-all lg:text-[clamp(1.6rem,2.6vw,2.4rem)] text-[15px] ${
                    on ? "text-gold lg:translate-x-2 italic" : "text-txm group-hover:text-tx"
                  }`}
                >
                  {tool.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div key={s.name} data-spotlight className="lg:sticky lg:top-28 rounded-2xl border border-white/[0.08] bg-[hsl(var(--bgc))] p-7 md:p-10 animate-fade-up overflow-hidden">
        <div
          aria-hidden
          className="absolute -right-4 -top-6 font-mono font-semibold text-[7rem] md:text-[9rem] leading-none text-[hsl(var(--gold)/0.06)] select-none"
        >
          {s.mono}
        </div>
        <div className="relative">
          <span className="inline-flex items-center justify-center min-w-12 h-12 px-3 rounded-xl bg-[hsl(var(--gold))] text-[hsl(var(--background))] font-mono font-semibold text-[13px]">
            {s.mono}
          </span>
          <h3 className="font-serif-display text-3xl md:text-4xl text-tx mt-6">{s.name}</h3>
          <p className="text-[15px] text-txm leading-[1.8] mt-3 max-w-md">{s.role}</p>
          <ul className="mt-7 space-y-3 list-none">
            {s.uses.map((u) => (
              <li key={u} className="flex gap-3 text-[14px] text-tx">
                <span className="text-gold text-[11px] mt-1">✦</span> {u}
              </li>
            ))}
          </ul>
          <div className="mt-8 h-px bg-border overflow-hidden">
            {auto && <div key={active} className="h-full bg-[hsl(var(--gold))] animate-stack-progress" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stack;
