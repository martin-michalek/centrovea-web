# CENTROVEA website

Static Astro site. The wording comes from `docs/final-website-text.md`, the page structure and text rules from `docs/redesign-instructions.md`.

The look does not follow the design part of the instructions: it is the modern design with the 3D bubble, glass cards and Manrope headings, chosen on 2026-12-14. The white palette is the default; the button in the header switches to dark mode and the browser remembers the choice (`localStorage.theme`). Styles are in `src/styles/global.css`, animations in `src/scripts/motion.ts`, the bubble in `src/components/HeroScene.astro`.

## Run

```bash
npm install
npm run dev               # http://localhost:4321
npm run build             # preview build in dist/, then the checks
npm run build:production  # live build; fails while draft texts remain
```

## Change a text

- Pages, mandates, products, cases, people: one Markdown file each in `src/content/`
- Home page, What We Do, menu and call-to-action texts: `src/data/site.json`
- `## Heading {#anchor}` sets the anchor of a section
- Texts waiting for approval carry `data-draft="true"` or `draft: true`. Open any page with `?drafts` to see them marked with a yellow bar (until the tab is closed); remove the marker once approved.

## Switches

`src/config.ts` holds content that is built but hidden (insights, newsletter, questionnaire, German switch), the address that receives the Dialogue form, and the booking tool. Sector pages have `visible: false` in their own file.

## Checks

`npm run build` runs `scripts/check.mjs` and writes `reports/check.md` and `reports/drafts.md`. A failed check stops the GitHub Pages deployment.

The list of names that must never appear is not kept in this repository. Pass its path to check for them:

```bash
FORBIDDEN_NAMES=/path/to/names.txt npm run check
```

## Open before going live

- Approval of the texts in `reports/drafts.md`
- `FORM_ENDPOINT`: until it is set, the Dialogue form checks the input but sends nothing
- Cookie and spam tools: the Privacy Policy names CookieYes and reCAPTCHA, the site uses its own banner and a hidden field
- Real 301 redirect from `/what-we-do/software-engineering/cases/` on the final server (GitHub Pages only allows a redirect page)
- Typeface: the instructions ask for Minion Pro, the site uses Manrope and Inter Tight
