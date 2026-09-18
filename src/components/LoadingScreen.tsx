import { useEffect, useState } from "react";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("ik_loaded")) {
      setHidden(true);
      return;
    }
    document.body.style.overflow = "hidden";
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setProgress(100);
        setTimeout(() => setDone(true), 350);
        setTimeout(() => {
          setHidden(true);
          document.body.style.overflow = "";
          sessionStorage.setItem("ik_loaded", "1");
          // Signal pre-renderer (and any listener) that the page is fully visible.
          window.dispatchEvent(new Event("prerender-ready"));
        }, 1200);
      } else {
        setProgress(Math.floor(p));
      }
    }, 130);
    return () => {
      clearInterval(id);
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 hero-noise opacity-[0.03] pointer-events-none" />

      <div className="relative flex flex-col items-center">
        <p className="text-[10px] tracking-[4px] uppercase text-txf mb-6">
          Personal Studio
        </p>
        <h1
          className="font-serif-display font-light text-tx leading-none mb-10 overflow-hidden"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          <span className="reveal-mask">
            <span style={{ animationDelay: "0.1s" }}>Ibrahim</span>
          </span>{" "}
          <span className="reveal-mask">
            <span style={{ animationDelay: "0.3s" }} className="italic text-gold">
              Kholilullah
            </span>
          </span>
        </h1>

        <div className="w-[260px] h-px bg-border relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[hsl(var(--gold))] transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between w-[260px] mt-3">
          <span className="text-[9px] tracking-[3px] uppercase text-txf">Loading</span>
          <span className="font-serif-display text-[11px] text-gold tabular-nums">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;