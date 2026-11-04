import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Jump to the top of the page, on touch devices and with smooth scrolling alike. */
export const jumpToTop = () => {
  lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

const SmoothScroll = () => {
  useEffect(() => {
    // Skip on touch devices — native momentum scroll is better
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis = instance;

    let rafId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
};

export default SmoothScroll;
