import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useI18n } from "@/i18n";
import SiteNav from "@/components/SiteNav";

const NotFound = () => {
  const location = useLocation();
  const { t, to, lang } = useI18n();
  const n = t.notFound;

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-tx font-body flex flex-col">
      <Helmet>
        <html lang={lang} />
        <title>{n.seo}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SiteNav />
      <main className="flex-1 flex items-center justify-center px-6 text-center">
        <div>
          <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">{n.label}</p>
          <h1 className="font-serif-display font-light leading-[0.95] mb-6" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>
            {n.title} <em className="italic text-gold">{n.accent}</em>
          </h1>
          <p className="text-[14px] text-txm leading-[1.9] max-w-md mx-auto mb-10">
            {n.text}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to={to("/")}
              className="px-7 py-3 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11.5px] tracking-[2.5px] uppercase font-semibold hover:opacity-85"
            >
              {n.home}
            </Link>
            <Link
              to={to("/projects")}
              className="px-7 py-3 rounded-full border border-border text-[11.5px] tracking-[2.5px] uppercase font-semibold text-txm hover:text-gold hover:border-[hsl(var(--gold))]"
            >
              {n.projects}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
