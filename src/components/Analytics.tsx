import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { installClickTracking, trackPageview, trackTimeOnPage } from "@/lib/analytics";

/** Mount once inside the router: logs page views, time on page and CTA clicks. */
const Analytics = () => {
  const { pathname } = useLocation();
  useEffect(() => installClickTracking(), []);
  useEffect(() => {
    trackPageview(pathname);
    return trackTimeOnPage(pathname);
  }, [pathname]);
  return null;
};

export default Analytics;
