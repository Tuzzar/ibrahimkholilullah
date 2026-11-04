import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { usePublishedProjects } from "@/lib/projects";
import portrait from "@/assets/ibrahim-portrait.jpg";
import MagneticButton from "@/components/MagneticButton";
import CountUp from "@/components/CountUp";
import Marquee from "@/components/Marquee";
import { openHireModal } from "@/components/HireModal";
import { useSiteContent } from "@/lib/siteContent";
import { Seo, useI18n } from "@/i18n";
import { useOverrides } from "@/lib/overrides";
import SiteFooter from "@/components/SiteFooter";
import { caseStudyPathFor } from "@/data/caseStudies";
import SiteNav from "@/components/SiteNav";
import Scramble from "@/components/fx/Scramble";
import HeroBuild from "@/components/fx/HeroBuild";
import Estimator from "@/components/Estimator";
import Showcase from "@/components/Showcase";
import Stack from "@/components/Stack";

const DEFAULT_POSTS = [
  {
    title: "Ibrahim Kholilullah: Custom Web Developer & UI/UX Designer in Dhaka",
    slug: "ibrahim-kholilullah-web-designer-dhaka",
    excerpt: "Meet Ibrahim Kholilullah — a Dhaka-based developer who designs and codes websites, web apps, admin dashboards and e-commerce systems from scratch.",
    published_at: "2026-09-18T17:00:00.000Z",
  },
  {
    title: "ইব্রাহিম খলিলুল্লাহ — ঢাকার কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার",
    slug: "ibrahim-kholilullah-dhaka-web-designer-bangla",
    excerpt: "ইব্রাহিম খলিলুল্লাহ একজন পেশাদার ওয়েব ডিজাইনার যিনি ঢাকা থেকে বাংলাদেশের শত শত ব্যবসাপ্রতিষ্ঠানকে অনলাইনে সাফল্য পেতে সাহায্য করছেন।",
    published_at: "2026-09-18T17:00:00.000Z",
  },
  {
    title: "Ibrahim's Guide: How to Build a Website That Gets Real Clients in Bangladesh",
    slug: "how-to-build-website-get-clients-bangladesh",
    excerpt: "A practical, honest guide from Ibrahim Kholilullah on what makes a business website actually work in the Bangladeshi market.",
    published_at: "2026-09-18T17:00:00.000Z",
  },
];

const EMAIL = "ibrahimkholilullah321@gmail.com";
const WHATSAPP_NUM = "+8801758891503";
const WHATSAPP_LINK = "https://wa.me/8801758891503";
const FACEBOOK = "https://www.facebook.com/ibrahimkholilullah76";
const INSTAGRAM = "https://www.instagram.com/ibrahimkholilullah.official";
const INSTAGRAM_HANDLE = "@ibrahimkholilullah.official";
const LINKEDIN = "https://www.linkedin.com/in/ibrahimofficail/";
const THREADS = "https://www.threads.com/@ibrahimkholilullah.official";
const PINTEREST = "https://www.pinterest.com/ibrahimkholilullahofficial/";
const NEXNISH = "https://nexnish.com/";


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
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
};

const Fade = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useFadeIn();
  return (
    <div ref={ref} className={`fade-init ${className}`}>
      {children}
    </div>
  );
};

const Index = () => {
  const content = useSiteContent();
  const { t, to, lang, dateLocale } = useI18n();
  const h = t.home;
  const homeServices = useOverrides().services[lang].home ?? h.services;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 400);
    return () => window.clearTimeout(t);
  }, []);
  const { hero, about, contact } = content;
  const visibleTestimonials = content.testimonials.filter((t) => t.visible && t.quote.trim());
  const [recentPosts, setRecentPosts] = useState<{ title: string; slug: string; excerpt: string; published_at: string | null; created_at?: string }[]>(DEFAULT_POSTS);
  const loadedProjects = usePublishedProjects();
  const allProjects = loadedProjects ?? [];
  const clients = allProjects.filter((p) => p.title.toLowerCase() !== "nexnish" && p.live);


  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("title, slug, excerpt, published_at, created_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setRecentPosts(data);
        }
      });
  }, []);


  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Seo title={h.title} description={h.description} path="/" ogTitle={h.ogTitle} ogDescription={h.ogDescription} />
      {/* Film grain texture overlay */}
      <div className="film-grain" aria-hidden />
      <SiteNav />

      {/* HERO */}
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-end px-6 md:px-12 pt-28 pb-20 md:pb-24 relative overflow-hidden"
      >
        {/* Portrait — top left, blended into dark, no border/circle */}
        <div className="absolute top-0 left-0 h-[60vh] lg:h-[100vh] w-full sm:w-[90vw] lg:w-[52vw] pointer-events-none overflow-hidden">
          <img
            src={portrait}
            alt="Ibrahim Kholilullah"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center animate-fade-up"
            style={{
              animationDelay: "0.1s",
              // The photo's background is pure black; "screen" turns that black into the matte page
              // colour while keeping hair and beard detail, so there is no darker patch around it.
              mixBlendMode: "screen",
              filter: "brightness(1.3) contrast(1.08)",
              maskImage:
                "radial-gradient(ellipse 90% 95% at 28% 42%, #000 55%, rgba(0,0,0,0.7) 75%, transparent 95%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 95% at 28% 42%, #000 55%, rgba(0,0,0,0.7) 75%, transparent 95%)",
            }}
          />
          {/* Right-side gradient blend into background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to left, hsl(var(--background)) 0%, hsl(var(--background) / 0.7) 18%, transparent 50%)",
            }}
          />
          {/* Bottom blend */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, hsl(var(--background)) 0%, transparent 35%)",
            }}
          />
        </div>

        <div className="absolute inset-0 hero-noise opacity-[0.025] pointer-events-none" />
        <div
          className="hidden lg:block absolute right-12 top-0 bottom-0 w-px pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 20%, hsl(var(--border)) 50%, transparent 90%)",
          }}
        />

        {/* Content moved to RIGHT side so it doesn't overlap the portrait on the left */}
        <div className="relative w-full lg:w-[50%] lg:ml-auto lg:text-right flex flex-col mt-[36vh] lg:mt-0">
          <div className="order-last lg:order-first mt-12 lg:mt-0 lg:mb-10 flex lg:justify-end animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <HeroBuild />
          </div>
          <p
            className="text-[11px] sm:text-[11.5px] tracking-[2px] sm:tracking-[4px] uppercase text-txf mb-5 lg:mb-6 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Scramble text={hero.eyebrow} duration={1100} />
          </p>
          <h1
            className="font-serif-display font-light leading-[0.9] tracking-tight mb-7"
            style={{ fontSize: "clamp(3.25rem, 7.5vw, 6.5rem)" }}
          >
            <span className="reveal-mask">
              <span style={{ animationDelay: "0.35s" }}>{hero.firstName}</span>
            </span>
            <br />
            <span className="reveal-mask">
              <span style={{ animationDelay: "0.55s" }} className="italic text-gold">
                {hero.lastName}
              </span>
            </span>
          </h1>
          <div
            className="w-[60px] h-px bg-border mb-6 lg:mb-8 animate-fade-up lg:ml-auto"
            style={{ animationDelay: "0.6s" }}
          />
          <p
            className="whitespace-pre-line text-[10.5px] sm:text-[11px] tracking-[1.2px] sm:tracking-[2.5px] uppercase text-txm leading-[2.2] lg:leading-[2.5] animate-fade-up"
            style={{ animationDelay: "0.75s" }}
          >
            {hero.roles}
          </p>
          {/* Phones and tablets: the main actions, right under the name */}
          <div className="lg:hidden flex flex-wrap gap-2.5 mt-7 animate-fade-up" style={{ animationDelay: "0.9s" }}>
            <button
              type="button"
              onClick={openHireModal}
              className="h-12 px-6 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[1.5px] uppercase font-semibold cursor-pointer"
            >
              {t.nav.startProject}
            </button>
            <a
              href="#projects"
              className="inline-flex items-center h-12 px-6 rounded-full border border-border text-[11.5px] tracking-[1.5px] uppercase font-medium text-tx"
            >
              {h.seeWork}
            </a>
          </div>
        </div>

        <div className="hidden lg:flex absolute left-11 bottom-12 flex-col items-center gap-2">
          <span className="text-[10.5px] tracking-[3px] uppercase text-txf [writing-mode:vertical-rl]">
            {t.common.scroll}
          </span>
          <div
            className="w-px h-[60px] animate-scroll-line"
            style={{ background: "linear-gradient(to bottom, hsl(var(--gold)), transparent)" }}
          />
        </div>
      </section>

      {/* STATS */}
      <Fade>
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-border">
          {content.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 sm:py-9 px-3 sm:px-6 text-center border-border ${
                i < 3 ? "md:border-r" : ""
              } ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""}`}
            >
              <CountUp
                end={s.value}
                suffix={s.suffix}
                className="font-serif-display text-4xl sm:text-5xl font-light text-gold leading-none inline-block whitespace-nowrap"
              />
              <div className="text-[10.5px] tracking-[2.5px] uppercase text-txf mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </Fade>

      {/* CLIENTS */}
      <section className="px-6 md:px-12 py-10 border-b border-border">
        <Fade>
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf shrink-0"><Scramble text={h.trustedBy} /></p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 list-none">
              {clients.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif-display text-xl md:text-2xl font-medium text-txm hover:text-gold transition-colors"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Fade>
      </section>

      {/* ABOUT */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="about">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.about} /></p>
            <div>
              <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {about.heading}<br />
                <em className="italic text-gold">{about.headingAccent}</em>
              </h2>
              <p className="text-[13.5px] text-txm leading-[1.9] max-w-[520px]">
                {about.p1}
              </p>
              <p className="text-[13.5px] text-txm leading-[1.9] max-w-[520px] mt-4">
                {about.p2}
              </p>
              <div className="flex flex-wrap gap-2 mt-8">
                {h.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 border border-border text-[11.5px] tracking-[1.5px] uppercase text-txm rounded-full hover:border-[hsl(var(--goldm))] hover:text-gold transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Fade>
      </section>

      {/* MARQUEE STRIP */}
      <Marquee
        items={h.marquee}
      />

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="py-20 md:py-0 border-b border-border" id="projects">
        {loadedProjects === null ? (
          <div className="px-6 md:px-12 py-20 grid md:grid-cols-2 gap-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="aspect-[16/10] rounded-2xl border border-border/70 bg-[hsl(var(--bgc))] animate-pulse" />
            ))}
          </div>
        ) : (
          <Showcase
            projects={allProjects}
            header={
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block animate-pulse" />
                    <p className="text-[11.5px] tracking-[3px] uppercase text-txf"><Scramble text={h.work} /></p>
                  </div>
                  <h2 className="font-serif-display font-light leading-[1.05]" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)" }}>
                    {h.workTitle} <em className="italic text-gold">{h.workAccent}</em>
                  </h2>
                </div>
                <p className="text-[13.5px] text-txm leading-[1.8] max-w-sm md:text-right">
                  {h.workIntro}<span className="hidden md:inline">{h.workHintDesktop}</span><span className="md:hidden">{h.workHintMobile}</span>
                </p>
              </div>
            }
          />
        )}
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="services">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.servicesLabel} /></p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {h.servicesTitle}<br />
              <em className="italic text-gold">{h.servicesAccent}</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-12 border-t border-l border-brs">
            {homeServices.map((s) => (
              <div
                key={s.n}
                data-spotlight className="p-7 border-b border-r border-brs hover:bg-bgh transition-colors"
              >
                <p className="font-serif-display text-[11.5px] tracking-[2px] text-txf mb-4">{s.n}</p>
                <h3 className="font-serif-display text-lg font-medium text-gold mb-2">{s.name}</h3>
                <p className="text-[13px] text-txm leading-[1.8]">{s.desc}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* STACK */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="stack">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 mb-12">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.stackLabel} /></p>
            <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {h.stackTitle}<br />
              <em className="italic text-gold">{h.stackAccent}</em>
            </h2>
          </div>
          <Stack />
        </Fade>
      </section>

      {/* ESTIMATOR */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border scroll-mt-20" id="estimate">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 mb-12">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.estimateLabel} /></p>
            <div>
              <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {h.estimateTitle}<br />
                <em className="italic text-gold">{h.estimateAccent}</em>
              </h2>
              <p className="text-[14px] text-txm leading-[1.8] mt-4 max-w-lg">
                {h.estimateIntro}
              </p>
            </div>
          </div>
          <Estimator />
        </Fade>
      </section>

      {/* PROCESS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="process">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.processLabel} /></p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {h.processTitle}<br />
              <em className="italic text-gold">{h.processAccent}</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 mt-10 border-t border-border">
            {h.process.map((p, i) => (
              <div
                key={p.n}
                className={`py-7 sm:py-8 sm:px-8 lg:px-12 border-border ${i < h.process.length - 1 ? "border-b sm:border-b-0 md:border-r" : ""} ${i % 2 === 0 ? "sm:border-r" : ""}`}
              >
                <div className="font-serif-display text-4xl font-light text-txf leading-none mb-4">
                  {p.n}
                </div>
                <h3 className="text-[11.5px] tracking-[2px] uppercase text-tx mb-2">{p.t}</h3>
                <p className="text-[13px] text-txm leading-[1.9] sm:max-w-[220px]">{p.d}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* TESTIMONIALS */}
      {visibleTestimonials.length > 0 && (
        <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="testimonials">
          <Fade>
            <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
              <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.testimonialsLabel} /></p>
              <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {h.testimonialsTitle}<br />
                <em className="italic text-gold">{h.testimonialsAccent}</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-12 border border-border bg-border">
              {visibleTestimonials.map((r) => (
                <figure key={r.name + r.quote.slice(0, 12)} data-spotlight className="relative flex flex-col bg-background p-8 md:p-10">
                  <span aria-hidden className="font-serif-display text-6xl leading-none text-gold/60 mb-4">“</span>
                  <blockquote className="font-serif-display text-xl md:text-[1.35rem] font-medium text-tx leading-[1.55] flex-1">
                    {r.quote}
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-border">
                    <p className="text-[13px] text-tx">{r.name}</p>
                    <p className="text-[11.5px] tracking-[2px] uppercase text-txf mt-1">{r.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Fade>
        </section>
      )}

      {/* NEXNISH — AGENCY */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -right-10 top-1/2 -translate-y-1/2 font-serif-display italic text-gold/[0.05] leading-none pointer-events-none select-none"
          style={{ fontSize: "clamp(8rem, 22vw, 20rem)" }}
        >
          NexNish
        </div>
        <Fade>
          <div className="relative grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.agencyLabel} /></p>
            <div className="max-w-2xl">
              <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {h.agencyTitle}<br />
                <em className="italic text-gold">{h.agencyAccent}</em>
              </h2>
              <p className="text-[14px] text-txm leading-[1.9] max-w-[560px]">
                {h.agencyBefore}<strong className="text-tx font-normal">NexNish</strong>{h.agencyAfter}
              </p>
              <a
                href={NEXNISH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mt-8 px-6 py-3 border border-[hsl(var(--gold))] text-[11.5px] tracking-[2.5px] uppercase font-semibold text-gold hover:bg-[hsl(var(--gold))] hover:text-background transition-all group"
              >
                <span>{h.agencyCta}</span>
                <span aria-hidden className="group-hover:translate-x-1 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </Fade>
      </section>

      {/* BLOG / JOURNAL PREVIEW */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="blog">
        <Fade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-3"><Scramble text={h.blogLabel} /></p>
              <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {h.blogTitle} <em className="italic text-gold">{h.blogAccent}</em>
              </h2>
            </div>
            <Link
              to={to("/blog")}
              className="inline-flex items-center gap-2 text-[11.5px] tracking-[2px] uppercase font-semibold text-gold hover:opacity-75 transition-opacity"
            >
              {h.blogAll}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-border">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                to={to(`/blog/${post.slug}`)}
                data-spotlight className="group flex flex-col p-7 md:p-8 bg-background hover:bg-bgh transition-colors"
              >
                <p className="text-[10.5px] tracking-[2.5px] uppercase text-txf mb-3">
                  {post.published_at || post.created_at
                    ? new Date(post.published_at || post.created_at!).toLocaleDateString(dateLocale, { day: "numeric", month: "short", year: "numeric" })
                    : h.article}
                </p>
                <h3 className="font-serif-display text-xl font-medium text-tx leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-[12px] text-txm leading-[1.8] flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="mt-6 text-[11.5px] tracking-[2px] uppercase text-gold font-medium">
                  {h.readArticle}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link
              to={to("/blog")}
              className="inline-block px-6 py-3 border border-[hsl(var(--gold))] text-[11.5px] tracking-[2px] uppercase font-semibold text-gold"
            >
              {h.blogAll}
            </Link>
          </div>
        </Fade>
      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="contact">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text={h.contactLabel} /></p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              {h.contactTitle}<br />
              <em className="italic text-gold">{h.contactAccent}</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-12 items-start">
            <div>
              {[
                ...contact.items.map((i) => ({ l: i.label, v: i.value, h: i.href, ext: /^https?:/.test(i.href), open: false })),
                { l: h.availability, v: contact.availability, h: "", ext: false, open: true },
              ].map((c) => (
                c.h ? (
                  <a
                    key={c.l}
                    href={c.h}
                    target={c.ext ? "_blank" : undefined}
                    rel={c.ext ? "noreferrer noopener" : undefined}
                    onClick={(e) => {
                      if (c.ext) {
                        e.preventDefault();
                        window.open(c.h, "_blank", "noopener,noreferrer");
                      }
                    }}
                    className="py-5 border-b border-border flex justify-between items-center gap-4 group cursor-pointer"
                  >
                    <span className="text-[11.5px] tracking-[2px] uppercase text-txf shrink-0">
                      {c.l}
                    </span>
                    <span className="text-[13px] text-txm group-hover:text-gold transition-colors text-right break-all">
                      {c.v}
                    </span>
                  </a>
                ) : (
                  <div
                    key={c.l}
                    className="py-5 border-b border-border flex justify-between items-center gap-4"
                  >
                    <span className="text-[11.5px] tracking-[2px] uppercase text-txf shrink-0">
                      {c.l}
                    </span>
                    <span
                      className={`text-[13px] text-right ${
                        c.open ? "text-[hsl(120_18%_51%)]" : "text-txm"
                      }`}
                    >
                      {c.v}
                    </span>
                  </div>
                )
              ))}
            </div>

            <div className="bg-bgc border border-border p-8 md:p-10">
              <p className="font-serif-display text-3xl font-light italic text-gold mb-4 leading-tight">
                {contact.cardTitle}
              </p>
              <p className="text-[13px] text-txm leading-[1.9] mb-7">
                {contact.cardText}
              </p>
              <MagneticButton
                onClick={openHireModal}
                className="px-7 py-3 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-medium hover:opacity-80 cursor-pointer"
              >
                {contact.buttonLabel}
              </MagneticButton>
            </div>
          </div>
        </Fade>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
