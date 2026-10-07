export type CaseStudy = {
  slug: string;
  title: string;
  /** Must match the project title used in the Projects list so cards can link here. */
  projectTitle: string;
  category: string;
  year: string;
  live: string;
  cover: string;
  tagline: string;
  overview: string;
  challenge: string;
  approach: string[];
  features: { t: string; d: string }[];
  role: string[];
  /** Real, measurable outcomes only — leave empty until confirmed with the client. */
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "nuqtah-naturals",
    title: "Nuqtah Naturals",
    projectTitle: "Nuqtah Naturals",
    category: "E-commerce",
    year: "2026",
    live: "https://nuqtahnaturals.com/",
    cover: "/projects/project-1.jpg",
    tagline: "A premium online fruit house — from orchard to doorstep.",
    overview:
      "Nuqtah Naturals sells hand-picked, chemical-free fruits, dates, honey and organic goods across Bangladesh. They needed a store that felt as premium as their produce and made ordering seasonal items effortless.",
    challenge:
      "Seasonal products with different units (per kg, per crate, per piece), a catalogue that changes every few weeks, and customers who mostly shop on their phones. The store had to build trust quickly and make it obvious that the fruit is fresh and natural.",
    approach: [
      "Built a warm, editorial design that puts the produce first — large photography, generous spacing and a clear 'Shop the Collection' path.",
      "Designed a product system that handles mixed units and combos, with 'Add' and 'Buy Now' on every card for a faster checkout.",
      "Added trust signals up front: the four-step orchard-to-door promise, delivery information and customer stories.",
      "Organised the catalogue into curated collections — fresh fruits, raw honey, nuts, oils, dates and spices.",
    ],
    features: [
      { t: "Seasonal catalogue", d: "Featured picks and seasonal favourites that the team can update as the harvest changes." },
      { t: "Flexible pricing units", d: "Products sold per kg, per crate, per piece or as family combos." },
      { t: "Category collections", d: "Shop by category for fruits, dates, honey, nuts, oils and spices." },
      { t: "Mobile-first checkout", d: "Quick add-to-cart and buy-now actions designed for phone shoppers." },
    ],
    role: ["UI/UX Design", "Web Development", "E-commerce Setup", "Content Structure"],
    results: [],
  },
  {
    slug: "nuqtah-institute",
    title: "Nuqtah Institute",
    projectTitle: "Nuqtah Institute",
    category: "Education",
    year: "2026",
    live: "https://nuqtahinstitute.com/",
    cover: "/projects/project-2.jpg",
    tagline: "From a single dot to meaningful masterpieces.",
    overview:
      "Nuqtah Institute teaches Arabic calligraphy, general art, kids' creative courses, English and maths. The website needed to present many different courses clearly — in Bangla — and turn interested visitors into enrolled students.",
    challenge:
      "Very different audiences (adult art learners and parents of young children) on one site, a large course catalogue, and a primarily Bangla-speaking audience that needed a simple, guided path to enrol.",
    approach: [
      "Wrote and structured the site in Bangla first, with English labels where they help clarity.",
      "Grouped courses into clear disciplines so each audience finds their path in one click.",
      "Explained the learning journey in four simple steps — discover, apply, learn, showcase — to remove doubt before enrolling.",
      "Highlighted the institute's heritage and student numbers to build trust.",
    ],
    features: [
      { t: "Discipline-based navigation", d: "General art, Arabic calligraphy, kids' creative hub, kids' English and magic maths." },
      { t: "Guided enrolment journey", d: "A four-step path from choosing a course to showcasing work." },
      { t: "Bangla-first content", d: "Natural, readable Bangla typography throughout." },
      { t: "Art & frame shop", d: "A space to present framed pieces alongside the courses." },
    ],
    role: ["UI/UX Design", "Web Development", "Bangla Content Structure"],
    results: [],
  },
  {
    slug: "byat-al-qalam",
    title: "Byat Al-Qalam",
    projectTitle: "Byat Al Qalam",
    category: "Art Studio",
    year: "2026",
    live: "https://byatalqalam.com/en",
    cover:
      "https://hprelnlqhmegifeqkmmf.supabase.co/storage/v1/object/public/project-covers/1791098074970-c4532mfhpc.png",
    tagline: "Where every stroke becomes a story.",
    overview:
      "Byat Al-Qalam is the studio of artist Lubna Akter — original calligraphy and abstract paintings, classes and commissions. The site brings the gallery, the classroom and the artist's story under one roof.",
    challenge:
      "One brand doing three things — selling original paintings, running classes and telling the artist's story — without the site feeling cluttered or like a generic online shop.",
    approach: [
      "Organised the whole site around 'three doors, one house': Learn, Collect and Discover.",
      "Designed a gallery-style collection with the artwork as the hero, each piece with its title, artist and price.",
      "Gave the artist her own section so collectors connect with the person behind the work.",
      "Built it bilingual so both local and international visitors feel at home.",
    ],
    features: [
      { t: "Online gallery", d: "Original, signed paintings presented like an exhibition, with prices." },
      { t: "Classes", d: "Hands-on calligraphy and painting courses, from first reed pen to finished canvas." },
      { t: "Artist story", d: "A dedicated section introducing Lubna Akter and her work." },
      { t: "Bilingual", d: "English and Bangla versions of the site." },
    ],
    role: ["Art Direction", "UI/UX Design", "Web Development"],
    results: [],
  },
  {
    slug: "osman-al-ahnaf",
    title: "Osman Al Ahnaf",
    projectTitle: "Osman Al Ahnaf",
    category: "Portfolio",
    year: "2026",
    live: "https://osmanalahnaf.online/",
    cover: "/projects/project-3.jpg",
    tagline: "Cinematic stories, frame by frame.",
    overview:
      "Osman Al Ahnaf is a video editor, typographer, designer and writer. He needed a portfolio that felt closer to cinema than content — one place for his videos, Bangla typography posters and writing.",
    challenge:
      "Five different crafts — editing, content, typography, design and writing — had to sit together without diluting his point of view, while keeping heavy video and image work fast to browse.",
    approach: [
      "Opened with a showreel and a single clear line about who he is.",
      "Presented the five disciplines as one connected practice instead of separate services.",
      "Built dedicated video and photo sections so each body of work gets room to breathe.",
      "Kept the interface dark and quiet so the work itself carries the mood.",
    ],
    features: [
      { t: "Showreel hero", d: "A two-minute reel up front to show the range in seconds." },
      { t: "Video library", d: "Cinematic shorts, vocal pieces and tutorials, organised by type and year." },
      { t: "Typography gallery", d: "Bangla poetry and lyrics set as posters." },
      { t: "Project enquiries", d: "A direct 'start a project' path for new clients." },
    ],
    role: ["UI/UX Design", "Web Development"],
    results: [],
  },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export const caseStudyBySlug = (slug?: string) => caseStudies.find((c) => c.slug === slug);

/** Link to the case study page for a project title, if one exists. */
export const caseStudyPathFor = (projectTitle: string) => {
  const c = caseStudies.find((cs) => norm(cs.projectTitle) === norm(projectTitle));
  return c ? `/projects/${c.slug}` : undefined;
};
