import { Link } from "react-router-dom";
import { openHireModal } from "@/components/HireModal";
import { EMAIL, FACEBOOK, INSTAGRAM, LINKEDIN, NEXNISH, PINTEREST, THREADS } from "@/lib/links";

const SiteFooter = () => (
  <>
  {/* FOOTER */}
  <footer className="px-6 md:px-12 pt-20 pb-8 border-t border-border relative overflow-hidden">
    <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12 md:gap-16">
      <div>
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-4">Have a project in mind?</p>
        <button
          type="button"
          onClick={openHireModal}
          className="text-left font-serif-display font-light leading-[1] text-tx hover:text-gold transition-colors cursor-pointer"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
        >
          Let's talk <em className="italic text-gold">→</em>
        </button>
        <a href={`mailto:${EMAIL}`} className="block mt-6 text-[14px] text-txm hover:text-gold transition-colors break-all">
          {EMAIL}
        </a>
      </div>
      <nav aria-label="Footer">
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">Explore</p>
        <ul className="space-y-3 list-none">
          {[
            { l: "About", h: "/about" },
            { l: "Services", h: "/services" },
            { l: "Projects", h: "/projects" },
            { l: "Blog", h: "/blog" },
            { l: "NexNish Agency", h: NEXNISH, ext: true },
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
        <p className="text-[11.5px] tracking-[3px] uppercase text-txf mb-5">Follow</p>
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
    <p
      aria-hidden
      className="font-serif-display font-light text-tx/[0.06] leading-none whitespace-nowrap mt-16 select-none text-center"
      style={{ fontSize: "clamp(3rem, 12.5vw, 13rem)" }}
    >
      Kholilullah
    </p>
    <div className="mt-6 pt-6 border-t border-border flex flex-col md:flex-row gap-2 justify-between items-center text-center">
      <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
        © {new Date().getFullYear()} Ibrahim Kholilullah
      </span>
      <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
        Dhaka &nbsp;·&nbsp; Bangladesh
      </span>
    </div>
  </footer>
  </>
);

export default SiteFooter;
