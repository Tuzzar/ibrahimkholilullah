import p1 from "@/assets/projects/project-1.jpg.asset.json";
import p2 from "@/assets/projects/project-2.jpg.asset.json";
import p3 from "@/assets/projects/project-3.jpg.asset.json";
import p4 from "@/assets/projects/project-4.jpg.asset.json";
import p5 from "@/assets/projects/project-5.jpg.asset.json";
import p6 from "@/assets/projects/project-6.jpg.asset.json";

export type Project = {
  id: string;
  title: string;
  category: "E-commerce" | "Institute" | "Portfolio" | "Agency";
  cover: string;
  /** aspect class to drive masonry variation */
  aspect: "tall" | "short" | "wide";
  live?: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "nuqtah-naturals",
    title: "Nuqtah Naturals",
    category: "E-commerce",
    cover: p1.url,
    aspect: "wide",
    live: "https://nuqtahnaturals.com/",
  },
  {
    id: "nuqtah-institute",
    title: "Nuqtah Institute",
    category: "Institute",
    cover: p2.url,
    aspect: "short",
    live: "https://nuqtahinstitute.com/",
  },
  {
    id: "osman-al-ahnaf",
    title: "Osman Al Ahnaf",
    category: "Portfolio",
    cover: p3.url,
    aspect: "tall",
    live: "https://osmanalahnaf.online/",
  },
  {
    id: "nexnish",
    title: "NexNish",
    category: "Agency",
    cover: p4.url,
    aspect: "wide",
    live: "https://nexnish.com/",
  },
  {
    id: "al-miftah",
    title: "Al Miftah",
    category: "E-commerce",
    cover: p5.url,
    aspect: "tall",
    live: "https://almiftah.ibrahimkholilullah.workers.dev/",
  },
  {
    id: "withu-bd",
    title: "WithU BD",
    category: "E-commerce",
    cover: p6.url,
    aspect: "short",
    live: "https://withubd.com/",
  },
];

export const categories = ["All", "E-commerce", "Institute", "Portfolio", "Agency"] as const;
