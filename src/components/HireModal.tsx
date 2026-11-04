import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trackCta } from "@/lib/analytics";
import { useI18n } from "@/i18n";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { WhatsAppIcon, WHATSAPP_LINK } from "@/components/NavSocialButtons";

interface HireModalContextType {
  isOpen: boolean;
  openHireModal: () => void;
  closeHireModal: () => void;
}

const HireModalContext = createContext<HireModalContextType>({
  isOpen: false,
  openHireModal: () => {},
  closeHireModal: () => {},
});

export const useHireModal = () => useContext(HireModalContext);

export const openHireModal = () => openHireModalWith();

/** Open the Hire Me form with fields pre-filled (e.g. a brief from the estimator). */
export const openHireModalWith = (prefill?: { message?: string }) => {
  if (typeof window !== "undefined") {
    trackCta("hire_open");
    window.dispatchEvent(new CustomEvent("open-hire-modal", { detail: prefill }));
  }
};

export const HireModalProvider = ({ children }: { children: React.ReactNode }) => {
  const h = useI18n().t.hire;
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const prefill = (e as CustomEvent<{ message?: string } | undefined>).detail;
      if (prefill?.message) setMessage(prefill.message);
      setIsOpen(true);
    };
    window.addEventListener("open-hire-modal", handleOpen);
    return () => window.removeEventListener("open-hire-modal", handleOpen);
  }, []);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Delay reset so exit animation finishes smoothly
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setWhatsapp("");
        setMessage("");
        setLoading(false);
      }, 250);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanWhatsapp = whatsapp.trim();
    const cleanMessage = message.trim();

    if (!cleanName) {
      toast.error(h.errName);
      return;
    }
    if (!cleanWhatsapp || cleanWhatsapp.length < 6) {
      toast.error(h.errWhatsapp);
      return;
    }
    if (!cleanMessage) {
      toast.error(h.errMessage);
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: cleanName,
        email: cleanWhatsapp, // Stored in contact_messages so admin can reply directly
        message: cleanMessage,
      });

      if (error) {
        throw error;
      }

      setSubmitted(true);
      trackCta("hire_submit");
      toast.success(h.success);
    } catch (err: unknown) {
      const error = err as Error;
      toast.error(error.message || h.errSend);
    } finally {
      setLoading(false);
    }
  };

  // Direct WhatsApp pre-filled chat URL
  const directWhatsAppUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent(
    `Hi Ibrahim, I'm ${name || "a client"}.\n\nMessage: ${message || "I'd like to discuss a project."}\n\nMy WhatsApp: ${whatsapp}`
  )}`;

  return (
    <HireModalContext.Provider
      value={{
        isOpen,
        openHireModal: () => setIsOpen(true),
        closeHireModal: () => handleOpenChange(false),
      }}
    >
      {children}

      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent data-lenis-prevent className="w-[calc(100vw-2rem)] max-h-[90dvh] overflow-y-auto max-w-[460px] p-6 sm:p-8 bg-[#141312] border border-border/80 text-tx shadow-2xl rounded-none sm:rounded-none">

          {!submitted ? (
            <>
              <DialogHeader className="space-y-1.5 text-left">
                <span className="text-[11.5px] tracking-[3px] uppercase text-gold font-medium">
                  {h.eyebrow}
                </span>
                <DialogTitle className="font-serif-display text-2xl sm:text-3xl font-light text-tx">
                  {h.title} <em className="italic text-gold">{h.accent}</em>
                </DialogTitle>
                <DialogDescription className="text-[13px] text-txm leading-relaxed pt-1">
                  {h.intro}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    {h.name} <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={h.namePh}
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-base sm:text-xs text-tx placeholder:text-txf/50 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    {h.whatsapp} <span className="text-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder={h.whatsappPh}
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-base sm:text-xs text-tx placeholder:text-txf/50 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    {h.message} <span className="text-gold">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={h.messagePh}
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-base sm:text-xs text-tx placeholder:text-txf/50 outline-none transition-colors resize-none leading-relaxed"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 border border-[hsl(var(--gold))] bg-[hsl(var(--gold))] text-background hover:bg-transparent hover:text-gold text-[11px] tracking-[2.5px] uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{h.sending}</span>
                      </>
                    ) : (
                      <>
                        <span>{h.submit}</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border border-gold/40 bg-gold/10 flex items-center justify-center mx-auto text-gold">
                <CheckCircle2 className="w-6 h-6 text-gold" />
              </div>

              <div>
                <span className="text-[11.5px] tracking-[3px] uppercase text-gold font-medium">
                  {h.received}
                </span>
                <h3 className="font-serif-display text-2xl font-medium text-tx mt-1">
                  {h.thanks(name)}
                </h3>
                <p className="text-[13px] text-txm leading-relaxed mt-2 max-w-xs mx-auto">
                  {h.delivered} <span className="text-tx font-mono">{whatsapp}</span>
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-2.5 justify-center">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 border border-[hsl(var(--gold))] bg-[hsl(var(--gold))] text-background hover:bg-transparent hover:text-gold text-[11.5px] tracking-[2px] uppercase font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{h.chatNow}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="py-2.5 px-4 border border-border text-txm hover:text-tx hover:border-txm text-[11.5px] tracking-[2px] uppercase font-semibold transition-all"
                >
                  {h.close}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </HireModalContext.Provider>
  );
};
