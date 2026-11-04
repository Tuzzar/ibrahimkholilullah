import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { caseStudyPathFor } from "@/data/caseStudies";
import { useI18n } from "@/i18n";

/** Full-page screenshots in /public/projects/full (see scripts/capture-projects.mjs). */
const FULL = new Set([
  "ibn-mobarak-art-gallery",
  "byat-al-qalam",
  "nuqtah-naturals",
  "nuqtah-institute",
  "osman-al-ahnaf",
  "nexnish",
  "withu-bd",
]);
const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const imageFor = (p: Project) => (FULL.has(slugOf(p.title)) ? `/projects/full/${slugOf(p.title)}.webp` : p.cover);
const hostOf = (url?: string) => (url ? url.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : "");

const Card = ({ p, i, total }: { p: Project; i: number; total: number }) => {
  const { t, to } = useI18n();
  const caseStudy = caseStudyPathFor(p.title);
  const full = FULL.has(slugOf(p.title));
  return (
    <article className="group shrink-0 w-[84vw] sm:w-[70vw] md:w-[min(54vw,780px,calc((100vh-330px)*1.6))] snap-center">
      {/* Browser frame */}
      <div data-spotlight className="rounded-2xl border border-white/[0.08] bg-[hsl(var(--bgc))] overflow-hidden shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 px-4 h-9 border-b border-white/[0.06]">
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="mx-auto px-3 py-0.5 rounded-md bg-white/[0.04] font-mono text-[11px] text-txf truncate max-w-[60%]">
            {hostOf(p.live) || p.title}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-background">
          <img
            src={p.cover}
            alt={`${p.title} — ${p.category} website by Ibrahim Kholilullah`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {full && (
            <img
              src={imageFor(p)}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-[opacity,object-position] duration-[400ms,6000ms] ease-in-out group-hover:opacity-100 group-hover:object-bottom"
            />
          )}
          {full && (
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur text-[10px] tracking-[2px] uppercase text-txf opacity-100 group-hover:opacity-0 transition-opacity hidden md:inline">
              {t.common.hoverScroll}
            </span>
          )}
        </div>
      </div>

      {/* Caption */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-5">
        <div>
          <p className="text-[11px] tracking-[2.5px] uppercase text-txf">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} &nbsp;·&nbsp; <span className="text-gold">{t.categories[p.category] ?? p.category}</span>
          </p>
          <h3 className="font-serif-display text-3xl md:text-4xl font-light text-tx mt-1.5">{p.title}</h3>
        </div>
        <div className="flex gap-2 shrink-0">
          {caseStudy && (
            <Link
              to={to(caseStudy)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-90"
            >
              {t.common.caseStudy}
            </Link>
          )}
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-border text-[11px] tracking-[2px] uppercase text-txm hover:text-gold hover:border-[hsl(var(--gold))]"
            >
              {t.common.live}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

/**
 * Desktop: the section pins and vertical scrolling moves the projects sideways.
 * Mobile / touch: a regular swipeable carousel.
 */
const Showcase = ({ projects, header }: { projects: Project[]; header: React.ReactNode }) => {
  const { t, to } = useI18n();
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [x, setX] = useState(0);
  const [height, setHeight] = useState<number | undefined>();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (hover: hover)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned || !track.current || !outer.current) {
      setHeight(undefined);
      setX(0);
      return;
    }
    const measure = () => {
      const distance = Math.max(0, track.current!.scrollWidth - window.innerWidth);
      setHeight(window.innerHeight + distance);
      return distance;
    };
    let distance = measure();
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = outer.current!.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, -top / Math.max(1, distance)));
        setX(-p * distance);
      });
    };
    const onResize = () => {
      distance = measure();
      onScroll();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned, projects.length]);

  return (
    <div ref={outer} style={pinned && height ? { height } : undefined} className="relative">
      <div className={pinned ? "sticky top-0 h-screen flex flex-col justify-center overflow-hidden" : ""}>
        <div className="px-6 md:px-12 mb-10 md:mb-12">{header}</div>
        <div
          ref={track}
          className={`flex gap-6 md:gap-10 px-6 md:px-12 ${
            pinned ? "will-change-transform" : "overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          }`}
          style={pinned ? { transform: `translate3d(${x}px,0,0)` } : undefined}
        >
          {projects.map((p, i) => (
            <Card key={p.id} p={p} i={i} total={projects.length} />
          ))}
          <Link
            to={to("/projects")}
            className="shrink-0 w-[60vw] sm:w-[40vw] md:w-[28vw] snap-center rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center p-8 hover:border-[hsl(var(--gold))] transition-colors group"
          >
            <span className="font-serif-display text-3xl md:text-4xl text-tx group-hover:text-gold transition-colors">{t.common.allProjects}</span>
            <span className="mt-3 text-[11px] tracking-[2.5px] uppercase text-gold">{t.common.explore}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
