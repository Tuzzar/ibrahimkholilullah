import { Link } from "react-router-dom";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { openHireModal } from "@/components/HireModal";
import { caseStudies, localizedCaseStudy } from "@/data/caseStudies";
import Scramble from "@/components/fx/Scramble";
import { Seo, useI18n } from "@/i18n";
import { useOverrides } from "@/lib/overrides";

const Services = () => {
  const { t, to, lang } = useI18n();
  const saved = useOverrides().services[lang];
  const c = { ...t.services, items: saved.items ?? t.services.items, faqs: saved.faqs ?? t.services.faqs };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Seo title={c.title} description={c.description} path="/services" ogTitle={c.ogTitle} ogDescription={c.ogDescription}>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Seo>
      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-20 md:pb-24 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">{c.eyebrow}</p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          {c.heading} <em className="italic text-gold">{c.headingAccent}</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[14px] md:text-[15px] text-txm leading-[1.9] max-w-[620px] mx-auto">
          {c.intro}
        </p>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border max-w-6xl mx-auto">
          {c.items.map((s) => (
            <article key={s.n} data-spotlight className="bg-background p-8 md:p-10 hover:bg-bgh transition-colors flex flex-col">
              <p className="font-serif-display text-[13px] tracking-[2px] text-txf mb-4">{s.n}</p>
              <h2 className="font-serif-display text-3xl font-light text-gold mb-3">{s.name}</h2>
              <p className="text-[14px] text-txm leading-[1.8] mb-6">{s.desc}</p>
              <ul className="space-y-2 mb-6 list-none flex-1">
                {s.includes.filter((i) => i.trim()).map((i) => (
                  <li key={i} className="flex gap-3 text-[13.5px] text-tx">
                    <span className="text-gold" aria-hidden>✦</span>
                    {i}
                  </li>
                ))}
              </ul>
              <p className="text-[11.5px] tracking-[2px] uppercase text-txf pt-5 border-t border-border">
                {c.idealFor} <span className="normal-case tracking-normal text-[13px] text-txm">{s.ideal}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-6xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={c.processLabel} /></p>
          <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            {c.processTitle}<br />
            <em className="italic text-gold">{c.processAccent}</em>
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-5 mt-12 border-t border-border max-w-6xl mx-auto list-none">
          {c.steps.map((p, i) => (
            <li key={p.n} className={`py-8 md:px-6 ${i < c.steps.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""}`}>
              <div className="font-serif-display text-4xl font-light text-gold/70 leading-none mb-4">{p.n}</div>
              <h3 className="text-[12px] tracking-[2px] uppercase text-tx mb-2">{p.t}</h3>
              <p className="text-[13.5px] text-txm leading-[1.8]">{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CASE STUDIES */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 max-w-6xl mx-auto">
          <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            {c.workTitle} <em className="italic text-gold">{c.workAccent}</em>
          </h2>
          <Link to={to("/projects")} className="text-[11.5px] tracking-[2px] uppercase font-semibold text-gold hover:opacity-75">
            {c.allProjects}
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {caseStudies.map((cs) => localizedCaseStudy(cs, lang)).map((cs) => (
            <Link key={cs.slug} to={to(`/projects/${cs.slug}`)} data-spotlight className="group block border border-border bg-bgc overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cs.cover}
                  alt={`${cs.title} — ${cs.category} website by Ibrahim Kholilullah`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] tracking-[2px] uppercase text-txf mb-1">{t.categories[cs.category] ?? cs.category}</p>
                <p className="font-serif-display text-xl text-tx group-hover:text-gold transition-colors">{cs.title}</p>
                <p className="text-[11.5px] tracking-[2px] uppercase text-gold mt-3">{c.readCase}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-6xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={c.faqLabel} /></p>
          <div>
            <h2 className="font-serif-display font-light leading-[1.06] mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {c.faqTitle} <em className="italic text-gold">{c.faqAccent}</em>
            </h2>
            <div className="border-t border-border">
              {c.faqs.map((f) => (
                <details key={f.q} className="group border-b border-border py-6">
                  <summary className="flex justify-between items-center gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="font-serif-display text-xl md:text-2xl font-medium text-tx group-open:text-gold transition-colors">
                      {f.q}
                    </span>
                    <span className="text-gold text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="text-[14px] text-txm leading-[1.9] mt-4 max-w-[640px]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-24 md:py-32 text-center">
        <h2 className="font-serif-display font-light italic leading-[1.1] mb-8" style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)" }}>
          {c.ctaTitle}<br />
          <span className="text-gold">{c.ctaAccent}</span>
        </h2>
        <button
          type="button"
          onClick={openHireModal}
          className="inline-block px-8 py-3.5 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-80 transition-opacity cursor-pointer"
        >
          {c.cta}
        </button>
        <a
          href={to("/#estimate")}
          className="inline-block ml-3 mt-3 px-8 py-3.5 border border-border text-[11.5px] tracking-[2.5px] uppercase font-semibold text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-colors"
        >
          {c.estimate}
        </a>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Services;
