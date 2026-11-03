import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, BookOpen, Briefcase, FileText, Home, Layers, Mail, MessageCircle, Sparkles, User } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command";
import { openHireModal } from "@/components/HireModal";
import { caseStudies } from "@/data/caseStudies";
import { EMAIL, LINKEDIN } from "@/lib/links";

const OPEN_EVENT = "open-command-palette";
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

const WHATSAPP = "https://wa.me/8801758891503";

const pages = [
  { label: "Home", to: "/", icon: Home },
  { label: "About", to: "/about", icon: User },
  { label: "Services", to: "/services", icon: Layers },
  { label: "Projects", to: "/projects", icon: Briefcase },
  { label: "Blog", to: "/blog", icon: BookOpen },
];

/** ⌘K / Ctrl+K quick navigation — a small nod to the editors developers live in. */
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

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
      <CommandInput placeholder="Where do you want to go?" />
      <CommandList data-lenis-prevent className="max-h-[380px]">
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map((p) => (
            <CommandItem key={p.to} className={item} onSelect={() => run(() => navigate(p.to))}>
              <p.icon className="text-txf" /> {p.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Case studies">
          {caseStudies.map((c) => (
            <CommandItem key={c.slug} value={`case study ${c.title} ${c.category}`} className={item} onSelect={() => run(() => navigate(`/projects/${c.slug}`))}>
              <FileText className="text-txf" /> {c.title}
              <CommandShortcut>{c.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Get in touch">
          <CommandItem className={item} onSelect={() => run(() => (window.location.href = "/#estimate"))}>
            <Layers className="text-gold" /> Estimate my project
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(openHireModal)}>
            <Sparkles className="text-gold" /> Start a project
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(() => window.open(WHATSAPP, "_blank", "noopener"))}>
            <MessageCircle className="text-txf" /> Chat on WhatsApp <ArrowUpRight className="ml-auto !w-4 !h-4 text-txf" />
          </CommandItem>
          <CommandItem className={item} onSelect={() => run(() => (window.location.href = `mailto:${EMAIL}`))}>
            <Mail className="text-txf" /> Send an email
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
