## SEO Plan — Ibrahim Kholilullah Portfolio

সাইটের design, layout, content কিচ্ছু ভাঙবে না। শুধু **invisible/meta level** এ SEO improve করব যাতে Google ভালোভাবে index করতে পারে।

### কী কী করব

**1. `index.html` meta tags optimize**
- `<title>` — keyword-rich, <60 chars (e.g. "Ibrahim Kholilullah — Web Designer & Calligraphy Artist, Dhaka")
- `<meta name="description">` — <160 chars, service + location সহ
- `<meta name="keywords">` — relevant terms
- `<meta name="author">`, `<link rel="canonical">`
- Open Graph tags (Facebook/WhatsApp share preview)
- Twitter Card tags
- Favicon ঠিক আছে কিনা check

**2. Structured Data (JSON-LD)**
- `Person` schema (name, job title, location, social links, email)
- `ProfessionalService` schema (services list)
- এতে Google rich results দেখাতে পারবে

**3. Semantic HTML check (Index.tsx)**
- `<h1>` একটাই আছে কিনা confirm (এখন আছে — Ibrahim Kholilullah)
- Section heading hierarchy ঠিক (h2 → h3)
- Portrait image এর `alt` already আছে — ✓
- `<nav>`, `<section>`, `<footer>` already semantic — ✓

**4. `public/robots.txt` + `sitemap.xml`**
- robots.txt এ sitemap reference add
- Static sitemap.xml তৈরি (`/` এবং `/about`)

**5. Performance/technical SEO**
- Portrait image already `loading="eager"` (LCP এর জন্য ঠিক) — রাখব
- Viewport meta check (index.html এ আছে কিনা)
- Language attribute `<html lang="en">` ঠিক আছে কিনা

**6. About page (`/about`)** — যদি meta missing থাকে, সেটাও add করব (react-helmet বা document.title পদ্ধতিতে)

### যা করব না (Safety)

- কোনো visible design/layout/color/font change না
- কোনো content text rewrite না (যদি না তুমি বলো)
- কোনো dependency add না (react-helmet দরকার হলে আগে জিজ্ঞেস করব)
- Routing বা component structure ভাঙব না
- Backend / Cloud কিছু touch করব না

### Files যেগুলো change হবে

- `index.html` (meta, OG, JSON-LD)
- `public/robots.txt`
- `public/sitemap.xml` (new)
- হয়তো `src/pages/About.tsx` (শুধু meta এর জন্য, যদি দরকার হয়)

### Result

Google/Facebook এ search ও share করলে proper title, description, preview image দেখাবে। Ranking এর সম্ভাবনা বাড়বে। সাইটের চেহারা একদম unchanged থাকবে।

---

Plan approve করলে implement করব। কোনো অংশ skip বা add করতে চাইলে বলো।