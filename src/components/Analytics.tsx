import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { installClickTracking, trackPageview } from "@/lib/analytics";

/** Mount once inside the router: logs page views and CTA clicks. */
const Analytics = () => {
  const { pathname } = useLocation();
  useEffect(() => installClickTracking(), []);
  useEffect(() => {
    trackPageview(pathname);
  }, [pathname]);
  return null;
};

export default Analytics;
