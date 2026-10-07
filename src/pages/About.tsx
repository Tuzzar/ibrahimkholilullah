import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { NavSocialButtons } from "@/components/NavSocialButtons";
import { openHireModal } from "@/components/HireModal";

const EMAIL = "ibrahimkholilullah321@gmail.com";

const skills = [
  "WordPress Development",
  "Elementor Pro",
  "Website Design",
  "Landing Page Design",
  "SEO Optimization",
  "Facebook Ads",
];

const reasons = [
  { t: "Fast & Reliable Delivery", d: "Projects shipped on time, every time — without compromising quality." },
  { t: "Clean & Modern Design", d: "Minimal, premium aesthetics built around your brand identity." },
  { t: "Mobile Responsive", d: "Pixel-perfect on every screen — phone, tablet, and desktop." },
  { t: "Friendly Communication", d: "Clear updates, quick replies, and a smooth working relationship." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>About — Ibrahim Kholilullah | Web Designer & Creative, Dhaka</title>
        <meta name="description" content="Learn about Ibrahim Kholilullah, a Dhaka-based web designer and developer with 6+ years of experience building websites for growing businesses." />
        <link rel="canonical" href="https://ibrahimkholilullah.com/about" />
        <meta property="og:url" content="https://ibrahimkholilullah.com/about" />
        <meta property="og:title" content="About — Ibrahim Kholilullah | Web Designer & Creative" />
        <meta property="og:description" content="Dhaka-based web designer and developer with 6+ years of experience." />
      </Helmet>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/90 border-b border-border">
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <Logo to="/" />
          <ul className="hidden md:flex gap-10 list-none">
            <li>
              <Link to="/" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-gold">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/blog" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/#contact" className="text-[11.5px] tracking-[2.5px] uppercase font-medium text-txm hover:text-gold transition-colors">
                Contact
              </Link>
            </li>
          </ul>
          <div className="hidden md:flex items-center gap-3">
            <NavSocialButtons />
            <button
              type="button"
              onClick={openHireModal}
              className="px-5 py-2 border border-border text-[11.5px] tracking-[2px] uppercase font-semibold text-txm hover:border-[hsl(var(--gold))] hover:text-gold transition-all cursor-pointer"
            >
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-20 md:pb-24 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">
          Dhaka, Bangladesh &nbsp;·&nbsp; Personal Studio
        </p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          About <em className="italic text-gold">Me</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[13px] md:text-[14px] tracking-wide text-txm leading-[1.9] max-w-[640px] mx-auto">
          I'm Ibrahim Kholilullah — a professional web developer with over <span className="text-gold">6+ years</span> of experience.
        </p>
      </section>

      {/* INTRO */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Introduction</p>
          <div>
            <h2 className="font-serif-display font-light leading-[1.06] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
              Helping brands —<br />
              <em className="italic text-gold">grow online.</em>
            </h2>
            <p className="text-[13.5px] text-txm leading-[1.9] max-w-[560px]">
              I help businesses grow online by building modern, fast, and user-friendly websites. I have successfully completed{" "}
              <strong className="text-tx font-normal">14+ projects</strong> and developed{" "}
              <strong className="text-tx font-normal">12+ websites</strong> — each crafted with attention to performance, design, and the result they bring.
            </p>
            <p className="text-[13.5px] text-txm leading-[1.9] max-w-[560px] mt-5">
              My name is written in Bangla as <span lang="bn">ইব্রাহিম খলিলুল্লাহ</span>. In English it is spelled
              Ibrahim Kholilullah, though many people also write it as Ibrahim Khalilullah — either way, you've found the
              right person: a web designer and developer based in Dhaka, Bangladesh.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Skills</p>
          <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            What I<br />
            <em className="italic text-gold">specialize in.</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-12 border-t border-l border-brs max-w-5xl mx-auto">
          {skills.map((s, i) => (
            <div key={s} className="p-7 border-b border-r border-brs hover:bg-bgh transition-colors">
              <p className="font-serif-display text-[11.5px] tracking-[2px] text-txf mb-3">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-serif-display text-lg font-light text-gold">{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="px-6 md:px-12 py-20 md:py-24 border-b border-border">
        <div className="grid md:grid-cols-[190px_1fr] gap-6 md:gap-16 max-w-5xl mx-auto">
          <p className="text-[11.5px] tracking-[3px] uppercase text-txf pt-1">Why Me</p>
          <h2 className="font-serif-display font-light leading-[1.06] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
            Why choose<br />
            <em className="italic text-gold">to work with me.</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-12 border-t border-l border-brs max-w-5xl mx-auto">
          {reasons.map((r, i) => (
            <div key={r.t} className="p-8 border-b border-r border-brs hover:bg-bgh transition-colors">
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
          Let's build something<br />
          <span className="text-gold">amazing together.</span>
        </h2>
        <button
          type="button"
          onClick={openHireModal}
          className="inline-block px-8 py-3.5 bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-80 transition-opacity cursor-pointer"
        >
          Hire Me →
        </button>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-7 flex flex-col md:flex-row gap-2 justify-between items-center text-center">
        <span className="font-serif-display text-base font-light text-txf">
          Ibrahim Kholilullah &nbsp;·&nbsp; Studio
        </span>
        <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
          Dhaka &nbsp;·&nbsp; Bangladesh &nbsp;·&nbsp; {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
};

export default About;