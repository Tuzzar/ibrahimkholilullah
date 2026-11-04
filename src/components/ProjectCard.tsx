import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { caseStudyPathFor } from "@/data/caseStudies";
import { useI18n } from "@/i18n";

const aspectClass: Record<Project["aspect"], string> = {
  tall: "aspect-[3/4]",
  short: "aspect-[4/5]",
  wide: "aspect-[5/4]",
};

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { t, to } = useI18n();
  const caseStudyPath = caseStudyPathFor(project.title);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("fade-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="fade-init mb-6 break-inside-avoid group relative"
      style={{ transitionDelay: `${(index % 6) * 80}ms` }}
    >
      <div data-spotlight className="relative overflow-hidden border border-border/60 bg-[hsl(var(--bgc))]">
        {/* Image */}
        <div className={`relative overflow-hidden ${aspectClass[project.aspect]}`}>
          <img
            src={project.cover}
            alt={`${project.title} — ${project.category} project by Ibrahim Kholilullah`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

          {/* Gold corner accents — reveal on hover */}
          <span className="absolute top-3 left-3 w-5 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute top-3 left-3 w-px h-5 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute bottom-3 right-3 w-5 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute bottom-3 right-3 w-px h-5 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Category micro tag */}
          <span className="absolute top-4 right-4 text-[10.5px] tracking-[2.5px] uppercase font-medium text-gold/90 px-2 py-1 bg-background/60 backdrop-blur-sm">
            {t.categories[project.category] ?? project.category}
          </span>

          {/* Info — always visible at bottom */}
          <div className="absolute left-0 right-0 bottom-0 p-5 md:p-6">
            <h3 className="font-serif-display text-2xl md:text-[26px] font-medium text-tx leading-tight transition-transform duration-500 group-hover:-translate-y-1">
              {project.title}
            </h3>

            {/* Action row — slide up on hover */}
            <div className="flex items-center gap-4 mt-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0 transition-all duration-500">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(project.live!, "_blank", "noopener,noreferrer");
                  }}
                  className="text-[11.5px] tracking-[2px] uppercase font-medium text-tx hover:text-gold flex items-center gap-1.5 transition-colors"
                >
                  {t.common.liveSite} <span aria-hidden>↗</span>
                </a>
              )}
              {caseStudyPath ? (
                <Link
                  to={to(caseStudyPath)}
                  className="text-[11.5px] tracking-[2px] uppercase font-medium text-gold hover:opacity-75 flex items-center gap-1.5 transition-colors"
                >
                  {t.common.caseStudyShort} <span aria-hidden>→</span>
                </Link>
              ) : (
                project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    className="text-[11.5px] tracking-[2px] uppercase font-medium text-txm hover:text-gold flex items-center gap-1.5 transition-colors"
                  >
                    {t.common.caseStudyShort} <span aria-hidden>→</span>
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComingSoonCard = () => {
  const { t } = useI18n();
  return (
  <div className="mb-6 break-inside-avoid">
    <div className="relative aspect-[4/5] border border-dashed border-border/60 flex flex-col items-center justify-center text-center px-6 bg-[hsl(var(--bgc))]/40">
      <span className="text-[11.5px] tracking-[3px] uppercase text-gold/80 mb-3">{t.common.next}</span>
      <p className="font-serif-display italic text-xl text-txm">{t.common.comingSoon}</p>
      <span className="mt-4 w-8 h-px bg-border" />
    </div>
  </div>
);
};
