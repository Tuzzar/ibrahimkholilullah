import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ComingSoonCard, ProjectCard } from "@/components/ProjectCard";
import { categories, projects as fallbackProjects, type Project } from "@/data/projects";
import { supabase } from "@/integrations/supabase/client";
import { openHireModal } from "@/components/HireModal";
import SiteNav from "@/components/SiteNav";

const EMAIL = "ibrahimkholilullah321@gmail.com";

const useFadeIn = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("fade-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
};

const Projects = () => {
  const [filter, setFilter] = useState<string>("All");
  const [gridKey, setGridKey] = useState(0);
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);

  const availableCategories = useMemo(() => {
    const set = new Set<string>(["All", "E-commerce", "Institute", "Portfolio", "Agency"]);
    projects.forEach((p) => {
      if (p.category?.trim()) set.add(p.category.trim());
    });
    return Array.from(set);
  }, [projects]);

  useEffect(() => {
    supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("order_index", { ascending: true })
      .then(({ data }) => {
        if (data && data.length) {
          setProjects(
            data.map((p: any) => ({
              id: p.id,
              title: p.title,
              category: p.category,
              cover: p.cover,
              aspect: p.aspect,
              live: p.live_url ?? undefined,
              caseStudy: p.case_study_url ?? undefined,
            }))
          );
        }
      });
  }, []);


  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  const heroRef = useFadeIn();

  const handleFilter = (c: string) => {
    setFilter(c);
    setGridKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>Selected Projects — Ibrahim Kholilullah | Web Design Portfolio</title>
        <meta name="description" content="Browse 22+ websites, landing pages, and brand systems shipped by Ibrahim Kholilullah for clients worldwide." />
        <link rel="canonical" href="https://ibrahimkholilullah.com/projects" />
        <meta property="og:url" content="https://ibrahimkholilullah.com/projects" />
        <meta property="og:title" content="Selected Projects — Ibrahim Kholilullah" />
        <meta property="og:description" content="Browse 22+ websites, landing pages, and brand systems shipped for clients worldwide." />
      </Helmet>
      <SiteNav />

      {/* HERO */}
      <header className="pt-40 pb-16 px-6 md:px-12 border-b border-border">
        <div ref={heroRef} className="fade-init max-w-6xl mx-auto">
          <span className="text-[11.5px] tracking-[3px] uppercase text-gold font-medium">Portfolio · 2019–2026</span>
          <h1 className="font-serif-display text-5xl md:text-7xl lg:text-8xl font-light text-tx leading-[1.05] mt-5">
            Selected <em className="italic text-gold/90">Work</em>
          </h1>
          <p className="mt-6 max-w-xl text-txm leading-relaxed">
            A curated archive of websites, landing pages, and brand systems shipped for clients across the world.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 px-4 py-2 border border-border text-[11.5px] tracking-[2px] uppercase text-txm">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            {projects.length.toString().padStart(2, "0")} Featured · 22+ Sites Delivered
          </div>
        </div>
      </header>

      {/* FILTER BAR */}
      <section className="sticky top-[68px] z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-4 flex gap-1 md:gap-2 overflow-x-auto scrollbar-none">
          {availableCategories.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => handleFilter(c)}
                className={`relative whitespace-nowrap px-4 py-2 text-[11.5px] tracking-[2.5px] uppercase font-medium transition-colors ${
                  active ? "text-gold" : "text-txm hover:text-tx"
                }`}
              >
                {c}
                <span
                  className={`absolute left-3 right-3 -bottom-px h-px bg-gold transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div key={gridKey} className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
            {filter === "All" && <ComingSoonCard />}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-txm py-20 font-serif-display italic text-xl">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-6 md:px-12 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[11.5px] tracking-[3px] uppercase text-gold font-medium">Let's collaborate</span>
          <h2 className="font-serif-display text-4xl md:text-6xl font-light text-tx leading-[1.1] mt-5">
            Have a project <em className="italic text-gold/90">in mind?</em>
          </h2>
          <p className="text-txm mt-6 max-w-lg mx-auto">
            From the first concept to launch day — let's craft something memorable together.
          </p>
          <button
            type="button"
            onClick={openHireModal}
            className="inline-block mt-10 px-8 py-4 border border-[hsl(var(--gold))] text-[11px] tracking-[3px] uppercase font-semibold text-gold hover:bg-gold hover:text-background transition-all cursor-pointer"
          >
            Hire Me
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 md:px-12 py-8 text-center text-[11.5px] tracking-[2px] uppercase text-txf">
        © 2026 Ibrahim Kholilullah — Personal Studio
      </footer>
    </div>
  );
};

export default Projects;