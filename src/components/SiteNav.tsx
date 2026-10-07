import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";
import MagneticButton from "@/components/MagneticButton";
import { NavSocialButtons } from "@/components/NavSocialButtons";
import { openHireModal } from "@/components/HireModal";

const LINKS = [
  { l: "Home", h: "/" },
  { l: "About", h: "/about" },
  { l: "Services", h: "/services" },
  { l: "Projects", h: "/projects" },
  { l: "Blog", h: "/blog" },
];

const SiteNav = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (h: string) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/90 transition-colors ${
        scrolled ? "border-b border-border" : "border-b border-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <Logo to="/" />
        <ul className="hidden md:flex gap-10 list-none">
          {LINKS.map((i) => (
            <li key={i.l}>
              <Link
                to={i.h}
                className={`text-[11.5px] tracking-[2.5px] uppercase font-medium transition-colors ${
                  isActive(i.h) ? "text-gold" : "text-txm hover:text-gold"
                }`}
              >
                {i.l}
              </Link>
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
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 -mr-2"
        >
          <span className={`block w-5 h-px bg-tx transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`block w-5 h-px bg-tx transition-transform ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 border-t border-border ${
          menuOpen ? "max-h-96" : "max-h-0 border-transparent"
        }`}
      >
        <ul className="flex flex-col list-none px-6 py-4">
          {LINKS.map((i) => (
            <li key={i.l}>
              <Link
                to={i.h}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 text-[12px] tracking-[2.5px] uppercase font-medium transition-colors ${
                  isActive(i.h) ? "text-gold" : "text-txm hover:text-gold"
                }`}
              >
                {i.l}
              </Link>
            </li>
          ))}
          <li className="pt-2 flex items-center justify-between border-t border-border/50">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openHireModal();
              }}
              className="py-3 text-[12px] tracking-[2.5px] uppercase font-semibold text-gold cursor-pointer"
            >
              Hire Me →
            </button>
            <NavSocialButtons />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default SiteNav;
