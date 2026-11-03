import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { openHireModal } from "@/components/HireModal";
import { caseStudies } from "@/data/caseStudies";
import Scramble from "@/components/fx/Scramble";

const services = [
  {
    n: "01",
    name: "Custom Websites & Web Apps",
    desc: "Coded from scratch with React, Next.js, Vite and Node.js — fast, secure and built exactly around how your business works.",
    includes: ["No page builders or bloated templates", "Lightning-fast, mobile-first", "Your own database (Postgres / Supabase)", "Technical SEO built in"],
    ideal: "Businesses that have outgrown templates",
  },
  {
    n: "02",
    name: "UI/UX Design",
    desc: "Interfaces designed around your customers — clear user flows, polished visuals and a design system your product can grow with.",
    includes: ["User flows & wireframes", "High-fidelity UI design", "Design system & components", "Mobile & desktop layouts"],
    ideal: "New products, redesigns, brand-led websites",
  },
  {
    n: "03",
    name: "E-Commerce & Order Systems",
    desc: "Custom online stores with smart order management and vendor management — built for how customers buy in Bangladesh.",
    includes: ["Product catalogue & variants", "Smart order management", "Vendor / supplier management", "Checkout, delivery & payment flows"],
    ideal: "Product brands, multi-vendor shops, growing stores",
  },
  {
    n: "04",
    name: "Advanced Admin Dashboards",
    desc: "Your own control panel to run the business — manage products, orders, content, customers, team roles and reports.",
    includes: ["Role-based team access", "Orders, products & content", "Reports & analytics", "Fully custom to your workflow"],
    ideal: "Teams that need control without touching code",
  },
  {
    n: "05",
    name: "Server-side Tracking",
    desc: "Meta Conversions API and server-side analytics so your ads keep getting accurate data even when browsers block pixels.",
    includes: ["Meta Conversions API (CAPI)", "Server-side event tracking", "Purchase & lead events", "Cleaner data for ad optimisation"],
    ideal: "Stores and brands running paid ads",
  },
  {
    n: "06",
    name: "Meta Ads & Growth",
    desc: "Facebook and Instagram campaigns built on top of clean tracking data — structured to reach the right people and convert.",
    includes: ["Campaign setup & targeting", "Ad creatives", "Conversion tracking", "Ongoing optimisation"],
    ideal: "Businesses ready to scale with paid traffic",
  },
];

const steps = [
  { n: "01", t: "Discovery call", d: "We talk about your business, your customers and what the website needs to achieve." },
  { n: "02", t: "Proposal & plan", d: "You get a clear scope, timeline and quote — no surprises later." },
  { n: "03", t: "Design", d: "I design the key pages first so you can see and shape the direction early." },
  { n: "04", t: "Build & review", d: "The site is developed, tested on every screen size and refined with your feedback." },
  { n: "05", t: "Launch & support", d: "We go live together, and I stay available for updates and growth." },
];

const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on the number of pages, features and whether you need an online store. Tell me what you need and I'll send a clear quote with everything included.",
  },
  {
    q: "How long does it take?",
    a: "Timelines depend on scope. You'll get a timeline with the proposal before any work starts, and regular updates while I build.",
  },
  {
    q: "Will my website work on mobile?",
    a: "Yes. Every site is designed mobile-first and tested on phones, tablets and desktops.",
  },
  {
    q: "Do you work with clients outside Bangladesh?",
    a: "Yes. I work remotely with clients anywhere — communication happens over WhatsApp, email or video calls.",
  },
  {
    q: "Can you help after the website is live?",
    a: "Yes. I can handle updates, new pages, speed improvements and Meta Ads so the site keeps working for your business.",
  },
  {
    q: "Do I need a bigger team for a large project?",
    a: "For larger projects I work through my agency, NexNish, so you get more hands on deck with the same standards.",
  },
];

const Services = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>Services — Custom Web Development | Ibrahim Kholilullah</title>
        <meta
          name="description"
          content="Custom websites, web apps, admin dashboards, e-commerce systems and server-side tracking by Ibrahim Kholilullah — web developer & UI/UX designer in Dhaka."
        />
        <link rel="canonical" href="https://ibrahimkholilullah.com/services" />
        <meta property="og:url" content="https://ibrahimkholilullah.com/services" />
        <meta property="og:title" content="Services — Ibrahim Kholilullah" />
        <meta
          property="og:description"
          content="Custom websites, web apps, admin dashboards and e-commerce systems for growing businesses."
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-20 md:pb-24 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">Services &nbsp;·&nbsp; Dhaka &amp; Worldwide</p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          What I can <em className="italic text-gold">build for you</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[14px] md:text-[15px] text-txm leading-[1.9] max-w-[620px] mx-auto">
          Custom-coded websites, web apps, admin dashboards and e-commerce systems — designed, built and tracked end to end by one person.
        </p>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border max-w-6xl mx-auto">
          {services.map((s) => (
            <article key={s.n} data-spotlight className="bg-background p-8 md:p-10 hover:bg-bgh transition-colors flex flex-col">
              <p className="font-serif-display text-[13px] tracking-[2px] text-txf mb-4">{s.n}</p>
              <h2 className="font-serif-display text-3xl font-light text-gold mb-3">{s.name}</h2>
              <p className="text-[14px] text-txm leading-[1.8] mb-6">{s.desc}</p>
              <ul className="space-y-2 mb-6 list-none flex-1">
                {s.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-[13.5px] text-tx">
                    <span className="text-gold" aria-hidden>✦</span>
                    {i}
                  </li>
                ))}
              </ul>
              <p className="text-[11.5px] tracking-[2px] uppercase text-txf pt-5 border-t border-border">
                Ideal for: <span className="normal-case tracking-normal text-[13px] text-txm">{s.ideal}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-6xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text="Process" /></p>
          <h2 className="font-serif-display font-light leading-[1.06]" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            From first call<br />
            <em className="italic text-gold">to launch day.</em>
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-5 mt-12 border-t border-border max-w-6xl mx-auto list-none">
          {steps.map((p, i) => (
            <li key={p.n} className={`py-8 md:px-6 ${i < steps.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""}`}>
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
            See the work <em className="italic text-gold">in detail.</em>
          </h2>
          <Link to="/projects" className="text-[11.5px] tracking-[2px] uppercase font-semibold text-gold hover:opacity-75">
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {caseStudies.map((c) => (
            <Link key={c.slug} to={`/projects/${c.slug}`} data-spotlight className="group block border border-border bg-bgc overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={c.cover}
                  alt={`${c.title} — ${c.category} website by Ibrahim Kholilullah`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] tracking-[2px] uppercase text-txf mb-1">{c.category}</p>
                <p className="font-serif-display text-xl text-tx group-hover:text-gold transition-colors">{c.title}</p>
                <p className="text-[11.5px] tracking-[2px] uppercase text-gold mt-3">Read case study →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-6xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1"><Scramble text="FAQ" /></p>
          <div>
            <h2 className="font-serif-display font-light leading-[1.06] mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              Questions, <em className="italic text-gold">answered.</em>
            </h2>
            <div className="border-t border-border">
              {faqs.map((f) => (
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
          Not sure what you need?<br />
          <span className="text-gold">Let's figure it out together.</span>
        </h2>
        <button
          type="button"
          onClick={openHireModal}
          className="inline-block px-8 py-3.5 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-80 transition-opacity cursor-pointer"
        >
          Get a free quote →
        </button>
        <a
          href="/#estimate"
          className="inline-block ml-3 mt-3 px-8 py-3.5 border border-border text-[11.5px] tracking-[2.5px] uppercase font-semibold text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-colors"
        >
          Estimate timeline
        </a>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Services;
