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
    cover: "/projects/project-1.jpg",
    aspect: "wide",
    live: "https://nuqtahnaturals.com/",
  },
  {
    id: "nuqtah-institute",
    title: "Nuqtah Institute",
    category: "Institute",
    cover: "/projects/project-2.jpg",
    aspect: "short",
    live: "https://nuqtahinstitute.com/",
  },
  {
    id: "osman-al-ahnaf",
    title: "Osman Al Ahnaf",
    category: "Portfolio",
    cover: "/projects/project-3.jpg",
    aspect: "tall",
    live: "https://osmanalahnaf.online/",
  },
  {
    id: "nexnish",
    title: "NexNish",
    category: "Agency",
    cover: "/projects/project-4.jpg",
    aspect: "wide",
    live: "https://nexnish.com/",
  },
  {
    id: "al-miftah",
    title: "Al Miftah",
    category: "E-commerce",
    cover: "/projects/project-5.jpg",
    aspect: "tall",
    live: "https://almiftah.ibrahimkholilullah.workers.dev/",
  },
  {
    id: "withu-bd",
    title: "WithU BD",
    category: "E-commerce",
    cover: "/projects/project-6.jpg",
    aspect: "short",
    live: "https://withubd.com/",
  },
];

export const categories = ["All", "E-commerce", "Institute", "Portfolio", "Agency"] as const;
