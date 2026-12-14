# centrovea.com redesign: instructions for the web designer and Claude Code

Dec 12, 2026 · Prepared for @Kristian Fodor, MBA · Version 1.0 · Confidential

This report tells the web designer and Claude Code how to rebuild the current development site (martin-michalek.github.io/centrovea-web) into the final centrovea.com. It combines Kristian's decisions of 12 December 2026, the approved [Final website text](https://claude.ai/artifact/FQXVTqtB8WM4BZKcUCgXEn), the [review of the development site](https://claude.ai/artifact/X4Bc3MhAqGq8ecXzDWZrwW) and the [sales-conversion benchmark](https://claude.ai/artifact/PzXjW6PHpozKF87rwgCHq2). Where this report and the development site differ, this report applies. Where this report and the Final website text differ on wording, the Final website text applies, except for the changes listed in section 6.

## 1. Rules that apply to every page

These rules are not negotiable. Claude Code must check each of them automatically before every deployment (see section 9).

1. **Approval before publication.** Every text that is not word for word from the Final website text is a draft. Mark it in the source with data-draft="true" and show it on the staging site with a yellow side bar. Kristian Fodor revises and approves all draft text in writing before the site goes live. Nothing is published without his approval.
2. **Anonymous clients.** No client, end client, partner or employer is named anywhere: not in text, image file names, alt texts, metadata, comments in the code, or the repository history. Clients are described by sector, size and region only, as in the Final website text.
3. **No engineers on projects.** No case, reference or project names or describes an individual engineer, and no case says "the engineer" or "he/she". Projects are presented as competencies of CENTROVEA™. The roles column states the function delivered (for example "architecture and delivery lead, team of five"), never a person.
4. **Results in numbers.** Every case opens with a one-line result, in figures wherever a figure exists. Use only the figures in section 6. Never round up, combine or invent a figure. Where a figure is missing, keep the case without it; do not write a placeholder on the public site.
5. **No prices.** No rates, fees, day rates, package prices or currency amounts anywhere. Pricing is explained only as logic (scope, seniority, third parties).
6. **No photographs of people.** Use the CI circles, thin grey line drawings and initials cards.
7. **No machine-readable email addresses.** Write info(at)centrovea.com and email-abuse(at)centrovea.com as text only. No mailto: links, no email addresses in JSON-LD, metadata or JavaScript. No personal telephone numbers, emails or social profiles of any person.
8. **Names only with consent.** Only the people already profiled in the Final website text appear. Future board or pool members are not mentioned, not even by first name, until their profile and written consent exist.
9. **One contact point.** The only call to action on the whole site is DIALOGUE (see section 2).
10. **No index until launch.** Keep noindex, nofollow on every page of the staging site. Remove it only on the production domain at launch.
11. **Equal weight and one voice.** Management Services and Software Engineering Services are presented as equal service lines (section 3.1). No fact is repeated in full on several pages, and no two pages may contradict each other (section 3.2).
12. **Names and titles.** No academic or professional titles anywhere on the site, only first name and surname. Kristian Fodor and Jakub Trstensky are shown with their full names. All other people are shown with their first name and the initial of their surname, followed by a full stop, for example "Lucia K." or "Radovan F.". The Imprint is the only exception: it names the managing directors in full, as the law requires.
13. **No personal availability.** No availability, working hours, start dates, notice periods or other dates concerning any person appear on the site. This is internal information.

## 2. Navigation and sitemap

### 2.1 Main menu (header)

The header contains, from left to right: the colour logo (link to the home page), then three menu items in this order:

**WHO WE ARE · WHAT WE DO · DIALOGUE**

- Menu items are written in capitals, letter-spaced, in the CI typeface.
- **DIALOGUE replaces "Book a capacity call".** Both meant the same thing: the visitor's contact initiative. There is no separate header button. DIALOGUE is the last menu item and is visually emphasised as a rectangular button in light blue #0093D1 with white text, so it reads as the call to action.
- **Software Engineering and Management Services are removed from the main menu.** They are reached through WHAT WE DO.
- Remove the two dropdown buttons "Start with the 4-week Pilot Pod" and "Begin with an Operating Diagnostic" from the header. These entry offers belong on the service pages.
- A language switch (EN · DE) sits at the far right, after DIALOGUE. Until the German version exists, hide it.

### 2.2 Behaviour of WHAT WE DO

- **Click** on WHAT WE DO opens the page /what-we-do/. This page shows the two service groups side by side as two equal cards: **Management Services** (blue #005EA8) and **Software Engineering Services** (light blue #0093D1). Each card has the service name, a two-sentence description, the list of its offers as links, and a "More →" link to the service page.
- **Hover or keyboard focus** on desktop may open a small two-column dropdown with the same content: column 1 Management Services with its four mandates and the Operating Diagnostic; column 2 Software Engineering Services with its four products, the Pilot Pod and References. The dropdown must not contain buttons. It must stay open while the pointer moves into it, and close with Escape.
- On touch devices there is no hover dropdown: a tap on WHAT WE DO opens /what-we-do/.

### 2.3 Mobile menu

A hamburger opens a full-screen panel with the same three items in the same order, and the two service groups listed under WHAT WE DO. DIALOGUE is the last item, styled as a full-width button.

### 2.4 Sitemap

| Level | Page | URL |
|---|---|---|
| 0 | Home | / |
| 1 | Who We Are | /who-we-are/ |
| 1 | What We Do (hub) | /what-we-do/ |
| 2 | Management Services | /what-we-do/management-services/ |
| 3 | Four mandate detail pages: performance-cost, governance-transactions, asset-governance, company-building (section 3.1); anchors #diagnostic and #selected-mandates on the service page | (same page) |
| 2 | Software Engineering Services | /what-we-do/software-engineering/ |
| 3 | Delivery Pod | /what-we-do/software-engineering/delivery-pod/ |
| 3 | Modernisation Sprint | /what-we-do/software-engineering/modernisation-sprint/ |
| 3 | Senior Engineer on Demand | /what-we-do/software-engineering/senior-engineer-on-demand/ |
| 3 | References | /what-we-do/software-engineering/references/ (301 redirect from /cases/) |
| 1 | Dialogue | /dialogue/ (with ?interest=management, engineering or careers) |
| footer | Our Story, Sustainability, Fraud Alert, Careers, Allied Resources | /our-story/ etc., unchanged |
| footer | Imprint, Compliance, Terms of Use, Privacy Policy | unchanged |

Breadcrumbs on every page below level 1, starting with "What We Do" where applicable.

### 2.5 Calls to action

- Every call to action on the site leads to /dialogue/, with the matching interest preselected.
- Button label: **DIALOGUE**. A short context line may stand above the button. For example, on engineering pages: "Have a release at risk or a system to modernise? Describe it in a 30-minute call." On Management Services: "Facing a result that has to be delivered? Describe your situation." (Both lines are from the approved text.)
- The submit button of the Dialogue form keeps its approved label "Request a proposal".
- Remove every other button label ("Book a capacity call", "Let's talk", "Start with…", "Begin with…").

### 2.6 Footer

- Light background (#F6F6F6) with the black one-colour logo, as Kristian decided on 11 December.
- Four columns: What We Do (Management Services, Software Engineering Services, References) · Company (Who We Are, Our Story, Sustainability, Careers, Allied Resources, Fraud Alert) · Legal (Imprint, Compliance, Terms of Use, Privacy Policy) · Dialogue (one line and the DIALOGUE link).
- Footer line: "CENTROVEA Management Services s.r.o. · Nevädzová 6/F, 821 01 Bratislava, Slovak Republic · Company Registration Number 44249489 · VAT ID SK2022647275 · © 2026 CENTROVEA™ Management Services".
- Tagline: replace "Delivered from Bratislava, in your time zone" with "Delivered from Bratislava, in Central European Time." (Draft, for approval.)

## 3. Design system

- **Colours (CI manual):** blue #005EA8 for Management Services; light blue #0093D1 for Software Engineering Services, links and section labels; grey #A3A4A6; black. Use tints of these colours only; no other greys or accent colours. Form errors are shown in black with an icon, not in red.
- **Typeface:** Minion Pro on the web, with Times as the fallback. No other typefaces.
- **Headings:** the H1 of every page is the page name (for example "Management Services"). A slogan may follow as a subline, never as the H1. H2 section headings are light blue, letter-spaced capitals.
- **Banners:** compositions of translucent CI circles on white, light blue and blue with one grey circle, arranged differently on each page. Management pages lead with blue, engineering pages with light blue.
- **Illustrations:** thin grey line drawings in the CI style (building section, hospital plan, network of nodes, laptop with code, rail workshop, road network). No faces, no stock photographs.
- **Profile cards:** initials in a CI circle, name, role, competence areas, "Full profile" link. No photograph.
- **Case cards:** see section 6.1.
- **Figures:** all key figures are rendered as plain HTML text, never as animated counters that start at zero.
- **Accessibility:** WCAG 2.1 AA. Colour contrast at least 4.5:1 for body text (check light blue on white for small text, and use blue #005EA8 where light blue fails). Visible keyboard focus, skip link, alt text for every illustration, logical heading order, form labels and error messages linked to their fields.
- **Responsive:** check at 1440, 1024, 768 and 390 px. No horizontal scrolling. Tap targets at least 44 px.

### 3.1 Equal weight for the two service lines

Visitors, business customers and auditors of either service line must see a balanced firm with two equal service lines. The following rules apply.

- **Fixed order everywhere:** Management Services first, Software Engineering Services second (Part A and Part B of the approved text). This applies to the WHAT WE DO page and dropdown, the home-page cards, the proof strip, the footer, the Dialogue interest boxes and the sitemap.
- **Same visual weight:** cards of equal size, equal text length (within about 10 percent), the same number of offers shown and the same number of result lines on the home page (two each).
- **Same page skeleton for both service pages,** section by section:

| Section | Management Services | Software Engineering Services |
|---|---|---|
| H1 and introduction | Management Services | Software Engineering Services |
| How every engagement starts | Operating Diagnostic | Pilot Pod and Technical analysis |
| Offers | Four mandates, each with its own detail page | Four products, each with its own detail page |
| How pricing works | Pricing logic, no figures | Pricing logic, no figures |
| How we operate | Mandate-specific text, with a reference to the four principles | Engineering-specific text, with a reference to the four principles |
| Where we engage | Approved text | Approved text |
| Evidence | Selected Mandates: eight cards with result lines | References: client engagements and competence references with result lines |
| Delivery base | Management Delivery Base (short version, link to Who We Are) | Delivered from Bratislava |
| Focus | Approved text | Approved text |
| Who leads | Kristian Fodor | Jakub Trstensky |
| Call to action | DIALOGUE (interest: Management) | DIALOGUE (interest: Engineering) |

- **Detail pages for the four mandates (new):** each mandate gets its own page, with the same layout as the engineering product pages: When it is needed, What the client receives, Process, Price (logic only), Client inputs, Risk and exit, a matching Selected Mandate teaser, and DIALOGUE.
  - URLs: /what-we-do/management-services/performance-cost/, /governance-transactions/, /asset-governance/ and /company-building/.
  - The anchors on the service page stay as short summaries linking to these pages.
  - Content comes only from the approved mandate texts and the Operating Diagnostic text. Any wording added to fit the layout is a draft for Kristian.
- **Equal evidence:** the Software Engineering page shows three reference teasers, and the Management Services page shows the eight Selected Mandates in the same card format. The engineering References page shows no more than eight cards, so that neither line looks larger.
- **No stream-specific element in shared places:** the header, the home hero, the footer and Who We Are contain nothing that belongs to only one service line.

### 3.2 No repetition, no contradiction

- **Each fact is stated in full in one place only.** Other pages refer to it in one sentence with a link.
  - The four principles: in full on Home and What We Do; one sentence plus a link on the service pages.
  - The pricing logic: in full once on each service page; the FAQ answer is one sentence plus a link.
  - The delivery bases: in full on Who We Are; short versions with a link on the service pages.
- **One term for each thing.** Use the terms in the table below, on every page, in menus, metadata and JSON-LD.

| Thing | Term to use | Do not use |
|---|---|---|
| Service line 1 | Management Services | Operating Mandates, Management (alone) |
| Service line 2 | Software Engineering Services (menu, breadcrumbs: Software Engineering) | Engineering Services, Engineering (alone) |
| Entry offer, management | Operating Diagnostic | Diagnostic phase, assessment |
| Entry offers, engineering | Pilot Pod; Technical analysis | Trial, test sprint |
| Evidence, management | Selected Mandates | Cases |
| Evidence, engineering | References | Cases, projects |
| Contact | DIALOGUE; form button "Request a proposal" | Book a capacity call, Contact us, Let's talk |
| Time zone | Central European Time (CET) | your time zone |
| Board | Competence & Expertise Board | Advisory board, experts |

- **Figures and terms must agree on every page.** For example:
  - Pilot Pod: four weeks, five working days' notice.
  - Framework agreements: 30 days' notice.
  - Senior Engineer on Demand: from 80 hours per month, minimum one month, then two weeks' notice. Operation and Support: minimum six months, then three months' notice including handover.
  - Profiles within 48 hours; start within 10 working days.
  - Answers to Dialogue enquiries within two working days.
  - Years of experience: one figure only, once approved.
- **Known contradictions to remove:**
  - "only way to contact" versus the (at) addresses;
  - "more than ten years per engineer" versus the actual profiles;
  - "in your time zone" for UK and Irish clients;
  - executives shown twice;
  - "English on every engagement" without the German qualification.
- **Automated check:** Claude Code adds a check (section 9.2) that searches all pages for the "Do not use" terms, and lists every figure from the list above with the pages where it appears, so that differing values are visible.

## 4. Page-by-page instructions

Text source for every page: the Final website text. The changes below are adjustments to structure, order and additions.

### 4.1 Home (/)

Order of sections:

1. **Hero:** H1 "CENTROVEA™" with the approved headline "Accountability for Operating Outcomes" as subline, and the approved introduction. One button: DIALOGUE.
2. **Two equal cards:** Management Services and Software Engineering Services, same size, same weight, Management Services on the left (Part A of the approved text). Each card links to its service page.
3. **Key-fact line** (approved): Established in 2008 · Executive mandates in Central Europe · Engineering clients in Germany and the Nordic countries · Delivery base in Bratislava, CET.
4. **Proof strip (new, draft):** four result lines, two per stream, each linking to its case:
  - "Hospital network: about 80% of service contracts renegotiated, maintenance costs down about 20%"
  - "Insurance operations unit: policy sales up about 20% year on year, unit EBITDA roughly doubled"
  - "Legacy core system rebuilt on a live database: 564 hidden defects removed, key views up to 150 times faster"
  - "Public-health platforms: response times cut to about 200 ms, capacity raised to about 1,000 concurrent users"
5. **The four principles** (approved): a written scope, a named lead, agreed authority, a clear end.
6. **Firm statement** (approved) and the DIALOGUE call to action.

Remove from the home page: "Release dates do not move…", the three engineering products, the Pilot Pod block and the six-step process. They belong on the engineering pages. The home page must present the two services as equal.

### 4.2 Who We Are (/who-we-are/)

Order: introduction → Our Operating Model → Our Values → Executive Leadership → The Management Delivery Base → The Engineering Delivery Base → Competence & Expertise Board → DIALOGUE.

- Restore the approved order: Management Delivery Base before Engineering Delivery Base.
- **Executive Leadership:** Kristian Fodor and Jakub Trstensky with the full profiles from the Final website text (rev. of 12 December).
- **Competence & Expertise Board:** list only the other board members. Add one sentence above the cards: "The members of the executive leadership also sit on the Competence & Expertise Board." (Draft, for approval.) This removes the duplicate profiles.
- Remove the "Further members" note entirely.
- Engineering Delivery Base: use the revised text ("at least [seven] years" and "in Central European Time"). The figure in brackets is pending Kristian's decision; until then show no figure.

### 4.3 What We Do (/what-we-do/)

- H1 "What We Do", the approved introduction, then the two service-group cards described in 2.2.
- Under each card, the list of its offers as links: Management Services: Operating Diagnostic and the four mandates (anchors). Software Engineering Services: Pilot Pod, Delivery Pod, Modernisation Sprint, Senior Engineer on Demand, Operation and Support, References.
- Approved Practices, How We Operate, Where We Engage and Focus texts follow below the cards.
- One DIALOGUE call to action at the end.

### 4.4 Management Services (/what-we-do/management-services/)

Approved order, restored:

1. H1 "Management Services"; subline "When a result cannot wait." (draft, if wanted).
2. Introduction (approved).
3. How Every Engagement Starts: the Operating Diagnostic (#diagnostic), followed by The First 90 Days (section 19).
4. Practices: the four mandates ("Four mandates", approved heading), each as a short summary linking to its detail page (section 3.1).
5. **Fees** directly under the four mandates: the pricing logic only, no figures.
6. The four principles, then How We Operate. Remove the heading "Four successive phases, until it runs without us" or submit it to Kristian as a draft.
7. Where We Engage.
8. **Selected Mandates** (#selected-mandates). H2 "Selected Mandates", followed by the approved sentence "The following mandates were led by Kristian Fodor…". Eight case cards with result lines (sections 6.3 and 19).
9. Focus (missing on the development site: restore it). The Confidentiality section is removed (section 18).
10. Who Leads Management Services, then DIALOGUE.

### 4.5 Software Engineering Services (/what-we-do/software-engineering/)

1. H1 "Software Engineering Services"; subline "Senior engineers who own the result." (draft, if wanted).
2. Introduction (approved problem opening and positioning).
3. Key facts (four figures). Replace "10+ years of experience per engineer" with the figure Kristian approves; until then use "Senior engineers only".
4. **How to start (new structure, approved content):** two cards side by side.
  - **Pilot Pod:** four weeks on the client's backlog, two senior engineers and a CENTROVEA™ lead, scope and price agreed in writing, five working days' notice, the client keeps all results.
  - **Technical analysis:** one week, fixed scope, written analysis and migration scope, the client keeps both.
5. Products: four product cards in this order: Delivery Pod, Modernisation Sprint, Senior Engineer on Demand, Operation and Support. Heading "Four engineering products" (replaces the approved "Three engineering products"; for Kristian's confirmation).
6. **References (new):** three case teasers with result lines, linking to /references/: legacy core-system rebuild, distribution-platform modernisation, national public-health platforms.
7. **AI-assisted delivery under engineering control (new, draft):** a short block with three facts from section 6.2. Proposed text: "CENTROVEA™ uses AI coding agents only inside verification gates: every change passes a build, automated tests, documentation and human review, and no source code leaves the client's network. In one platform, this raised the release rhythm from once every two weeks to every other working day. In another, 200 tickets were delivered in two days, each with full evidence."
8. How Pricing Works (approved).
9. How We Operate, with the six-step process graphic (approved).
10. Technologies (now filled in the Final website text).
11. Where We Engage (approved).
12. **Delivered from Bratislava** (approved; missing on the development site, restore it).
13. FAQ (approved, plus the new questions in 4.7).
14. **Focus** (approved; restore it).
15. Who Leads Software Engineering, then DIALOGUE.

Remove from this page: the headings "Release dates do not move. Your capacity should.", "Pick the shape of help your roadmap needs.", "No rate cards. One binding proposal." and "Senior level, or not at all.". Replace them with neutral headings, or submit them to Kristian as drafts.

### 4.6 Product pages (Delivery Pod, Modernisation Sprint, Senior Engineer on Demand)

- Same layout for all four pages (Operation and Support at /what-we-do/software-engineering/operation-and-support/): H1 product name, subline, introduction, When it is needed, What the client receives, Process, Price (logic only), Client inputs, Risk and exit.
- Add one matching reference teaser per page:
  - Modernisation Sprint: the legacy core-system rebuild.
  - Delivery Pod: the distribution-platform modernisation.
  - Senior Engineer on Demand: the road-infrastructure platform.
- End each page with DIALOGUE (interest: engineering).

### 4.7 FAQ additions (draft, for approval)

- **How is CENTROVEA™ different from a staffing agency or a large outsourcer?** CENTROVEA™ contracts a defined result under a named lead and is responsible for its delivery and handover. It does not place individual contractors, and it does not assign whoever is available.
- **What happens if an engineer becomes unavailable?** CENTROVEA™ provides a replacement with the same profile. Documentation and code review on every change ensure that knowledge stays in the client's repositories.
- **How is our code protected?** Work takes place only in the client's repositories and systems, on company-managed encrypted devices, under an NDA that outlasts the engagement. Access is granted, and can be withdrawn, by the client.
- **In which languages do you work?** The revised answer from the Final website text.

### 4.8 References (/what-we-do/software-engineering/references/)

- Rename the page from "Cases" to **"References"** (draft; Kristian to confirm). This avoids confusion with "Selected Mandates" and fits a competence presentation.
- H1 "References"; introduction (draft): "The following references show the engineering competencies of CENTROVEA™: modernisation of legacy systems in live operation, platform architecture, integration and applied AI. All clients are anonymised. Client names are disclosed only with the client's written consent, in individual presentations under a non-disclosure agreement."
- Two groups:
  - **Client engagements:** the publisher and the Nordic consultancy.
  - **Competence references:** the other five.
- One line under the group heading "Competence references" (draft, recommended): "Delivered by members of the CENTROVEA™ engineering team, in part before they joined CENTROVEA™." This keeps the presentation accurate in a way a client could verify, protects CENTROVEA™ against a claim of misleading advertising, and names no person. Kristian decides whether to keep it.
- Case format and texts: section 6.

### 4.9 Dialogue (/dialogue/)

- H1 "Dialogue", the approved introduction and form.
- **Interest boxes:** none ticked by default. The URL parameter ?interest=management, engineering or careers ticks exactly one box. Show the matching qualifying questions.
- **Contact sentence:** "This form is the main way to contact the firm." (corrected; the legal pages give the (at) addresses).
- **Country list:** frequent countries first, then the full list without the duplicates.
- **Spam protection without tracking before consent:** a honeypot field plus server-side rate limiting. If reCAPTCHA is used, load it only after the visitor has accepted cookies, and offer an alternative.
- **After a successful submission:** a confirmation page stating that a partner or a senior engineer answers within two working days.
- **Form data:** sent only to CENTROVEA™'s own mailbox over TLS, stored in the EU, never in the page source, never in analytics.

### 4.10 Careers (/careers/)

Purpose: attract senior engineers and managers to the CENTROVEA™ pool.

- Keep the approved Careers text and requirements. The experience requirement follows the figure Kristian approves for the engineers.
- **Download block (new):** heading "Software Engineer Profile Questionnaire"; two sentences explaining what it is and how long it takes; a button "Download the questionnaire (PDF)" linking to /downloads/CENTROVEA_Software_Engineer_Profile_Questionnaire.pdf; file size and version shown next to the link.
- **Return channel:** the questionnaire is not sent by email. The page says: "Please contact us through the Dialogue form (interest: Careers). We will then send you a personal, secure upload link." The Dialogue form must not accept file uploads.
- **Public file only.** Only the main questionnaire is published. The two confidential annexes (defence and dual-use; the venture) are never published; they are handed out individually.
- The PDF must be the final version approved by Kristian (see section 7). Until then, the download block is hidden on the staging site.

### 4.11 Footer pages and legal pages

- Our Story, Sustainability, Fraud Alert, Allied Resources, Imprint, Compliance, Terms of Use and Privacy Policy: as in the Final website text.
- **Privacy Policy:** add the processing of questionnaire data (purpose, legal basis, retention, rights) to match the questionnaire's own data-protection section. Draft, for Kristian and his lawyer.
- **Imprint:** the managing directors as registered (open item).

## 5. Corrections from the review of the development site

| # | Finding | Correction |
|---|---|---|
| 1 | Names of future board members shown | Remove the note completely |
| 2 | Visible placeholders | Remove every [bracket] from the public pages; show the block without the missing fact, or hide it |
| 3 | "Only way to contact" vs. (at) addresses | "main way" |
| 4 | Menu | Section 2.1 |
| 5 | Engineering dominates | Equal weight on Home; Management first |
| 6 | Landing page | Section 4.1 |
| 7 | Order on Management Services | Section 4.4 |
| 8 | Focus and Delivered from Bratislava dropped | Restore them (4.4, 4.5) |
| 9 | Who We Are order and duplicates | Section 4.2 |
| 10 | Slogans as H1 | H1 = page name; slogan as subline |
| 11 | Unapproved sales headings | Remove, or submit as drafts |
| 12 | Inconsistent service names | "Software Engineering Services" and "Management Services" everywhere, except breadcrumbs may shorten to "Software Engineering" |
| 13 | Insurance mandate without duration | "About one year" (pending confirmation of 2009 to 2010) |
| 14 | 10,000 devices shown as key figure | Do not highlight it; the result line uses the 80% renegotiation figure |
| 15 | Mandates heading | H2 "Selected Mandates" plus the approved sentence |
| 16 | Interest boxes ticked by default | Section 4.9 |
| 17 | "In your time zone" | "in Central European Time" |
| 18 | Clock tiles showing --:-- | Remove the clock tiles; state the time zone in text |
| 19 | noindex | Keep on staging; remove at production launch |

## 6. References and mandates: format and texts

### 6.1 Card format

Every case card has: a sector line (sector, region, period); a **result line** in bold, in figures; tags (service type); then three short paragraphs: Situation · What was delivered · Results. The result line is also used for teasers. Engineer names, the word "engineer" as a person and personal pronouns are not used. The role is written as a function: "Delivered: architecture and delivery lead in a team of five".

The full situation and result texts are in the Final website text (page Cases). Claude Code must rewrite "the engineer…" sentences there as impersonal sentences ("The architecture was designed…", "CENTROVEA™'s lead defined…") and submit the rewritten texts to Kristian as drafts.

### 6.2 Software Engineering references: result lines

| Reference | Result line (draft) | Source figures |
|---|---|---|
| Digital publisher and distributor, Germany (client engagement) | Selected pages from 10–20 seconds to about half a second, while two live production tenants keep trading | Engineers' questionnaires |
| Nordic digital consultancy (client engagement) | Long-term senior capacity within the partner's delivery teams | No figures; start year open |
| Rail-vehicle maintenance company, Central Europe | 221-screen undocumented system rebuilt on a live database; 564 hidden defects removed; key views up to 150 times faster | Questionnaire |
| National road-infrastructure operator, Central Europe | Legacy platform split into about six services in daily use; releases from every two weeks to every other working day | Questionnaire |
| National public-health programme, Central Europe | Four of about ten national modules in production; response times cut to about 200 ms; capacity raised to about 1,000 concurrent users | Questionnaires |
| Agricultural data portal, Czech Republic | National portal for 350+ users and more than 33 TB of map files, with millisecond response times | Questionnaire |
| AI-assisted delivery with verification gates | 200 tickets delivered in two days, each backed by build, tests, documentation and screenshots | Questionnaire and the engineer's published articles |

Additional figures available for the detailed texts (use only these): 108 similar screens merged into 46; about 3,750 automated tests where there were none; one query from 4.9 s to 0.03 s; one calculation from almost 6 s to 1 ms; more than 31,000 orders; five languages; 20-chapter specification with 77 recorded decisions; 3–5 s removed from the main preview page; test coverage about 80%; 900 GB of map data; 1,433 pages indexed locally with zero failures.

### 6.2a Additional competence reference: European road administrator (decision of 12 December 2026)

This reference is presented fully anonymised. Its figures are given only as approximate ranges, so that the customer cannot be identified. Do not name the country, the type of structure, the partner, the end client, any product name or any year. Do not place this reference next to the Nordic consultancy engagement, and do not link the two in any way (no cross-links, no shared tags, no shared period).

**European road administrator: real-time monitoring and control platform, modernised in live operation** *Modernisation · Integration · Several years, ongoing · Senior backend and architecture roles within a delivery team of 10 to 20 engineers*

- **Result line:** Core modules nearly two decades old moved to current Java and Spring Boot in live operation; key response times from several seconds to well under one second.
- **Situation:** a European road administrator relies on a platform that monitors and controls road infrastructure in real time. Some core modules date back almost twenty years, with little documentation and code that is hard to test. The platform must keep running while it is modernised.
- **What was delivered:**
  - migration of a legacy code base of more than 100,000 lines from standalone Java applications to current Java and Spring Boot LTS, with all libraries upgraded and SQL queries optimised;
  - more robust event processing with Apache Kafka and Kafka Streams, and better memory management;
  - integration tests that call the real interfaces and queries before every deployment;
  - redesign of service boundaries and of messaging between microservices, including the consolidation of one responsibility that had been spread over several services;
  - mentoring of junior developers.
- **Scale (ranges):** more than 1,000 connected field devices and sensors (OPC UA, MQTT); several hundred to more than a thousand events per second; a database in the tens of gigabytes; around a hundred operational users.
- **Results (ranges):** key response times reduced from several seconds to well under one second; automated test coverage raised from the low double digits to between 60 and 80 percent; critical findings in static code analysis reduced to zero.

**Not to be used anywhere:** the words tunnel, Norway, Nordic and Scandinavian; the names of the partner, the end client and the administration; exact figures from this project; video surveillance (a separate project, not cleared).

### 6.3 Selected Mandates: result lines (draft)

| Mandate | Result line |
|---|---|
| Healthcare technical services platform, Central Europe | From an inactive entity to operating profit in the second year; hospital receivables cut from about 60 to about 30 days |
| Nationwide private hospital network, Central Europe | About 80% of maintenance and service contracts renegotiated; recurring maintenance costs down about 20% |
| Industrial technology company, Europe and North America | Governance separated and an industrialisation decision framework in place within six months, without premature capital commitments |
| Newly founded EU-regulated financial institution | Licence obtained under the EU framework, with cross-border passporting, and first product brought to market |
| Insurance company within an international financial group, Central Europe | Policy sales up about 20% year on year; unit EBITDA roughly doubled; operating costs down about 30% |

Both insurance-related cases stay public (decision of 12 December 2026). Three further mandates and their result lines: section 19.

## 7. Software Engineer Profile Questionnaire (download on Careers)

The current questionnaire (v1.4, internal) will be replaced by a public edition before launch. Requirements:

- **Audience:** senior engineers whose first language is not English. Target language level B1: short sentences, common words, no idioms, no abbreviations without explanation.
- **Structure:**
  - a cover page;
  - "How to use this questionnaire" (time needed, how to answer, how to return it);
  - Parts A to F as in v1.4;
  - a glossary;
  - the data-protection section.
- **For every question:** the question; "What we mean" (a plain explanation); "Why we ask"; "How to answer" (format, length, units); and a short example answer. Explain every term that may be unclear, for example "senior level", "anonymised form", "non-compete clause", CEFR language levels A1 to C2, "posting notification" and "measurable result".
- **Removed from the public edition:** the two confidential annexes, every internal note, and any mention of how CENTROVEA™ processes answers internally.
- **Format:**
  - a fillable PDF with form fields, in CENTROVEA™ CI;
  - a Word version for those who prefer it;
  - version number and date on every page.
- **Approval:** Kristian approves the final text. Only the approved PDF goes online.

Claude prepares this public edition as a separate deliverable in this project.

## 8. Search, metadata and structured data

- Page titles and descriptions: from the Final website text (section "Page titles and search descriptions"). Update them for the renamed References page and for What We Do.
- **JSON-LD:**
  - Organization on the home page: name, legal name, address, VAT ID and registration number; no email and no telephone.
  - Service on each service and product page.
  - BreadcrumbList on every page below level 1.
- One H1 per page. Canonical URL on every page.
- **Files:**
  - sitemap.xml and robots.txt, set to block everything on staging and to allow crawling on production;
  - a 301 redirect from /cases/ to /references/;
  - a custom 404 page with links to the three menu items.
- Social sharing image: a CI circle composition with the logo, never a photograph.

## 9. Technical instructions for Claude Code

### 9.1 Build

- **Content and templates:**
  - Keep the site static (HTML, CSS, vanilla JavaScript) for staging review.
  - Hold all page text in content files (Markdown or YAML), separate from templates, so that Kristian's revisions can be applied without touching code.
  - Keep the cases and mandates as structured data (one entry each: sector, period, tags, result line, situation, delivered, results, draft flag).
- **Shared components:**
  - header with menu;
  - footer;
  - service card;
  - case card;
  - profile card;
  - DIALOGUE call-to-action band;
  - FAQ accordion (keyboard accessible, anchors open the right item).
- **Interface behaviour:**
  - The WHAT WE DO dropdown follows section 2.2.
  - Do not let hover and click toggle against each other.
- **Cookies and fonts:**
  - Cookie banner with equal "Accept" and "Decline" buttons.
  - No analytics, fonts or scripts from third parties load before consent. Host the fonts locally.
- **Performance:**
  - Lighthouse 90 or more for Performance, Accessibility, Best Practices and SEO, on mobile and desktop.
  - SVG for the logos and drawings.
  - No image above 200 KB.
- **Production route:**
  - If the production site is built in WordPress and Divi (the current live platform), the static staging site is the reference design.
  - Every rule in this report applies to the WordPress build as well.

### 9.2 Automated checks before every deployment (must all pass)

1. **Forbidden names:** a case-insensitive search of all output files, including metadata and JSON-LD, finds no client, partner, employer or person name from a list that Kristian keeps outside the repository. The list covers at least the partner and client names used internally, all engineer surnames, and the names of people who have not yet consented. The repository must not contain the list itself.
2. **No prices:** no match for currency signs or codes (€, EUR, CHF, USD) followed or preceded by a number, and no "per hour", "/h", "per day" or "day rate".
3. **No email links:** no mailto:; no string matching an email pattern; the (at) form only.
4. **No placeholders:** no "[" … "]" brackets, "TODO", "lorem" or "Your Subtitle Goes Here" in the public pages.
5. **Drafts flagged:** every element with data-draft="true" is listed in a report. The production build fails while any draft remains.
6. **Menu:** the header contains exactly WHO WE ARE, WHAT WE DO and DIALOGUE, in this order, on every page and in the mobile menu.
7. **One CTA label:** no button text other than DIALOGUE, "Request a proposal", "More →", "Full profile", the download button and "Show available slots".
8. **Headings:** exactly one H1 per page, equal to the page name.
9. **Links:** no broken internal links; every anchor exists.
10. **Form:** submitting with ?interest=engineering ticks only Software Engineering Services; required-field errors are announced to screen readers.
11. **Layout:** no horizontal overflow at 390, 768, 1024 and 1440 px; screenshots of every page are saved for review.
12. **Indexing:** noindex present on staging and absent on production.

### 9.3 Hand-over package

The package contains:

- the repository;
- a README (how to build, how to edit content, how to run the checks);
- a list of all draft texts for Kristian's approval, with page and position;
- screenshots of every page at desktop and mobile width;
- the check report.

## 10. Approval workflow

1. Claude Code builds the staging site from this report and the Final website text.
2. The designer reviews layout and CI compliance.
3. Kristian receives the draft list and the screenshots, revises every draft text, and approves in writing.
4. Approved texts are applied. All checks are re-run.
5. After Kristian's final approval, the site moves to the production domain and noindex is removed.

## 11. Kristian's decisions of 12 December 2026: implementation

These decisions override any earlier statement in this report or in the Final website text.

1. **Engineer experience: "7+ years" (corrected by Kristian on 12 December).** Use "7+ years of professional coding experience per engineer" in the key facts, and "at least seven years of professional coding experience" in the Engineering Delivery Base, the Delivery Pod page and the Careers requirements. Use no other figure anywhere.
2. **"References".** Rename the engineering Cases page to References (/what-we-do/software-engineering/references/, 301 redirect from /cases/). Keep the one-line disclosure under "Competence references": "Delivered by members of the CENTROVEA™ engineering team, in part before they joined CENTROVEA™."
3. **Insurance cases stay public.** Keep the insurance mandate in Selected Mandates. The engineering insurance experience stays in the one-line "Further experience" paragraph only, without figures.
4. **Publisher and Nordic engagements.**
  - Publisher: "Ongoing since 2025".
  - Nordic consultancy: "Ongoing since 2024".
  - Delete the bracketed words "[designed and built the publisher's IT system and]". The scope reads (draft): "CENTROVEA™ took over the publisher's legacy system, which was error-prone and built on outdated code that no longer worked effectively, and is redesigning it step by step while it remains in daily operation. CENTROVEA™ also operates and maintains the system, including bug fixing and daily support."
  - The result sentence about years of operation and resolution time is removed.
5. **Names and titles:** rules 12 and 13 in section 1.
  - Executive Leadership: "Kristian Fodor" and "Jakub Trstensky", with no title line. Their function is stated once in the first sentence of the profile, for example "leads Management Services" or "leads Software Engineering Services".
  - Board: "Peter K.", "Radovan F.", "Lucia K.", "Erika N.", "Lubomira S.", "Jake S.". Initials cards use the same two letters as before. Profile texts begin with the first name only.
  - Remove "Founder & Managing Partner", "Managing Partner, Head of Engineering" and "Member of the Competence Board" as visible titles. The section heading already says what the group is.
  - No dates, availability, hours or notice periods for any person.
6. **Nordic partner and the road-administrator reference.**
  - The partner is never named.
  - The road-administrator reference follows section 6.2a.
  - The Nordic consultancy engagement keeps only its generic description, and the two are never linked.
  - Nothing about the partner's contracts, its end client or any audit appears on the site, in the repository or in this report's public derivatives.
7. **German.** FAQ answer (draft): "English is the working language of every engagement. Contract and steering meetings can be held in German, led by Kristian Fodor together with CENTROVEA™'s technical lead." Do not name the technical lead until Kristian confirms the name.
8. **Imprint and Privacy Policy.**
  - Imprint: managing directors Kristian Fodor and Jakub Trstensky, exactly as registered in the Slovak Commercial Register.
  - Privacy Policy: name the category of recipient only: "a hosting provider that processes data on our behalf within the European Economic Area under a data processing agreement". Do not name the company.
9. **Operation and Support (fourth engineering product, approved by Kristian on 12 December).** Build its page as described here and in the Final website text. The page text is a draft for Kristian's approval. Add a reference teaser: the distribution-platform engagement (operation, maintenance and daily support).
  - Proposed content: continued operation of a system that CENTROVEA™ has delivered or taken over. This covers monitoring, handling of incidents during business hours in Central European Time with agreed response times, security patches, dependency and platform upgrades, a monthly budget for small changes, and a monthly report.
  - How it differs from the other three products:
    - Delivery Pod: builds new scope.
    - Modernisation Sprint: a one-off project.
    - Senior Engineer on Demand: capacity inside the client's team.
    - Operation and Support: CENTROVEA™ runs a defined system under service levels.
  - No 24/7 service, and no guaranteed resolution times.
10. **Questionnaire.** The public Software Engineer Profile Questionnaire is published only after Kristian's approval, planned by 15 December 2026. Until then, the Careers download block stays hidden.

## 12. Additional features (Kristian's decisions of 12 December 2026)

### 12.1 Call slot after the Dialogue form (approved)

- After a successful submission, the confirmation page offers: "Would you like to fix a 30-minute call now?" with an embedded scheduler showing slots in Central European Time, with the visitor's local time shown beside them.
- **Tool:** a booking tool hosted in the EU, under a data processing agreement. It loads only after the visitor has accepted the necessary cookies, or after a click on "Show available slots". There must be no third-party scripts before that.
- **Calendar:** the slots come from a shared CENTROVEA™ calendar, not from a personal calendar. No personal names, emails or phone numbers appear in the booking flow. The meeting invitation is sent from a CENTROVEA™ functional mailbox.
- **Routing:** the booking carries the interest from the form (Management Services, Software Engineering Services or Careers), so that the right partner takes the call.
- **Optional:** if the visitor skips the booking, nothing changes: the answer follows within two working days, as promised.
- **Privacy Policy:** add the booking tool as a category of recipient (draft, for Kristian and his lawyer).

### 12.2 Client statements (not now)

Not implemented for now. Prepare only an optional "statement" field in the case data structure (quote, function and sector of the person, consent date), hidden while empty.

### 12.3 Insights (approved in two phases; build now, keep hidden)

- **Build now:**
  - an Insights overview page (/insights/) and an article template (/insights/<slug>/), with author shown in the name format of rule 12 (for example "Pavol M."), date, reading time, service-line tag (Management Services or Software Engineering Services) and a DIALOGUE band at the end;
  - a "Related insights" component that service, product and reference pages can show, selected by tag;
  - a "Latest insight" line for the home page.
- **Hidden until Kristian switches it on:** one configuration flag (insights.visible = false). While false:
  - no links, no footer entry, no related-insights blocks and no home-page line are rendered;
  - the pages are excluded from the sitemap and return 404 in production.
- **Phase 1 (from three approved articles):** set the flag to true. Insights then appears in the footer (column Company) and as related articles on the matching pages.
- **Phase 2 (from about eight articles and a regular publishing rhythm):** add INSIGHTS to the main menu, between WHAT WE DO and DIALOGUE.
- **Content rules:**
  - Articles are published only after Kristian's approval.
  - Both service lines are covered.
  - No client, partner or project names.
  - Republished articles from an author's own site carry a canonical link to the original, and are published only with the author's written consent.

### 12.4 Sector landing pages (strategy approved; build now, keep hidden)

- **Build three page templates now:**
  - transport and infrastructure software;
  - publishing and e-commerce platforms;
  - public-sector and health platforms.
- **Each page contains:**
  - the sector's typical problems;
  - the matching offers from both service lines where relevant;
  - the references and Selected Mandates tagged with the sector;
  - related insights;
  - DIALOGUE.
- **Hidden until there are two to three references per sector:** one flag per sector (for example sectors.transport.visible = false). While false:
  - no links point to the page;
  - the page is excluded from the sitemap and returns 404 in production.
- **When a page is switched on:** add it to the WHAT WE DO hub page under a heading "By sector" and to the footer. Do not add it to the main menu.
- **Text:** all sector-page text is a draft for Kristian's approval.

### 12.5 Certifications (planned)

No certification logo, badge or claim ("certified", "in preparation", "compliant with") appears on the site until the certificate has been issued. When it has been issued, show it in a "Certifications" line in the Engineering and Management Delivery Bases on Who We Are, with the standard, the scope and the certification body, as text. The analysis of which certifications to pursue is a separate internal document.

## 13. Management Services additions approved by Kristian (12 December 2026)

These texts are approved and are in the Final website text. Use them word for word; do not mark them as drafts.

- **Key-facts line** under the Management Services intro, in the same component as the four key figures on Software Engineering (equal weight, section 3.1): Operating Diagnostic in 3 to 8 weeks · Mandate start within 2 to 4 weeks of signature · Standard mandate duration 6 to 18 months; longer where the owner requires continuity · Scope, authority and fee agreed in writing before deployment.
- **Operating Diagnostic duration** is now three to eight weeks everywhere (service page, hub card, mandate detail pages, SEO descriptions).
- **New block "What a CENTROVEA™ Mandate Is"** after the intro: three columns (Consultancy, Interim placement, CENTROVEA™ mandate) plus one closing sentence.
- **New block "When a Mandate Is Needed"** after it: one group per mandate, each linking to its accordion (anchor), plus one line "Across all mandates". Reuse each group as "When it is needed" on the four mandate detail pages.
- **Fees:** one added sentence on the bounded commitment.
- **"A clear end"** (shared principle, both service lines): one added sentence on the structured handover and closing review.
- **Selected Mandates:** new outcome-led titles for all five cases. The card title is the outcome-led line; the italic mandate and role line stays below it (section 6 card format).
- Automated check to add: the strings "three to six weeks" and "3 to 6 weeks" must not appear anywhere on the site.

## 14. New "Clarity" block on the WHAT WE DO hub page (draft, awaiting Kristian's approval)

- **Placement:** WHAT WE DO hub page, directly under the two service cards (Part A / Part B), before the footer. One block for both service lines; neutral styling (grey #A3A4A6 circle accents, no stream colour), so neither line dominates (section 3.1).
- **Content:** heading "Clarity" (H2, letter-spaced light blue like all H2), one subline, seven items, one closing link line. Text exactly as in the Final website text, section "Clarity". Mark the whole block data-draft="true" until Kristian approves it.
- **Layout:** seven items as a two-column list on desktop (one column on mobile); each item = bold short title + one sentence. No icons with numbers, no counters, no figures.
- **Links:** "When it starts" links to the key-facts line of each service page; "What the commitment is" links to Fees (Management Services) and How Pricing Works (Software Engineering); closing line links to How Every Engagement Starts.
- **No repetition (section 3.2):** the block must not repeat the key figures (3 to 8 weeks, 2 to 4 weeks, 48 hours, 10 working days), the trust-signal labels (CET, GDPR by default, on site) or the four principles word for word. Automated check: none of these strings may appear inside the Clarity block.
- **Wording rule:** the heading and texts are CENTROVEA™'s own. Do not reuse headings or phrases from competitor websites (for example "Benefits of cooperation").

## 15. Service-line names: CENTROVEA™ Core and CENTROVEA™ Code (approved by Kristian, 12 December 2026)

- **Names:** CENTROVEA™ Core = Management Services (blue #005EA8). CENTROVEA™ Code = Software Engineering Services (light blue #0093D1). The creative name always appears together with the descriptive name, e.g. "CENTROVEA™ Core · Management Services", so visitors and search engines understand the offer.
- **Home page boxes and WHAT WE DO hub cards:** headings, box texts and buttons exactly as in the Final website text ("Explore CENTROVEA™ Core →", "Explore CENTROVEA™ Code →"). Each box text first explains what the name stands for (Core = the operating core of an organisation; Code = the software its products and systems run on), then the offer.
- **Line above the two home-page boxes:** "The operating core, and the code that runs it." Draft: data-draft="true" until Kristian approves.
- **Menu:** WHAT WE DO submenu entries "Core · Management Services" and "Code · Software Engineering". Hub dropdown column titles the same.
- **Service pages:** a small letter-spaced eyebrow above the banner headline ("CENTROVEA™ CORE" above "Management Services"; "CENTROVEA™ CODE" above "Software Engineering Services"). URLs stay unchanged (/what-we-do/management-services/, /what-we-do/software-engineering/) for SEO.
- **SEO:** keep "Management Services" and "Software Engineering" in titles and H1; add Core / Code in the meta description only.
- **Hub card fix:** Software Engineering now lists four products (incl. Operation and Support) and the technical analysis as an entry offer.
- **Before launch:** no ® sign. A trademark clearance search for both names (EUIPO and Swiss register, classes 35 and 42) is pending on CENTROVEA™'s side; this does not block development.

## 16. Founder's quote on the home page (approved by Kristian, 12 December 2026)

- **Placement:** home page only, centred directly under the two Core / Code boxes and above the key-facts line. It must appear nowhere else on the site (Who We Are now carries a different sentence).
- **Text:** verbatim, never edited: "Most value is lost in the gap between strategic intent and operational outcome, and closing that gap requires contractual accountability."
- **Typography:** Minion Pro italic, larger than body text, a thin light-blue (#0093D1) rule above; no oversized decorative quotation marks.
- **Attribution:** the "KF" initials disc used on the profile card, then the name only, "Kristian Fodor" (no title), and a link "Read profile →" to his profile on Who We Are. No photograph and no signature image.
- **Line under the quote** (small, grey, not italic, visibly not part of the quote): "This premise governs both CENTROVEA™ Core and CENTROVEA™ Code."
- **Markup:** <figure><blockquote> with <figcaption>; no quotation schema markup.
- **Automated check:** the quote sentence occurs exactly once in the built site.

## 17. Home page sphere: "dimmer" light effect instead of pulsing (Kristian, 12 December 2026)

**Intended effect.** The big sphere in the home page visual must not pulse. It behaves like a bulb on a dimmer switch. Light starts as a small, soft glow at the centre of the sphere. It grows steadily outwards and brighter until the whole sphere is lit. Then it dims steadily back to the small glow at the centre. The cycle repeats without stopping.

**Rules:**

1. **The sphere itself never moves.** It does not change size, position or outline. Only the light inside it changes.
2. **Light comes from the centre.** Use a radial gradient centred in the sphere: bright core, CI light blue #0093D1 in the middle zone, transparent at the edge. Both the reach of the light (radius) and its brightness grow together, then shrink together.
3. **Continuous, slow, smooth.** One full cycle is 10 seconds: 5 seconds from minimum to maximum, 5 seconds back. Use ease-in-out (sine curve), so the light slows gently at minimum and maximum, as a hand turning a dimmer would. There are no jumps, flashes, blinks or pauses.
4. **Minimum never goes dark.** At minimum, a soft glow of about 15 percent of the sphere's diameter remains at about 35 percent opacity. At maximum, the light fills the whole sphere at full opacity, without spilling outside its edge.
5. **Clipped to the sphere.** The light layer sits inside the sphere (border-radius: 50%; overflow: hidden), so it never lights the page background.
6. **Performance.** Animate only transform and opacity of one light layer (GPU-composited). Do not animate box-shadow, filter: blur or gradient stops frame by frame.
7. **Accessibility.** With prefers-reduced-motion: reduce, there is no animation. The sphere shows a static, half-lit state (scale 0.6, opacity 0.7).
8. **The other circles of the composition stay static.** Only the big sphere has the effect.

**Reference implementation (CSS):**

```
.sphere {
  position: relative;
  border-radius: 50%;
  overflow: hidden;            /* light stays inside the sphere */
  background: rgba(0, 147, 209, 0.12);  /* unlit sphere, CI light blue tint */
}
.sphere::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(0, 147, 209, 0.55) 35%,
      rgba(0, 147, 209, 0.20) 60%,
      rgba(0, 147, 209, 0) 72%);
  transform: scale(0.15);
  opacity: 0.35;
  will-change: transform, opacity;
  animation: sphere-dimmer 5s ease-in-out infinite alternate;  /* 5 s brighter + 5 s dimmer = 10 s cycle */
}
@keyframes sphere-dimmer {
  from { transform: scale(0.15); opacity: 0.35; }  /* minimum: small glow at centre */
  to   { transform: scale(1.4);  opacity: 1;    }  /* maximum: whole sphere lit (gradient ends at 72%, so 1.4 fills the edge) */
}
@media (prefers-reduced-motion: reduce) {
  .sphere::after { animation: none; transform: scale(0.6); opacity: 0.7; }
}
```

**Acceptance check (for Claude Code and the designer):** record 20 seconds of the home page. The sphere's outline must stay identical in every frame. The light must reach the edge of the sphere once and return to the small central glow once per 10 seconds, with no visible step or flash. Kristian approves the final speed and brightness on the staging site; adjust only the duration (between 8 and 14 seconds) and the maximum opacity if he asks.

## 18. Pre-release decisions (Kristian, 12 December 2026)

The Final website text now contains all of these changes. Build from it; the points below are what the build must additionally do.

1. **One register for the whole site.** The Software Engineering pages (service page, four product pages, References, FAQ) still use "we / our / your". During the build, convert them to the formal register used everywhere else, with CENTROVEA™ as the subject and "the client" instead of "you". Do not change facts, figures or meaning; show every converted sentence to Kristian before publishing (data-draft="true" until approved).
2. **Hidden until available:** newsletter and events. Build the newsletter consent row of the Privacy Policy, the newsletter/events wording in "Information Collection" and the Allied Resources accordion "CENTROVEA™ Newsletters" behind a flag newsletter.visible=false, events.visible=false. Nothing about them is shown until Kristian switches them on.
3. **Only one road reference.** The site shows a single road reference, "National road-infrastructure operator, Central Europe". Section 6.2a ("European road administrator") is withdrawn: do not build it.
4. **Mandate detail pages:** four pages at /what-we-do/management-services/performance-cost/, /governance-transactions/, /asset-governance/ and /company-building/, text exactly as in the Final website text (draft until approved). Link each accordion on the Management Services page and each "When a Mandate Is Needed" group to its page.
5. **Careers:** text block for the public Software Engineer Profile Questionnaire is in the Final website text. Add a download button for the PDF (provided by 15 December 2026) and a file-upload field in the Dialogue form for the topic Careers only if Kristian confirms that return channel. Never publish the confidential annexes.
6. **Address everywhere:** "OC RETRO Building, Nevädzová 6/F, 821 01 Bratislava" in the footer, Dialogue page, Imprint and Privacy Policy. Automated check: every occurrence of "Nevädzová" is preceded by "OC RETRO Building".
7. **Removed for good:** the Confidentiality section on the Management Services page, the two lists under Where We Engage, the home page introduction sentence, the camera and Norway references in the engineering lead's profile, and the sentence about the AI engine being "the best in-house AI tool". Automated check: the strings "Norway", "tunnel", "camera", "best in-house" and "life sciences" must not appear on the site.
8. **References wording:** the second part of References is titled "Engineering Competence of CENTROVEA™ Engineers"; each case uses the label "Engineering competence". No case names or describes an individual engineer.

## 19. CENTROVEA™ Core alignment and confidentiality (Kristian, 13 December 2026)

The Final website text now contains all of these changes. Build from it; the points below are what the build must additionally observe.

1. **Confidentiality rule for all content.** Only directional data is published: ranges and approximate figures. Never publish contract forms, employment or mandate set-ups, who appointed whom, who participates under which conditions, or detailed breakdowns of figures. Mandate dossiers are not public. Do not add any such detail during the build, including in alt texts, metadata or structured data.
2. **New block "Along the Ownership Cycle"** on the Management Services page, directly after "When a Mandate Is Needed": a horizontal line with four CI circles (Before signing, After closing, Value creation, Handover, carve-out and exit), each with its short text; the mandate names appear as small labels. On mobile, the line becomes vertical.
3. **New block "The First 90 Days"** directly after the Operating Diagnostic: three steps (Days 1 to 14, 15 to 45, 46 to 90) in the same step format as the engineering "How Every Engagement Starts", followed by the "Excluded from the first 90 days" line. Keep the sentence on exceptions depending on the structure and extent of the engagement.
4. **"When a Mandate Is Needed" extended** for Governance & Transaction Readiness, Technical Infrastructure & Asset Governance, Company Building & Organisation and "Across all mandates". The same points appear on the matching mandate detail pages; keep both in sync.
5. **Eight Selected Mandates.** Three cards added after the insurance case, same card format (section 6.1), result lines:
  - Healthcare facilities ahead of a change of ownership, Central Europe: carve-out completed without interruption of care; transaction-ready assessments delivered within the investor's timeframe.
  - Family-owned outpatient healthcare network, Central Europe: handover to a family successor without disruption; management team restructured with new operations, finance and business development management.
  - Residential care network, about 180 beds, Central Europe: complete business plan documentation delivered; facility planning and design can commence in 2027. Add the new cards to "Related mandates" on the Governance & Transaction Readiness and Company Building & Organisation detail pages, as in the Final website text. Banned strings in these cards: "hospitals", "breast", "rehabilitation".
6. **New sentences in existing blocks** (text exactly as in the Final website text): independence sentence in Fees; operator-liability sentence after the Focus line of the introduction; "both sides of the same type of service contract" in Kristian Fodor's profile; mandate team wording "working alone or with a CENTROVEA™ team as the engagement requires".
7. **Engagement model.** The Visegrad sentence now says that CENTROVEA™ works either directly with its clients or through its partner organisations, within the Visegrad countries and beyond. Remove any wording elsewhere (development site, metadata, FAQ) that says CENTROVEA™ works outside the Visegrad countries only through partners.
8. **Automated check:** the strings "appointed by", "employment contract", "named in the contract" and "shareholder committee" must not appear on the site.
