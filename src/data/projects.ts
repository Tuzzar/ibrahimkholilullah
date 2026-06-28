export type Project = {
  id: string;
  title: string;
  category: "WordPress" | "Landing Page" | "E-commerce" | "Custom" | "Portfolio";
  cover: string;
  /** aspect class to drive masonry variation */
  aspect: "tall" | "short" | "wide";
  live?: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "p1",
    title: "Aurelia Studio",
    category: "WordPress",
    cover: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
    live: "#",
    caseStudy: "#",
  },
  {
    id: "p2",
    title: "Northwind Coffee",
    category: "E-commerce",
    cover: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    aspect: "short",
    live: "#",
    caseStudy: "#",
  },
  {
    id: "p3",
    title: "Lumen Architects",
    category: "Landing Page",
    cover: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    aspect: "wide",
    live: "#",
    caseStudy: "#",
  },
  {
    id: "p4",
    title: "Maison Noir",
    category: "Portfolio",
    cover: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
    live: "#",
    caseStudy: "#",
  },
  {
    id: "p5",
    title: "Vela Skincare",
    category: "Custom",
    cover: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    aspect: "short",
    live: "#",
    caseStudy: "#",
  },
];

export const categories = ["All", "WordPress", "Landing Page", "E-commerce", "Portfolio", "Custom"] as const;