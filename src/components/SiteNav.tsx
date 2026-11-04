import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";
import { NavSocialButtons } from "@/components/NavSocialButtons";
import { openHireModal } from "@/components/HireModal";
import { openCommandPalette } from "@/components/fx/CommandPalette";
import { EMAIL, FACEBOOK, INSTAGRAM, LINKEDIN } from "@/lib/links";
import { stripLang, useI18n } from "@/i18n";

const LINKS = [
  { key: "home", h: "/" },
  { key: "about", h: "/about" },
  { key: "services", h: "/services" },
  { key: "projects", h: "/projects" },
  { key: "blog", h: "/blog" },
] as const;

/** Below this scroll position the header is always shown and fully transparent. */
const TOP_ZONE = 40;
/** The header only starts hiding once the user has scrolled past this point. */
const HIDE_AFTER = 160;
/** Ignore tiny scroll jitters (trackpads, Lenis easing). */
const DELTA = 6;

const SiteNav = () => {
  const location = useLocation();
  const { t, to, switchTo } = useI18n();
  const pathname = stripLang(location.pathname);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const lastY = useRef(0);
  const ticking = useRef(false);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setAtTop(y < TOP_ZONE);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);

      const diff = y - lastY.current;
      if (y < HIDE_AFTER) setHidden(false);
      else if (diff > DELTA) setHidden(true);
      else if (diff < -DELTA) setHidden(false);

      if (Math.abs(diff) > DELTA || y < HIDE_AFTER) lastY.current = y;
      ticking.current = false;
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // New page → show the header and close the menu.
  useEffect(() => {
    setHidden(false);
    setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (h: string) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  // Sliding highlight that follows the hovered link and rests on the active one.
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({ left: 0, width: 0, visible: false });
  const activeIdx = LINKS.findIndex((l) => isActive(l.h));

  const placePill = useCallback(() => {
    const idx = hoverIdx ?? activeIdx;
    const el = idx >= 0 ? itemRefs.current[idx] : null;
    if (!el) return setPill((p) => ({ ...p, visible: false }));
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  }, [hoverIdx, activeIdx]);

  useLayoutEffect(() => {
    placePill();
  }, [placePill, atTop]);

  useEffect(() => {
    window.addEventListener("resize", placePill);
    document.fonts?.ready.then(placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  const show = !hidden || menuOpen;

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          show ? "translate-y-0" : "-translate-y-[130%]"
        }`}
      >
        <div
          className={`relative mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            atTop
              ? "max-w-full px-6 md:px-12 py-5 md:py-6 bg-transparent border border-transparent"
              : "max-w-[1180px] mt-3 mx-3 md:mx-auto px-3 md:px-4 py-2 rounded-full bg-[hsl(var(--background)/0.72)] backdrop-blur-xl backdrop-saturate-150 border border-white/[0.08] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)]"
          }`}
        >
          <div className={`transition-all duration-500 ${atTop ? "" : "pl-1 md:pl-2"}`}>
            <Logo to={to("/")} size={atTop ? 44 : 34} />
          </div>

          {/* Desktop links */}
          <ul
            ref={listRef}
            onMouseLeave={() => setHoverIdx(null)}
            className="hidden lg:flex relative items-center gap-1 list-none"
          >
            <span
              aria-hidden
              className={`absolute top-1/2 -translate-y-1/2 h-9 rounded-full bg-white/[0.06] border border-white/[0.06] transition-all duration-300 ease-out ${
                pill.visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: pill.left, width: pill.width }}
            />
            {LINKS.map((i, idx) => (
              <li key={i.key} ref={(el) => (itemRefs.current[idx] = el)}>
                <Link
                  to={to(i.h)}
                  onMouseEnter={() => setHoverIdx(idx)}
                  aria-current={isActive(i.h) ? "page" : undefined}
                  className={`relative z-10 flex items-center gap-2 px-4 h-9 text-[11.5px] tracking-[2.5px] uppercase font-medium transition-colors ${
                    isActive(i.h) ? "text-gold" : "text-txm hover:text-tx"
                  }`}
                >
                  {isActive(i.h) && <span aria-hidden className="w-1 h-1 rounded-full bg-[hsl(var(--gold))]" />}
                  {t.nav[i.key]}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to={switchTo}
              title={t.nav.switchLabel}
              aria-label={t.nav.switchLabel}
              className="inline-flex items-center h-8 px-3 rounded-full border border-border text-[12px] text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-colors"
            >
              {t.nav.switchTo}
            </Link>
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Quick navigation"
              title="Quick navigation (⌘K)"
              className="hidden xl:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-border text-[11px] text-txf hover:text-gold hover:border-[hsl(var(--gold))] transition-colors cursor-pointer"
            >
              <kbd className="font-body">⌘</kbd>
              <kbd className="font-body">K</kbd>
            </button>
            <NavSocialButtons />
            <button
              type="button"
              onClick={openHireModal}
              className="group relative inline-flex items-center gap-2.5 pl-4 pr-5 h-10 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2px] uppercase font-semibold overflow-hidden cursor-pointer"
            >
              <span className="relative flex w-2 h-2" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-emerald-700 animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-emerald-700" />
              </span>
              <span className="relative">{t.nav.hire}</span>
              <span aria-hidden className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              <span aria-hidden className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className={`lg:hidden relative z-[60] flex flex-col justify-center items-center gap-[6px] w-11 h-11 rounded-full transition-colors ${
              atTop && !menuOpen ? "" : "bg-white/[0.06]"
            }`}
          >
            <span className={`block w-5 h-px bg-tx transition-transform duration-300 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block w-5 h-px bg-tx transition-transform duration-300 ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>

          {/* Scroll progress */}
          {!atTop && (
            <span
              aria-hidden
              className="absolute left-6 right-6 -bottom-px h-px origin-left bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent"
              style={{ transform: `scaleX(${progress})` }}
            />
          )}
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-0 z-40 bg-[hsl(var(--background)/0.97)] backdrop-blur-xl transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full px-6 pt-28 pb-10">
          <ul className="flex-1 list-none space-y-1">
            {LINKS.map((i, idx) => (
              <li
                key={i.key}
                className={`transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: menuOpen ? `${100 + idx * 60}ms` : "0ms" }}
              >
                <Link
                  to={to(i.h)}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-baseline gap-4 py-2 font-serif-display font-light text-[2.6rem] leading-tight ${
                    isActive(i.h) ? "text-gold italic" : "text-tx"
                  }`}
                >
                  <span className="font-body text-[11px] tracking-[2px] text-txf not-italic">0{idx + 1}</span>
                  {t.nav[i.key]}
                </Link>
              </li>
            ))}
          </ul>
          <div
            className={`space-y-6 transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: menuOpen ? "450ms" : "0ms" }}
          >
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                setMenuOpen(false);
                openHireModal();
              }}
              className="w-full h-14 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[12px] tracking-[2.5px] uppercase font-semibold cursor-pointer"
            >
              {t.nav.startProject}
            </button>
            <div className="flex items-center justify-between">
              <a href={`mailto:${EMAIL}`} tabIndex={menuOpen ? 0 : -1} className="text-[13px] text-txm break-all">
                {EMAIL}
              </a>
              <Link to={switchTo} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="shrink-0 ml-3 inline-flex items-center h-8 px-3 rounded-full border border-border text-[12px] text-tx">
                {t.nav.switchTo}
              </Link>
            </div>
            <div className="flex items-center gap-5 text-[11.5px] tracking-[2px] uppercase text-txf">
              {[
                { l: "LinkedIn", h: LINKEDIN },
                { l: "Facebook", h: FACEBOOK },
                { l: "Instagram", h: INSTAGRAM },
              ].map((s) => (
                <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1} className="hover:text-gold">
                  {s.l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SiteNav;
