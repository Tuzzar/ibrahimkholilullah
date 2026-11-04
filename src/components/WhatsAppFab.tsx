import { useLocation } from "react-router-dom";
import { WHATSAPP_LINK, WhatsAppIcon } from "@/components/NavSocialButtons";

/** Phones only: the header hides while scrolling, so keep WhatsApp one tap away. */
const WhatsAppFab = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) return null;
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="md:hidden fixed z-30 right-4 w-[52px] h-[52px] rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(0,0,0,0.8)] active:scale-95 transition-transform"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
};

export default WhatsAppFab;
