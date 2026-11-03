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
      toast.error("Please enter your name");
      return;
    }
    if (!cleanWhatsapp || cleanWhatsapp.length < 6) {
      toast.error("Please enter a valid WhatsApp number");
      return;
    }
    if (!cleanMessage) {
      toast.error("Please enter your message or project details");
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
      toast.success("Message sent successfully!");
    } catch (err: unknown) {
      const error = err as Error;
      toast.error(error.message || "Failed to submit message. Please try again.");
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
        <DialogContent className="max-w-[460px] p-6 sm:p-8 bg-[#0e0e0e] border border-border/80 text-tx shadow-2xl rounded-none sm:rounded-none">
          <div className="film-grain" aria-hidden />

          {!submitted ? (
            <>
              <DialogHeader className="space-y-1.5 text-left">
                <span className="text-[11.5px] tracking-[3px] uppercase text-gold font-medium">
                  Let's Work Together
                </span>
                <DialogTitle className="font-serif-display text-2xl sm:text-3xl font-light text-tx">
                  Hire <em className="italic text-gold">Me</em>
                </DialogTitle>
                <DialogDescription className="text-[13px] text-txm leading-relaxed pt-1">
                  Fill in your details below and I will get back to you directly on WhatsApp.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    Your Name <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-xs text-tx placeholder:text-txf/50 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    WhatsApp Number <span className="text-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="e.g. +880 1712 345678"
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-xs text-tx placeholder:text-txf/50 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11.5px] tracking-[2px] uppercase font-medium text-txf">
                    Project Details / Message <span className="text-gold">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your project, timeline, or requirements..."
                    disabled={loading}
                    className="w-full bg-[#161616] border border-border/80 focus:border-[hsl(var(--gold))] px-3.5 py-2.5 text-xs text-tx placeholder:text-txf/50 outline-none transition-colors resize-none leading-relaxed"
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
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Request</span>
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
                  Inquiry Received
                </span>
                <h3 className="font-serif-display text-2xl font-medium text-tx mt-1">
                  Thank You, {name || "Friend"}!
                </h3>
                <p className="text-[13px] text-txm leading-relaxed mt-2 max-w-xs mx-auto">
                  Your message has been delivered. I will reach out to your WhatsApp (<span className="text-tx font-mono">{whatsapp}</span>) as soon as possible.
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
                  <span>Chat on WhatsApp Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="py-2.5 px-4 border border-border text-txm hover:text-tx hover:border-txm text-[11.5px] tracking-[2px] uppercase font-semibold transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </HireModalContext.Provider>
  );
};
