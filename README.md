# Joshua Wema Wotia — Portfolio

A handcrafted, single-page portfolio built with plain HTML5, CSS3, and vanilla
JavaScript (no frameworks, no build step).

## Structure

```
portfolio/
├── index.html
├── css/
│   ├── styles.css        design tokens, layout, components
│   ├── animations.css    keyframes, scroll-reveal, reduced-motion
│   └── responsive.css    breakpoints
├── js/
│   ├── app.js             nav, loader, forms, filters, slider, command palette
│   ├── animations.js      scroll reveal, counters, typing, tilt, magnetic buttons
│   └── particles.js       canvas particle field + code-rain effect
├── assets/
│   ├── images/            add joshua.png, joshua-about.jpg, og-cover.jpg here
│   └── icons/              favicon + app icons (see manifest.json / index.html <head>)
├── robots.txt
├── sitemap.xml
├── manifest.json
└── llms.txt                AI/LLM discoverability file
```

## Before you deploy — things to finish

1. **Images**: drop in `assets/images/joshua.png` (transparent/background-removed
   headshot for the hero ring frame), `joshua-about.jpg` (About section), and
   `og-cover.jpg` (1200×630 social share image). The site references these
   paths but the actual image files are not included.
2. **Resume**: add `assets/Joshua_Wema_Wotia_Resume.pdf` — the Download Resume
   / Download CV buttons link to this path.
3. **Real contact details**: swap the placeholder phone number and confirm the
   email address in the Contact section and JSON-LD.
4. **Domain**: replace `https://joshuawotia.dev/` throughout (canonical tags,
   Open Graph, JSON-LD, sitemap.xml, robots.txt, llms.txt) with your real
   domain once you register one.
5. **Favicons**: generate a favicon package (favicon.ico, favicon.svg,
   apple-touch-icon.png, icon-192.png, icon-512.png) — a tool like
   realfavicongenerator.net works well — and place them in `assets/icons/`.
6. **Contact form backend**: the form currently only shows a confirmation
   message client-side. Wire it to a real endpoint (e.g. Formspree, a small
   Node/Express route, or a serverless function) to actually receive messages.
7. **Analytics**: GA4 / Search Console / Clarity / GTM are intentionally *not*
   wired in — add your tracking IDs when ready, right before `</head>`.

## Not included in this pass (see chat for why)

The original brief also called for a full blog CMS with categorized articles,
six standalone project detail pages (`/projects/show`, `/projects/tina-ai`,
etc.) each with their own schema and screenshots, and a sitemap-index for
multi-page content. That's a much larger build than a single-page portfolio —
happy to scope and build that as a follow-up once you've reviewed this.

## Performance & accessibility notes

- Semantic HTML throughout (`header`, `nav`, `main`, `section`, `article`,
  `footer`), one `<h1>` per page, visible focus states, skip link.
- `prefers-reduced-motion` is respected — animations are disabled/shortened.
- Particle canvas and code-rain only run in view (Intersection Observer) and
  skip animation entirely under reduced motion.
- Images use `loading="lazy"` except the hero portrait, which is
  `fetchpriority="high"` for LCP.
- No external JS frameworks — total JS is three small vanilla files.
