# CENTROVEA website (Astro redesign)

New design of Kristian's prototype (the HTML files one folder up stay untouched for reference).
Same 19 pages, same texts, CI colours and logos.

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## Stack

- Astro (static pages, view transitions between pages)
- Tailwind CSS v4 (tokens in `src/styles/global.css`: CI blue `#005EA8`, light blue `#0093D1`, grey `#A3A4A6`)
- three.js hero scene (`src/components/HeroScene.astro`)
- GSAP ScrollTrigger + Lenis for scroll reveals and smooth scroll (`src/scripts/motion.ts`)
- Fonts: Instrument Serif (headings, stands in for the CI serif) and Inter Tight (body), self-hosted via Fontsource

All motion respects "reduce motion" in the OS settings.

## Where things live

- Engineering products: `src/data/products.ts` (one template renders all three pages)
- Navigation: `src/data/nav.ts`
- Legal and company pages: `src/pages/*.astro`

## Still open (same as the prototype)

- Yellow `[brackets]` are facts still to be supplied
- Dialogue form validates but sends nothing; connect a form handler with reCAPTCHA
- Pages carry `noindex`; remove at publication
- Cookie banner (CookieYes) not added yet
