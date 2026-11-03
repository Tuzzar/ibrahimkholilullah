import { useEffect, useRef, useState } from "react";

/**
 * "Code → Craft": a tiny editor types a component while the preview next to it
 * builds itself line by line — a live demo of what Ibrahim does.
 * Purely illustrative UI; numbers are sample data.
 */

type Tok = { t: string; c?: "kw" | "tag" | "attr" | "str" | "fn" | "pun" };

const LINES: Tok[][] = [
  [{ t: "export const ", c: "kw" }, { t: "Orders", c: "fn" }, { t: " = () => (", c: "pun" }],
  [{ t: "  <" , c: "pun" }, { t: "Dashboard", c: "tag" }, { t: " theme", c: "attr" }, { t: "=", c: "pun" }, { t: '"matte"', c: "str" }, { t: ">", c: "pun" }],
  [{ t: "    <", c: "pun" }, { t: "Stat", c: "tag" }, { t: " label", c: "attr" }, { t: "=", c: "pun" }, { t: '"Revenue"', c: "str" }, { t: " />", c: "pun" }],
  [{ t: "    <", c: "pun" }, { t: "Chart", c: "tag" }, { t: " data", c: "attr" }, { t: "={", c: "pun" }, { t: "sales", c: "fn" }, { t: "} />", c: "pun" }],
  [{ t: "    <", c: "pun" }, { t: "OrderList", c: "tag" }, { t: " live", c: "attr" }, { t: " />", c: "pun" }],
  [{ t: "  </", c: "pun" }, { t: "Dashboard", c: "tag" }, { t: ">", c: "pun" }],
  [{ t: ")", c: "pun" }],
];

const LINE_TEXT = LINES.map((l) => l.map((x) => x.t).join(""));
const TOTAL = LINE_TEXT.reduce((n, l) => n + l.length, 0);

const COLOR: Record<NonNullable<Tok["c"]>, string> = {
  kw: "text-[hsl(var(--txf))]",
  fn: "text-[hsl(var(--tx))]",
  tag: "text-gold",
  attr: "text-[hsl(200_25%_72%)]",
  str: "text-[hsl(145_28%_66%)]",
  pun: "text-[hsl(var(--txf))]",
};

const BARS = [38, 52, 44, 68, 58, 82, 74];
const SAMPLE_ORDERS = [
  { id: 1042, name: "Nadia R.", total: "৳2,450", status: "Confirmed" },
  { id: 1041, name: "Arif H.", total: "৳1,180", status: "Packed" },
  { id: 1040, name: "Sumaiya K.", total: "৳3,920", status: "Shipped" },
  { id: 1043, name: "Tanvir A.", total: "৳890", status: "New" },
  { id: 1044, name: "Rafiq M.", total: "৳5,300", status: "New" },
  { id: 1045, name: "Lamia S.", total: "৳1,760", status: "New" },
];

const HeroBuild = () => {
  const [typed, setTyped] = useState(0);
  const [tick, setTick] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // Type the code once the window is on screen (or show it finished for reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(TOTAL);
      return;
    }
    let timer: number | undefined;
    const start = () => {
      timer = window.setInterval(() => {
        setTyped((n) => {
          if (n >= TOTAL) {
            window.clearInterval(timer);
            return n;
          }
          return n + 1;
        });
      }, 26);
    };
    const delay = window.setTimeout(start, 900);
    return () => {
      window.clearTimeout(delay);
      window.clearInterval(timer);
    };
  }, []);

  const done = typed >= TOTAL;

  // Once built, a new sample order "arrives" every few seconds.
  useEffect(() => {
    if (!done) return;
    const id = window.setInterval(
      () =>
        setTick((t) => {
          if (t >= 3) window.clearInterval(id);
          return Math.min(t + 1, 3);
        }),
      3200
    );
    return () => window.clearInterval(id);
  }, [done]);

  // Which lines are fully typed → which parts of the preview exist.
  let remaining = typed;
  const lineDone = LINE_TEXT.map((l) => {
    const ok = remaining >= l.length;
    remaining -= l.length;
    return ok;
  });
  const has = (i: number) => lineDone[i];

  // Render the code with the cursor at the current position.
  let budget = typed;
  let cursorPlaced = false;
  const code = LINES.map((line, li) => {
    const parts = line.map((tok, ti) => {
      if (budget <= 0) return null;
      const shown = tok.t.slice(0, budget);
      budget -= tok.t.length;
      return (
        <span key={ti} className={tok.c ? COLOR[tok.c] : ""}>
          {shown}
        </span>
      );
    });
    const lineLen = LINE_TEXT[li].length;
    const typedBefore = LINE_TEXT.slice(0, li).reduce((n, l) => n + l.length, 0);
    const showCursor = !cursorPlaced && typed >= typedBefore && (typed < typedBefore + lineLen || li === LINES.length - 1);
    if (showCursor) cursorPlaced = true;
    return (
      <div key={li} className="flex">
        <span className="w-5 shrink-0 text-right pr-3 text-[hsl(var(--txf)/0.5)] select-none">{li + 1}</span>
        <span className="whitespace-pre">
          {parts}
          {showCursor && <span className="inline-block w-[7px] h-[1.05em] -mb-[0.18em] ml-px bg-[hsl(var(--gold))] animate-caret" />}
        </span>
      </div>
    );
  });

  const orders = [...SAMPLE_ORDERS.slice(3, 3 + tick).reverse(), ...SAMPLE_ORDERS.slice(0, 3)].slice(0, 3);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative w-full max-w-[600px] rounded-2xl border border-white/[0.08] bg-[hsl(var(--bgc)/0.75)] backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] overflow-hidden text-left"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 h-9 border-b border-white/[0.06]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <span className="ml-3 font-mono text-[11px] text-txf">Orders.tsx</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10.5px] text-txf">
          <span className={`w-1.5 h-1.5 rounded-full ${done ? "bg-emerald-500" : "bg-[hsl(var(--gold))] animate-pulse"}`} />
          {done ? "compiled" : "building…"}
        </span>
      </div>

      <div className="grid sm:grid-cols-[1.05fr_1fr]">
        {/* Code */}
        <div className="px-3 py-4 font-mono text-[11px] sm:text-[11.5px] leading-[1.75] border-b sm:border-b-0 sm:border-r border-white/[0.06] min-h-[150px] overflow-hidden">
          {code}
        </div>

        {/* Live preview */}
        <div className="relative p-3.5 min-h-[190px] bg-[hsl(var(--background)/0.6)]">
          <div
            className={`h-full rounded-xl border border-white/[0.07] bg-[hsl(var(--bgc))] p-3 transition-all duration-500 ${
              has(1) ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] tracking-[2px] uppercase text-txf">Orders</span>
              <span className="text-[9.5px] text-txf">Today</span>
            </div>

            <div className={`grid grid-cols-2 gap-2 transition-all duration-500 ${has(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
              <div className="rounded-lg bg-white/[0.03] px-2.5 py-2">
                <p className="text-[9px] uppercase tracking-[1.5px] text-txf">Revenue</p>
                <p className="font-serif-display text-lg text-gold leading-tight">৳{(42 + tick * 0.6).toFixed(1)}k</p>
              </div>
              <div className="rounded-lg bg-white/[0.03] px-2.5 py-2">
                <p className="text-[9px] uppercase tracking-[1.5px] text-txf">Orders</p>
                <p className="font-serif-display text-lg text-tx leading-tight">{128 + tick}</p>
              </div>
            </div>

            <div className="flex items-end gap-1.5 h-12 mt-2.5 px-0.5">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[hsl(var(--goldm)/0.5)] to-[hsl(var(--gold))] transition-[height] ease-out"
                  style={{ height: has(3) ? `${h}%` : "0%", transitionDuration: "700ms", transitionDelay: `${i * 60}ms` }}
                />
              ))}
            </div>

            <ul className={`mt-2.5 space-y-1.5 list-none transition-opacity duration-500 ${has(4) ? "opacity-100" : "opacity-0"}`}>
              {orders.map((o, i) => ({ ...o, status: i > 0 && o.status === "New" ? "Confirmed" : o.status })).map((o, i) => (
                <li
                  key={o.id}
                  className={`flex items-center gap-2 rounded-md bg-white/[0.025] px-2 py-1.5 text-[10px] ${i === 0 && tick > 0 ? "animate-fade-up" : ""}`}
                >
                  <span className="text-txf font-mono">#{o.id}</span>
                  <span className="text-tx truncate flex-1">{o.name}</span>
                  <span className="text-txm">{o.total}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[8.5px] uppercase tracking-[1px] ${
                      o.status === "New" ? "bg-[hsl(var(--gold)/0.15)] text-gold" : "bg-emerald-500/10 text-emerald-400"
                    }`}
                  >
                    {o.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* "New order" toast */}
          {done && tick > 0 && (
            <div key={tick} className="absolute right-5 -bottom-1 translate-y-[-14px] flex items-center gap-2 rounded-full bg-[hsl(var(--background))] border border-[hsl(var(--gold)/0.35)] px-3 py-1.5 text-[10px] text-tx shadow-lg animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> New order received
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroBuild;
