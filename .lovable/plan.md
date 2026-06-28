## Projects Page Plan

Apnar existing dark + gold luxury brand (Cormorant Garamond + Inter) match kore notun Projects page banabo.

### 1. Route & Navigation
- New route: `/projects` (register in `src/App.tsx`)
- Nav er "Hire Me" pasher menu te "Projects" link add korbo (Index + About duitatei)

### 2. Page Structure (`src/pages/Projects.tsx`)

**Section A — Hero strip**
- Big serif heading: "Selected Work"
- Subline: "A curated archive of websites, landing pages and brand systems shipped between 2019–2026"
- Small gold counter chip: "05 Projects · 18+ Sites Delivered"

**Section B — Filter bar (sticky, minimal)**
- Pills: `All · WordPress · Landing Page · E-commerce · Custom`
- Active pill = gold underline, smooth transition

**Section C — Masonry Grid (core)**
- True CSS masonry (CSS columns: `columns-1 md:columns-2 lg:columns-3`, varying image heights)
- Each card:
  - Project cover image (varying aspect ratios for masonry feel)
  - Hover: image scale 1.05, dark overlay fade-in, gold corner accent reveals
  - Bottom info bar: Title (serif) · Category (gold uppercase micro-text)
  - Two icon buttons appear on hover: **Live Site** (↗) + **Case Study** (→)
- 5 real project slots + 1 "More coming soon" placeholder card

**Section D — CTA footer**
- "Have a project in mind?" + Hire Me button (matches existing site)

### 3. Animations (level 3 — balanced)
- **Scroll-triggered fade-up** on each card with stagger (IntersectionObserver, no library needed)
- **Hover**: image zoom + overlay + info slide-up (CSS transitions, 400ms ease-out)
- **Filter switch**: cards fade-out → re-fade-in with slight Y movement
- **Hero**: existing `fade-up` animation reused
- **Cursor follow** subtle gold dot on cards (optional, lightweight)

### 4. Reusable Component
- `src/components/ProjectCard.tsx` — card with image, hover overlay, links
- `src/data/projects.ts` — array of 5 projects (apni pore real data + image dile shaja replace korbo)

### 5. Design Tokens (reusing existing)
- Background: `--background` (dark)
- Accent: `--gold`
- Text: existing `--tx`, `--txm`, `--txf`
- Card border: gold 10% opacity, hover 40%
- No new colors needed — purely uses existing system

### 6. Placeholder Content
5 ta sample project entry banabo (WordPress site, Landing page, E-commerce, Portfolio, Custom build) — title, category, dummy live link, dummy image (Unsplash placeholder). Apni pore real image + link diye replace korben.

---

**Implementation order:**
1. `src/data/projects.ts` — data array
2. `src/components/ProjectCard.tsx` — card component with hover + scroll animation
3. `src/pages/Projects.tsx` — full page (hero + filter + masonry + CTA)
4. `src/App.tsx` — register `/projects` route
5. Add "Projects" link to nav in Index.tsx + About.tsx

Approve korle implement kore deboo.