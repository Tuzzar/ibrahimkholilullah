import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PageTransition = () => {
  const location = useLocation();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const t = setTimeout(() => setActive(false), 650);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[9997] pointer-events-none transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`absolute inset-0 bg-background transition-transform duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          active ? "translate-y-0" : "-translate-y-full"
        }`}
      />
    </div>
  );
};

export default PageTransition;
