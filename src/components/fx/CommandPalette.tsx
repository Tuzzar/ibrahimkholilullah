import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, BookOpen, Briefcase, FileText, Home, Layers, Mail, MessageCircle, Sparkles, User } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command";
import { openHireModal } from "@/components/HireModal";
import { caseStudies } from "@/data/caseStudies";
import { EMAIL, LINKEDIN } from "@/lib/links";
import { useI18n } from "@/i18n";

const OPEN_EVENT = "open-command-palette";
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

const WHATSAPP = "https://wa.me/8801758891503";

const pages = [
  { key: "home", to: "/", icon: Home },
  { key: "about", to: "/about", icon: User },
  { key: "services", to: "/services", icon: Layers },
  { key: "projects", to: "/projects", icon: Briefcase },
  { key: "blog", to: "/blog", icon: BookOpen },
] as const;

/** ⌘K / Ctrl+K quick navigation — a small nod to the editors developers live in. */
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { t, to } = useI18n();
  const l = t.palette;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const item = "gap-3 rounded-lg cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-gold";

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder={l.placeholder} />
      <CommandList data-lenis-prevent className="max-h-[380px]">
        <CommandEmpty>{l.empty}</CommandEmpty>
        <CommandGroup heading={l.pages}>
          {pages.map((p) => (
            <CommandItem key={p.to} className={item} onSelect={() => run(() => navigate(to(p.to)))}>
              <p.icon className="text-txf" /> {t.nav[p.key]}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={l.cases}>
          {caseStudies.map((c) => (
            <CommandItem key={c.slug} value={`case study ${c.title} ${c.category}`} className={item} onSelect={() => run(() => navigate(to(`/projects/${c.slug}`)))}>
              <FileText className="text-txf" /> {c.title}
              <CommandShortcut>{t.categories[c.category] ?? c.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={l.touch}>
          <CommandItem className={item} onSelect={() => run(() => (window.location.href = to("/#estimate")))}>
            <Layers className="text-gold" /> {l.estimate}
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(openHireModal)}>
            <Sparkles className="text-gold" /> {l.start}
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(() => window.open(WHATSAPP, "_blank", "noopener"))}>
            <MessageCircle className="text-txf" /> {l.whatsapp} <ArrowUpRight className="ml-auto !w-4 !h-4 text-txf" />
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(() => (window.location.href = `mailto:${EMAIL}`))}>
            <Mail className="text-txf" /> {l.email}
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(() => window.open(LINKEDIN, "_blank", "noopener"))}>
            <User className="text-txf" /> LinkedIn <ArrowUpRight className="ml-auto !w-4 !h-4 text-txf" />
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
