import type { ReactNode } from "react";

/** Shared building blocks so every admin page looks the same. */

export const PageHeader = ({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 md:mb-10">
    <div className="min-w-0">
      <p className="inline-flex items-center gap-2 text-[11px] tracking-[3px] uppercase text-gold">
        <span className="w-4 h-px bg-[hsl(var(--gold))]" />
        {eyebrow}
      </p>
      <h1 className="font-serif-display text-4xl md:text-5xl font-light text-tx mt-3 leading-none">{title}</h1>
      {description && <p className="text-[14px] text-txm mt-3 max-w-xl leading-relaxed">{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
  </div>
);

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-white/[0.07] bg-white/[0.02] ${className}`}>{children}</div>
);

export const CardHeader = ({ title, hint, actions }: { title: string; hint?: string; actions?: ReactNode }) => (
  <div className="flex items-start justify-between gap-4 px-5 md:px-6 pt-5 md:pt-6">
    <div>
      <h2 className="font-serif-display text-2xl text-tx leading-tight">{title}</h2>
      {hint && <p className="text-[13px] text-txf mt-1">{hint}</p>}
    </div>
    {actions}
  </div>
);

export const Field = ({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) => (
  <label className={`block ${className}`}>
    <span className="block text-[11px] tracking-[2px] uppercase text-txf mb-2">{label}</span>
    {children}
    {hint && <span className="block text-[12px] text-txf mt-1.5">{hint}</span>}
  </label>
);

/** English / বাংলা switch for pages that edit both languages. */
export const LangTabs = ({ lang, onChange }: { lang: "en" | "bn"; onChange: (l: "en" | "bn") => void }) => (
  <div className="inline-flex rounded-full border border-white/10 p-1">
    {(["en", "bn"] as const).map((l) => (
      <button
        key={l}
        type="button"
        onClick={() => onChange(l)}
        className={`h-8 px-4 rounded-full text-[12px] cursor-pointer transition-colors ${
          lang === l ? "bg-[hsl(var(--gold))] text-[hsl(var(--background))]" : "text-txm hover:text-tx"
        }`}
      >
        {l === "en" ? "English" : "বাংলা"}
      </button>
    ))}
  </div>
);

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer",
  ghost:
    "inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full border border-white/10 text-[11px] tracking-[2px] uppercase text-txm hover:text-gold hover:border-[hsl(var(--gold))] disabled:opacity-50 transition-colors cursor-pointer",
  icon: "inline-flex items-center justify-center w-9 h-9 rounded-full text-txm hover:text-tx hover:bg-white/[0.06] transition-colors cursor-pointer",
  danger: "inline-flex items-center justify-center w-9 h-9 rounded-full text-txm hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer",
};
