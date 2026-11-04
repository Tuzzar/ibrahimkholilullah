import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { jumpToTop } from "@/components/SmoothScroll";

/**
 * A new page opens at its top. Without this the browser keeps the previous
 * page's scroll position, which lands near the bottom of a shorter page.
 * Back/forward are left alone so the browser can restore where you were.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== "POP" && !hash) jumpToTop();
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
