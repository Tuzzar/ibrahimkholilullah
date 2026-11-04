import { openHireModal } from "@/components/HireModal";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Seo, useI18n } from "@/i18n";

const About = () => {
  const a = useI18n().t.about;
  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Seo title={a.title} description={a.description} path="/about" ogTitle={a.ogTitle} ogDescription={a.ogDescription} />
      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-20 md:pb-24 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">
          {a.eyebrow}
        </p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          {a.heading} <em className="italic text-gold">{a.headingAccent}</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[13px] md:text-[14px] tracking-wide text-txm leading-[1.9] max-w-[640px] mx-auto">
          {a.introBefore}<span className="text-gold">{a.introYears}</span>{a.introAfter}
        </p>
      </section>

      {/* INTRO */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">{a.introLabel}</p>
          <div>
            <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {a.introTitle}<br />
              <em className="italic text-gold">{a.introAccent}</em>
            </h2>
            <p className="text-[13.5px] text-txm leading-[1.9] max-w-[560px]">{a.p1}</p>
            <p className="text-[13.5px] text-txm leading-[1.9] max-w-[560px] mt-5">{a.p2}</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">{a.skillsLabel}</p>
          <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            {a.skillsTitle}<br />
            <em className="italic text-gold">{a.skillsAccent}</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-12 border-t border-l border-brs max-w-5xl mx-auto">
          {a.skills.map((s, i) => (
            <div key={s} data-spotlight className="p-7 border-b border-r border-brs hover:bg-bgh transition-colors">
              <p className="font-serif-display text-[11.5px] tracking-[2px] text-txf mb-3">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-serif-display text-lg font-medium text-gold">{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">{a.whyLabel}</p>
          <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            {a.whyTitle}<br />
            <em className="italic text-gold">{a.whyAccent}</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-12 border-t border-l border-brs max-w-5xl mx-auto">
          {a.reasons.map((r, i) => (
            <div key={r.t} data-spotlight className="p-8 border-b border-r border-brs hover:bg-bgh transition-colors">
              <p className="font-serif-display text-3xl font-light text-txf mb-3">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="text-[11.5px] tracking-[2px] uppercase text-tx mb-2">{r.t}</p>
              <p className="text-[13px] text-txm leading-[1.8]">{r.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-24 md:py-32 text-center border-b border-border">
        <h2
          className="font-serif-display font-light italic leading-[1.1] mb-8"
          style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)" }}
        >
          {a.ctaTitle}<br />
          <span className="text-gold">{a.ctaAccent}</span>
        </h2>
        <button
          type="button"
          onClick={openHireModal}
          className="inline-block px-8 py-3.5 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-80 transition-opacity cursor-pointer"
        >
          {a.cta}
        </button>
      </section>

      <SiteFooter />
    </div>
  );
};

export default About;