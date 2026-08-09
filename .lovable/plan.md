# SEO Plan for Ibrahim Kholilullah Portfolio

## Goal
Improve on-page SEO, fix technical issues, and set up Google Search Console so the site ranks well for the personal brand "Ibrahim Kholilullah" and related service keywords.

## Current issues found
- All pages share the same `<title>` and meta description.
- Canonical and `og:url` still point to `ibrahimkholilullah.lovable.app` instead of the live custom domain `ibrahimkholilullah.com`.
- Heading hierarchy is broken (skips levels) on Home, About, and Projects pages.
- Some images lack descriptive `alt` text; mobile menu button has no accessible label.
- Google Search Console is not connected.
- Sitemap exists but may not be submitted to search engines.

## Proposed steps

### 1. Fix per-page metadata (Home, About, Projects)
- Write unique `<title>` and `<meta name="description">` for each public route.
- Update canonical and `og:url` to self-reference each page under `https://ibrahimkholilullah.com/`.
- Add page-specific Open Graph / Twitter metadata.

### 2. Fix accessibility & heading structure
- Correct heading hierarchy so only one `<h1>` per page and levels do not skip.
- Add descriptive `alt` text to logo and project images.
- Add `aria-label` to mobile menu toggle buttons.

### 3. Update sitemap & robots.txt
- Refresh `lastmod` dates and confirm all public routes (`/`, `/about`, `/projects`) are listed.
- Keep `Sitemap:` directive pointed at `https://ibrahimkholilullah.com/sitemap.xml`.

### 4. Connect & verify Google Search Console
- Add the custom domain property or URL-prefix property for `https://ibrahimkholilullah.com/`.
- Inject the verification meta tag into `index.html`.
- Submit the sitemap via Search Console.

### 5. Structured data cleanup
- Keep existing Person and ProfessionalService JSON-LD.
- Ensure the `url` fields use `ibrahimkholilullah.com`.

### 6. Optional content growth (decide after technical fixes)
- Add a `/blog` or `/guides` route with one starter article (e.g., "How to choose a web designer for small businesses") to target broader service keywords.

## Outcome
After this plan: unique metadata per page, clean heading structure, verified Search Console property, submitted sitemap, and stronger indexing signals for the personal brand and services.
