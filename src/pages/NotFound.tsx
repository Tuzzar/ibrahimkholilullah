import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import SiteNav from "@/components/SiteNav";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-tx font-body flex flex-col">
      <Helmet>
        <title>Page not found — Ibrahim Kholilullah</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SiteNav />
      <main className="flex-1 flex items-center justify-center px-6 text-center">
        <div>
          <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">Error 404</p>
          <h1 className="font-serif-display font-light leading-[0.95] mb-6" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>
            Page <em className="italic text-gold">not found.</em>
          </h1>
          <p className="text-[14px] text-txm leading-[1.9] max-w-md mx-auto mb-10">
            The page you're looking for doesn't exist or has moved.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/"
              className="px-7 py-3 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-85"
            >
              Back to home
            </Link>
            <Link
              to="/projects"
              className="px-7 py-3 rounded-full border border-border text-[11.5px] tracking-[2.5px] uppercase font-semibold text-txm hover:text-gold hover:border-[hsl(var(--gold))]"
            >
              See projects
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
