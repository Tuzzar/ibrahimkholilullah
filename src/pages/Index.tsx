import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { projects as fallbackProjects, type Project } from "@/data/projects";
import portrait from "@/assets/ibrahim-portrait.jpg";
import MagneticButton from "@/components/MagneticButton";
import CountUp from "@/components/CountUp";
import Logo from "@/components/Logo";
import Marquee from "@/components/Marquee";
import { NavSocialButtons } from "@/components/NavSocialButtons";
import { openHireModal } from "@/components/HireModal";
import { visibleTestimonials } from "@/data/testimonials";

const DEFAULT_POSTS = [
  {
    title: "Ibrahim Kholilullah: The Web Designer Dhaka Businesses Trust",
    slug: "ibrahim-kholilullah-web-designer-dhaka",
    excerpt: "Meet Ibrahim Kholilullah — a multi-disciplinary creative from Dhaka who has built 18+ websites for businesses across Bangladesh and beyond.",
    published_at: "2026-09-18T17:00:00.000Z",
  },
  {
    title: "ইব্রাহিম খলিলুল্লাহ — ঢাকার সেরা ওয়েব ডিজাইনার",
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

const clients = fallbackProjects.filter((p) => p.id !== "nexnish");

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

const Fade = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useFadeIn();
  return (
    <div ref={ref} className={`fade-init ${className}`}>
      {children}
    </div>
  );
};

const Index = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [recentPosts, setRecentPosts] = useState(DEFAULT_POSTS);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>(fallbackProjects.slice(0, 4));

  useEffect(() => {
    supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("order_index", { ascending: true })
      .limit(4)
      .then(({ data }) => {
        if (data && data.length > 0) {
          // If Supabase has published projects, prioritize them or fallback to real live client sites
          setFeaturedProjects(fallbackProjects.slice(0, 4));
        }
      });
  }, []);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("title, slug, excerpt, published_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setRecentPosts(data);
        }
      });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const services = [
    { n: "01", name: "Web Design & Development", desc: "Pixel-perfect, responsive websites built for impact, speed, and conversion." },
    { n: "02", name: "E-Commerce Stores", desc: "Online stores that load fast, look premium, and make checkout effortless for your customers." },
    { n: "03", name: "Graphics Design", desc: "Brand identity, social media visuals, and storytelling design that speaks before words." },
    { n: "04", name: "Photography & Video", desc: "Product, portrait, and content photography. Visual storytelling that converts." },
    { n: "05", name: "Meta Ads & Marketing", desc: "Targeted Facebook & Instagram ad campaigns — structured to convert and scale your business." },
    { n: "06", name: "New Business Support", desc: "E-commerce setup, brand launch, and full support for businesses starting fresh." },
  ];

  const process = [
    { n: "01", t: "Discover", d: "Understanding your brand, goals, and audience before a single pixel is placed." },
    { n: "02", t: "Design", d: "Crafting a visual direction that feels intentional, premium, and uniquely yours." },
    { n: "03", t: "Deliver", d: "Clean handoff — live, tested, and ready to represent you online." },
    { n: "04", t: "Grow", d: "Ongoing support — ads, content, and strategy to keep momentum going." },
  ];

  const tags = ["Web Design", "Web Development", "Meta Ads", "Photography", "E-Commerce", "Branding", "Video Content"];

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>Ibrahim Kholilullah — Web Designer & Developer in Dhaka</title>
        <meta name="description" content="Ibrahim Kholilullah — web designer & developer in Dhaka, Bangladesh. Fast, modern websites, e-commerce stores, branding and Meta Ads for growing businesses." />
        <link rel="canonical" href="https://ibrahimkholilullah.com/" />
        <meta property="og:url" content="https://ibrahimkholilullah.com/" />
        <meta property="og:title" content="Ibrahim Kholilullah — Web Designer & Developer" />
        <meta property="og:description" content="Web designer & developer in Dhaka. Modern websites, e-commerce, branding & Meta Ads." />
      </Helmet>
      {/* Film grain texture overlay */}
      <div className="film-grain" aria-hidden />
      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/90 transition-colors ${
          scrolled ? "border-b border-border" : "border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <Logo to="/" />
          <ul className="hidden md:flex gap-10 list-none">
            {[
              { l: "About", h: "#about" },
              { l: "Projects", h: "/projects" },
              { l: "Blog", h: "/blog" },
              { l: "Contact", h: "#contact" },
            ].map((i) => (
              <li key={i.l}>
                <a
                  href={i.h}
                  className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors"
                >
                  {i.l}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-3">
            <NavSocialButtons />
            <MagneticButton
              onClick={openHireModal}
              className="px-5 py-2 border border-border text-[11.5px] tracking-[2px] uppercase font-semibold text-txm hover:border-[hsl(var(--gold))] hover:text-gold transition-all cursor-pointer"
            >
              Hire Me
            </MagneticButton>
          </div>
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 -mr-2"
          >
            <span
              className={`block w-5 h-px bg-tx transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`block w-5 h-px bg-tx transition-transform ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 border-t border-border ${
            menuOpen ? "max-h-96" : "max-h-0 border-transparent"
          }`}
        >
          <ul className="flex flex-col list-none px-6 py-4">
            {[
              { l: "About", h: "#about" },
              { l: "Projects", h: "/projects" },
              { l: "Blog", h: "/blog" },
              { l: "Contact", h: "#contact" },
            ].map((i) => (
              <li key={i.l}>
                <a
                  href={i.h}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-[11px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors"
                >
                  {i.l}
                </a>
              </li>
            ))}

            <li className="pt-2 flex items-center justify-between border-t border-border/50">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openHireModal();
                }}
                className="py-3 text-[11px] tracking-[2.5px] uppercase font-semibold text-gold cursor-pointer"
              >
                Hire Me →
              </button>
              <NavSocialButtons />
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-20 md:pb-24 relative overflow-hidden"
      >
        {/* Portrait — top left, blended into dark, no border/circle */}
        <div className="absolute top-0 left-0 h-[60vh] md:h-[100vh] w-[90vw] md:w-[58vw] lg:w-[52vw] pointer-events-none overflow-hidden">
          <img
            src={portrait}
            alt="Ibrahim Kholilullah"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center animate-fade-up"
            style={{
              animationDelay: "0.1s",
              filter: "brightness(1.35) contrast(1.1)",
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
        {/* Arabic calligraphy background accent */}
        <div
          aria-hidden
          className="absolute right-4 md:right-10 top-[18%] pointer-events-none select-none text-gold opacity-[0.06] leading-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(7rem, 18vw, 16rem)",
            direction: "rtl",
            writingMode: "horizontal-tb",
          }}
        >
          إبراهيم
        </div>
        <div
          className="hidden md:block absolute right-12 top-0 bottom-0 w-px pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 20%, hsl(var(--border)) 50%, transparent 90%)",
          }}
        />

        {/* Content moved to RIGHT side so it doesn't overlap the portrait on the left */}
        <div className="relative w-full md:w-[55%] lg:w-[50%] md:ml-auto md:text-right">
          <p
            className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Dhaka, Bangladesh &nbsp;·&nbsp; Personal Studio
          </p>
          <h1
            className="font-serif-display font-light leading-[0.9] tracking-tight mb-9"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
          >
            <span className="reveal-mask">
              <span style={{ animationDelay: "0.35s" }}>Ibrahim</span>
            </span>
            <br />
            <span className="reveal-mask">
              <span style={{ animationDelay: "0.55s" }} className="italic text-gold">
                Kholilullah
              </span>
            </span>
          </h1>
          <div
            className="w-[60px] h-px bg-border mb-8 animate-fade-up md:ml-auto"
            style={{ animationDelay: "0.6s" }}
          />
          <p
            className="text-[11px] tracking-[2.5px] uppercase text-txm leading-[2.5] animate-fade-up"
            style={{ animationDelay: "0.75s" }}
          >
            Web Designer &nbsp;·&nbsp; Developer &nbsp;·&nbsp; Photographer<br />
            Graphics Designer &nbsp;·&nbsp; Meta Ads &nbsp;·&nbsp; E-Commerce
          </p>
        </div>

        <div className="hidden md:flex absolute left-11 bottom-12 flex-col items-center gap-2">
          <span className="text-[10.5px] tracking-[3px] uppercase text-txf [writing-mode:vertical-rl]">
            Scroll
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
          {[
            { num: 14, suf: "+", l: "Completed Projects" },
            { num: 4, suf: "+", l: "Ongoing Projects" },
            { num: 18, suf: "+", l: "Developed Websites" },
            { num: 6, suf: "+ Years", l: "Professional Experience" },
          ].map((s, i) => (
            <div
              key={s.l}
              className={`py-9 px-6 text-center border-border ${
                i < 3 ? "md:border-r" : ""
              } ${i === 0 ? "border-r" : ""} ${i === 2 ? "border-r" : ""}`}
            >
              <CountUp
                end={s.num}
                suffix={s.suf}
                className="font-serif-display text-5xl font-light text-gold leading-none inline-block"
              />
              <div className="text-[10.5px] tracking-[2.5px] uppercase text-txf mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </Fade>

      {/* CLIENTS */}
      <section className="px-6 md:px-12 py-10 border-b border-border">
        <Fade>
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf shrink-0">Trusted by</p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 list-none">
              {clients.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif-display text-xl md:text-2xl font-light text-txm hover:text-gold transition-colors"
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
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">About</p>
            <div>
              <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                Not an agency —<br />
                <em className="italic text-gold">but works like one.</em>
              </h2>
              <p className="text-[13.5px] text-txm leading-[1.9] max-w-[520px]">
                I'm <strong className="text-tx font-normal">Ibrahim Kholilullah</strong>, a multi-disciplinary creative based in Dhaka. With over 6 years of hands-on experience, I work at the intersection of design, art, and digital marketing — helping brands look better, communicate clearly, and grow faster.
              </p>
              <p className="text-[13.5px] text-txm leading-[1.9] max-w-[520px] mt-4">
                I work solo but deliver like a team. Whether you need a website, an online store, an ad campaign, or a completely new brand identity — I handle it end to end, with the care and detail that only a passionate individual brings.
              </p>
              <div className="flex flex-wrap gap-2 mt-8">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 border border-border text-[11.5px] tracking-[1.5px] uppercase text-txm rounded-full hover:border-[hsl(var(--goldm))] hover:text-gold transition-all"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Fade>
      </section>

      {/* MARQUEE STRIP */}
      <Marquee
        items={[
          "Web Design",
          "E-Commerce",
          "Brand Identity",
          "Meta Ads",
          "Photography",
          "WordPress",
          "Elementor Pro",
          "Landing Pages",
        ]}
      />

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="px-6 md:px-12 py-20 md:py-28 border-b border-border" id="projects">
        <Fade>
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-gold inline-block animate-pulse" />
                <p className="text-[11.5px] tracking-[3px] uppercase text-txf">Selected Work · 2022–2026</p>
              </div>
              <h2 className="font-serif-display font-light leading-[1.05]" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)" }}>
                Crafted for <em className="italic text-gold">real results.</em>
              </h2>
              <p className="text-[13px] text-txm leading-[1.8] mt-4 max-w-lg">
                Explore a curated selection of live client projects — from high-converting e-commerce stores to brand portfolios built with speed, beauty, and precision.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-6 py-3 border border-border text-[11.5px] tracking-[2.5px] uppercase font-semibold text-txm hover:border-[hsl(var(--gold))] hover:text-gold transition-all self-start md:self-end group"
            >
              <span>View All Projects (6+)</span>
              <span className="text-gold group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.id}
                className="group relative border border-border/70 bg-[hsl(var(--bgc))] overflow-hidden transition-all duration-500 hover:border-gold/40"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.cover}
                    alt={`${project.title} — ${project.category} project by Ibrahim Kholilullah`}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Corner Accent Revealing on Hover */}
                  <span className="absolute top-4 left-4 w-5 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute top-4 left-4 w-px h-5 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute bottom-4 right-4 w-5 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute bottom-4 right-4 w-px h-5 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[10.5px] tracking-[2.5px] uppercase font-medium text-gold px-3 py-1 bg-background/80 backdrop-blur-md border border-border/50">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Actions Row */}
                  <div className="absolute left-0 right-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[11.5px] text-txf tracking-[2px] uppercase mb-1 block">
                        0{idx + 1} &nbsp;·&nbsp; Live Client Site
                      </span>
                      <h3 className="font-serif-display text-2xl md:text-3xl font-light text-tx group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-background/90 hover:bg-[hsl(var(--gold))] hover:text-background text-tx text-[11.5px] tracking-[2px] uppercase font-semibold border border-border hover:border-[hsl(var(--gold))] transition-all shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Live Site</span>
                        <span aria-hidden>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <p className="font-serif-display text-lg text-tx">
                Have a unique vision? <span className="italic text-gold">Let's bring it to life.</span>
              </p>
              <p className="text-[11px] tracking-[1.5px] uppercase text-txf mt-1">
                WordPress · Elementor Pro · E-Commerce · Custom Web Development
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[hsl(var(--gold))] text-background text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-85 transition-opacity"
            >
              <span>Explore Full Portfolio</span>
              <span>→</span>
            </Link>
          </div>
        </Fade>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="services">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Services</p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              What I<br />
              <em className="italic text-gold">bring to the table.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-12 border-t border-l border-brs">
            {services.map((s) => (
              <div
                key={s.n}
                className="p-7 border-b border-r border-brs hover:bg-bgh transition-colors"
              >
                <p className="font-serif-display text-[11.5px] tracking-[2px] text-txf mb-4">{s.n}</p>
                <h3 className="font-serif-display text-lg font-light text-gold mb-2">{s.name}</h3>
                <p className="text-[13px] text-txm leading-[1.8]">{s.desc}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* PROCESS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="process">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Process</p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              How I<br />
              <em className="italic text-gold">work with you.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 mt-10 border-t border-border">
            {process.map((p, i) => (
              <div
                key={p.n}
                className={`py-8 px-7 sm:px-8 lg:px-12 ${i < process.length - 1 ? "md:border-r border-border" : ""} ${i % 2 === 0 ? "sm:border-r md:border-r" : ""}`}
              >
                <div className="font-serif-display text-4xl font-light text-txf leading-none mb-4">
                  {p.n}
                </div>
                <h3 className="text-[11.5px] tracking-[2px] uppercase text-tx mb-2">{p.t}</h3>
                <p className="text-[13px] text-txm leading-[1.9] max-w-[220px]">{p.d}</p>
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
              <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Testimonials</p>
              <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                What clients<br />
                <em className="italic text-gold">say about the work.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-12 border border-border bg-border">
              {visibleTestimonials.map((t) => (
                <figure key={t.name} className="relative flex flex-col bg-background p-8 md:p-10">
                  <span aria-hidden className="font-serif-display text-6xl leading-none text-gold/60 mb-4">“</span>
                  <blockquote className="font-serif-display text-lg md:text-xl font-light text-tx leading-[1.5] flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-border">
                    <p className="text-[13px] text-tx">{t.name}</p>
                    <p className="text-[11.5px] tracking-[2px] uppercase text-txf mt-1">{t.role}</p>
                  </figcaption>
                  {t.placeholder && (
                    <span className="absolute top-3 right-3 text-[10px] tracking-[2px] uppercase px-2 py-0.5 border border-dashed border-gold/60 text-gold">
                      Demo — dev only
                    </span>
                  )}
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
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">My Agency</p>
            <div className="max-w-2xl">
              <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                Need a full team?<br />
                <em className="italic text-gold">Meet NexNish.</em>
              </h2>
              <p className="text-[14px] text-txm leading-[1.9] max-w-[560px]">
                For bigger projects I run <strong className="text-tx font-normal">NexNish</strong> — an agency for digital
                products, services and tools. Same standards, more hands on deck.
              </p>
              <a
                href={NEXNISH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mt-8 px-6 py-3 border border-[hsl(var(--gold))] text-[11.5px] tracking-[2.5px] uppercase font-semibold text-gold hover:bg-[hsl(var(--gold))] hover:text-background transition-all group"
              >
                <span>Visit nexnish.com</span>
                <span aria-hidden className="group-hover:translate-x-1 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </Fade>
      </section>

      {/* QUOTE */}
      <section className="px-6 md:px-12 py-20 md:py-24 text-center border-b border-border relative overflow-hidden">
        <div
          className="font-serif-display absolute top-2 left-1/2 -translate-x-1/2 text-txf opacity-20 pointer-events-none select-none leading-none"
          style={{ fontSize: "10rem" }}
        >
          “
        </div>
        <Fade>
          <p
            className="font-serif-display font-light italic text-tx leading-[1.45] max-w-[680px] mx-auto mb-6 relative z-10"
            style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.4rem)" }}
          >
            Design is not just what it looks like.<br />
            Design is how it <em className="text-gold">works for you.</em>
          </p>
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf">
            — Ibrahim Kholilullah &nbsp;·&nbsp; Personal Studio
          </p>
        </Fade>
      </section>

      {/* BLOG / JOURNAL PREVIEW */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="blog">
        <Fade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-3">Journal &amp; Insights</p>
              <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                Latest <em className="italic text-gold">Articles.</em>
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[11.5px] tracking-[2px] uppercase font-semibold text-gold hover:opacity-75 transition-opacity"
            >
              See all articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-border">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col p-7 md:p-8 bg-background hover:bg-bgh transition-colors"
              >
                <p className="text-[10.5px] tracking-[2.5px] uppercase text-txf mb-3">
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
                    : "Article"}
                </p>
                <h3 className="font-serif-display text-xl font-light text-tx leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-[12px] text-txm leading-[1.8] flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="mt-6 text-[11.5px] tracking-[2px] uppercase text-gold font-medium">
                  Read Article →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link
              to="/blog"
              className="inline-block px-6 py-3 border border-[hsl(var(--gold))] text-[11.5px] tracking-[2px] uppercase font-semibold text-gold"
            >
              See all articles →
            </Link>
          </div>
        </Fade>
      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border" id="contact">
        <Fade>
          <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Contact</p>
            <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              Let's create<br />
              <em className="italic text-gold">something great.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-12 items-start">
            <div>
              {[
                { l: "Email", v: EMAIL, h: `mailto:${EMAIL}` },
                { l: "WhatsApp", v: WHATSAPP_NUM, h: WHATSAPP_LINK, ext: true },
                { l: "Instagram", v: INSTAGRAM_HANDLE, h: INSTAGRAM, ext: true },
                { l: "Facebook", v: "Facebook Profile", h: FACEBOOK, ext: true },
                { l: "LinkedIn", v: "Ibrahim Kholilullah", h: LINKEDIN, ext: true },
                { l: "Threads", v: INSTAGRAM_HANDLE, h: THREADS, ext: true },
                { l: "Pinterest", v: "@ibrahimkholilullahofficial", h: PINTEREST, ext: true },
                { l: "Location", v: "Dhaka, Bangladesh" },
                { l: "Availability", v: "Open for projects", open: true },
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
                Ready to work<br />together?
              </p>
              <p className="text-[13px] text-txm leading-[1.9] mb-7">
                I'm currently accepting new clients for web design, e-commerce, Meta Ads, and branding projects. Tell me what you're building — let's make it look extraordinary.
              </p>
              <MagneticButton
                onClick={openHireModal}
                className="px-7 py-3 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-medium hover:opacity-80 cursor-pointer"
              >
                Start a Project →
              </MagneticButton>
            </div>
          </div>
        </Fade>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 pt-20 pb-8 border-t border-border relative overflow-hidden">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12 md:gap-16">
          <div>
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-4">Have a project in mind?</p>
            <button
              type="button"
              onClick={openHireModal}
              className="text-left font-serif-display font-light leading-[1] text-tx hover:text-gold transition-colors cursor-pointer"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
            >
              Let's talk <em className="italic text-gold">→</em>
            </button>
            <a href={`mailto:${EMAIL}`} className="block mt-6 text-[14px] text-txm hover:text-gold transition-colors break-all">
              {EMAIL}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">Explore</p>
            <ul className="space-y-3 list-none">
              {[
                { l: "About", h: "/about" },
                { l: "Projects", h: "/projects" },
                { l: "Blog", h: "/blog" },
                { l: "NexNish Agency", h: NEXNISH, ext: true },
              ].map((i) => (
                <li key={i.l}>
                  {i.ext ? (
                    <a href={i.h} target="_blank" rel="noopener noreferrer" className="text-[14px] text-txm hover:text-gold transition-colors">
                      {i.l} ↗
                    </a>
                  ) : (
                    <Link to={i.h} className="text-[14px] text-txm hover:text-gold transition-colors">
                      {i.l}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">Follow</p>
            <ul className="space-y-3 list-none">
              {[
                { l: "LinkedIn", h: LINKEDIN },
                { l: "Facebook", h: FACEBOOK },
                { l: "Instagram", h: INSTAGRAM },
                { l: "Threads", h: THREADS },
                { l: "Pinterest", h: PINTEREST },
              ].map((i) => (
                <li key={i.l}>
                  <a href={i.h} target="_blank" rel="noopener noreferrer" className="text-[14px] text-txm hover:text-gold transition-colors">
                    {i.l} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p
          aria-hidden
          className="font-serif-display font-light text-tx/[0.06] leading-none whitespace-nowrap mt-16 select-none text-center"
          style={{ fontSize: "clamp(3rem, 12.5vw, 13rem)" }}
        >
          Kholilullah
        </p>
        <div className="mt-6 pt-6 border-t border-border flex flex-col md:flex-row gap-2 justify-between items-center text-center">
          <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
            © {new Date().getFullYear()} Ibrahim Kholilullah
          </span>
          <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
            Dhaka &nbsp;·&nbsp; Bangladesh
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
