import { Link } from "react-router-dom";
import { openHireModal } from "@/components/HireModal";
import { useI18n } from "@/i18n";
import { EMAIL, FACEBOOK, INSTAGRAM, LINKEDIN, NEXNISH, PINTEREST, THREADS } from "@/lib/links";

const SiteFooter = () => {
  const { t, to } = useI18n();
  const f = t.footer;
  return (
  <>
  {/* FOOTER */}
  <footer className="px-6 md:px-12 pt-20 pb-8 border-t border-border relative overflow-hidden">
    <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12 md:gap-16">
      <div>
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-4">{f.project}</p>
        <button
          type="button"
          onClick={openHireModal}
          className="text-left font-serif-display font-light leading-[1] text-tx hover:text-gold transition-colors cursor-pointer"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
        >
          {f.talk} <em className="italic text-gold">→</em>
        </button>
        <a href={`mailto:${EMAIL}`} className="block mt-6 text-[14px] text-txm hover:text-gold transition-colors break-all">
          {EMAIL}
        </a>
      </div>
      <nav aria-label="Footer">
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">{f.explore}</p>
        <ul className="space-y-3 list-none">
          {[
            { l: t.nav.about, h: to("/about") },
            { l: t.nav.services, h: to("/services") },
            { l: t.nav.projects, h: to("/projects") },
            { l: t.nav.blog, h: to("/blog") },
            { l: f.agency, h: NEXNISH, ext: true },
          ].map((i) => (
            <li key={i.l}>
              {i.ext ? (
                <a href={i.h} target="_blank" rel="noopener noreferrer" className="text-[14px] text-txm hover:text-gold transition-colors">
                  {i.l} ↗
                </a>
              ) : (
                <Link to={i.h} className="text-[14px] text-txm hover:text-gold transition-colors">
                  {i.l}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">{f.follow}</p>
        <ul className="space-y-3 list-none">
          {[
            { l: "LinkedIn", h: LINKEDIN },
            { l: "Facebook", h: FACEBOOK },
            { l: "Instagram", h: INSTAGRAM },
            { l: "Threads", h: THREADS },
            { l: "Pinterest", h: PINTEREST },
          ].map((i) => (
            <li key={i.l}>
              <a href={i.h} target="_blank" rel="noopener noreferrer" className="text-[14px] text-txm hover:text-gold transition-colors">
                {i.l} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row gap-2 justify-between items-center text-center">
      <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
        © {new Date().getFullYear()} Ibrahim Kholilullah
      </span>
      <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
        {f.place}
      </span>
    </div>
  </footer>
  </>
  );
};

export default SiteFooter;
