import { Link, Navigate, useParams } from "react-router-dom";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { openHireModal } from "@/components/HireModal";
import { caseStudies, caseStudyBySlug, localizedCaseStudy } from "@/data/caseStudies";
import { Seo, localize, useI18n } from "@/i18n";
import { useOverrides } from "@/lib/overrides";

const SITE = "https://ibrahimkholilullah.com";

const CaseStudy = () => {
  const { slug } = useParams();
  const { t, to, lang } = useI18n();
  const l = t.caseStudy;
  const overrides = useOverrides().cases[lang];
  const found = caseStudyBySlug(slug);
  if (!found) return <Navigate to={to("/projects")} replace />;
  const merged = { ...localizedCaseStudy(found, lang), ...overrides[found.slug] };
  // Multi-line admin fields can leave blank lines behind.
  const cs = {
    ...merged,
    approach: merged.approach.filter((x) => x.trim()),
    role: merged.role.filter((x) => x.trim()),
    results: merged.results.filter((x) => x.trim()),
  };
  const category = t.categories[cs.category] ?? cs.category;

  const idx = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const url = `${SITE}${localize(`/projects/${cs.slug}`, lang)}`;
  const title = `${cs.title} — ${l.seoSuffix} | ${lang === "bn" ? "ইব্রাহিম খলিলুল্লাহ" : "Ibrahim Kholilullah"}`;
  const description = `${cs.tagline} ${l.seoHow(cs.title)}`;
  const cover = cs.cover.startsWith("http") ? cs.cover : `${SITE}${cs.cover}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${cs.title} website`,
    headline: title,
    description,
    url,
    image: cover,
    creator: { "@type": "Person", name: "Ibrahim Kholilullah", url: `${SITE}/` },
    about: { "@type": "WebSite", name: cs.title, url: cs.live },
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Seo title={title} description={description} path={`/projects/${cs.slug}`}>
        <meta property="og:type" content="article" />
        <meta property="og:image" content={cover} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Seo>
      <SiteNav />

      {/* HERO */}
      <header className="px-6 md:px-12 pt-36 md:pt-44 pb-14 max-w-6xl mx-auto">
        <Link to={to("/projects")} className="text-[11.5px] tracking-[2.5px] uppercase text-txf hover:text-gold transition-colors">
          {l.back}
        </Link>
        <p className="text-[11.5px] tracking-[3px] uppercase text-gold mt-10 mb-5">
          {l.label} &nbsp;·&nbsp; {category} &nbsp;·&nbsp; {cs.year}
        </p>
        <h1 className="font-serif-display font-light leading-[0.95] tracking-tight" style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}>
          {cs.title}
        </h1>
        <p className="font-serif-display italic text-txm mt-6 max-w-2xl" style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)" }}>
          {cs.tagline}
        </p>
      </header>

      {/* META ROW */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto">
        <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-border">
          <div className="py-6 pr-6 border-r border-border">
            <dt className="text-[11px] tracking-[2.5px] uppercase text-txf mb-2">{l.client}</dt>
            <dd className="text-[14px] text-tx">{cs.title}</dd>
          </div>
          <div className="py-6 px-6 md:border-r border-border">
            <dt className="text-[11px] tracking-[2.5px] uppercase text-txf mb-2">{l.industry}</dt>
            <dd className="text-[14px] text-tx">{category}</dd>
          </div>
          <div className="py-6 pr-6 md:px-6 border-t md:border-t-0 border-r border-border">
            <dt className="text-[11px] tracking-[2.5px] uppercase text-txf mb-2">{l.role}</dt>
            <dd className="text-[14px] text-tx">{cs.role.join(", ")}</dd>
          </div>
          <div className="py-6 px-6 border-t md:border-t-0 border-border">
            <dt className="text-[11px] tracking-[2.5px] uppercase text-txf mb-2">{l.liveSite}</dt>
            <dd>
              <a href={cs.live} target="_blank" rel="noopener noreferrer" className="text-[14px] text-gold hover:opacity-75 break-all">
                {cs.live.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* COVER */}
      <section className="px-6 md:px-12 py-14 max-w-6xl mx-auto">
        <div className="border border-border overflow-hidden">
          <img src={cs.cover} alt={`${cs.title} website designed by Ibrahim Kholilullah`} className="w-full h-auto" />
        </div>
      </section>

      {/* STORY */}
      <section className="px-6 md:px-12 pb-20 max-w-6xl mx-auto space-y-16">
        {[
          { label: l.overview, body: cs.overview },
          { label: l.challenge, body: cs.challenge },
        ].map((b) => (
          <div key={b.label} className="grid md:grid-cols-[190px_1fr] gap-4 md:gap-16">
            <h2 className="text-[11.5px] tracking-[3px] uppercase text-txf pt-2">{b.label}</h2>
            <p className="font-serif-display font-medium text-tx leading-[1.5] max-w-3xl" style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)" }}>
              {b.body}
            </p>
          </div>
        ))}

        <div className="grid md:grid-cols-[190px_1fr] gap-4 md:gap-16">
          <h2 className="text-[11.5px] tracking-[3px] uppercase text-txf pt-2">{l.approach}</h2>
          <ol className="space-y-5 max-w-3xl list-none">
            {cs.approach.map((a, i) => (
              <li key={a} className="flex gap-5 text-[15px] text-txm leading-[1.8]">
                <span className="font-serif-display text-gold text-xl leading-[1.4] shrink-0">{String(i + 1).padStart(2, "0")}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>

        <div className="grid md:grid-cols-[190px_1fr] gap-4 md:gap-16">
          <h2 className="text-[11.5px] tracking-[3px] uppercase text-txf pt-2">{l.built}</h2>
          <div className="grid sm:grid-cols-2 gap-px bg-border border border-border max-w-3xl">
            {cs.features.map((f) => (
              <div key={f.t} data-spotlight className="bg-background p-6">
                <h3 className="font-serif-display text-xl text-gold mb-2">{f.t}</h3>
                <p className="text-[13.5px] text-txm leading-[1.8]">{f.d}</p>
              </div>
            ))}
          </div>
        </div>

        {cs.results.length > 0 && (
          <div className="grid md:grid-cols-[190px_1fr] gap-4 md:gap-16">
            <h2 className="text-[11.5px] tracking-[3px] uppercase text-txf pt-2">{l.results}</h2>
            <ul className="space-y-3 max-w-3xl list-none">
              {cs.results.map((r) => (
                <li key={r} className="font-serif-display text-2xl text-tx">
                  <span className="text-gold mr-3">✦</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* CTA + NEXT */}
      <section className="px-6 md:px-12 py-20 border-t border-border">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-end">
          <div>
            <h2 className="font-serif-display font-light italic leading-[1.1] mb-6" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
              {l.ctaTitle}<br />
              <span className="text-gold">{l.ctaAccent}</span>
            </h2>
            <button
              type="button"
              onClick={openHireModal}
              className="px-7 py-3.5 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-80 cursor-pointer"
            >
              {l.cta}
            </button>
          </div>
          <Link to={to(`/projects/${next.slug}`)} className="group md:text-right">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-2">{l.next}</p>
            <p className="font-serif-display font-light text-tx group-hover:text-gold transition-colors" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
              {next.title} →
            </p>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default CaseStudy;
