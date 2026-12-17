# 07. Page Specifications

Section-by-section blueprints for every page. Copy is in [08-content.md](08-content.md). Components are in [06-component-library.md](06-component-library.md). Tokens are in [05-design-system.md](05-design-system.md).

**Legend:** `D` dark band `#0B0B0B`. `L` light `#FFFFFF`. `G` grey `#F2F2F2`. Col numbers refer to the 12-column grid.

## 0. Global page shell

```
<body>
  SkipLink
  Navbar (fixed)
  <main id="main"> ...page sections... </main>
  Footer
```

- One `h1` per page. Headings descend without skipping levels.
- Landmarks: `header` (navbar), `nav`, `main`, `footer`.
- Every section has an accessible name via its heading (`aria-labelledby`).

---

## 1. Home `/`

### 1.1 Hero (D) `min-h: 760px`, top padding 132 px

```
┌──────────────────────────────────────────────────────────────────────┐
│ [pill navbar]                                                        │
│                                                       ·  ·  ·        │
│ + STRATEGY FIRST  + CLEAR SCOPE & PRICING  + ZORYX    ·  SPHERE  ·   │
│                                                       ·  ·  ·        │
│ Crafted with care.                                                   │
│ Delivered as promised.                                               │
│ Built for growth.                                                    │
│ ──────────────────────────────────────────────────────────────────── │
│ We design and build websites and online     [Start a project ↗]      │
│ stores for growing businesses, then help    [See our services ↗]     │
│ you win customers through SEO and ads.                               │
└──────────────────────────────────────────────────────────────────────┘
```

| Element | Spec |
|---|---|
| Eyebrow row | Three `Eyebrow` items, `+` prefix. First in `#CFCFCF`, others `#9B9B9B`. |
| H1 | "Crafted with care. Delivered as promised. Built for growth." `display-lg`, max 920 px, `text-balance`. Each sentence on its own line on desktop. |
| Divider | 1 px `#2C2C2C`, top of the bottom row |
| Supporting copy | `body-lg`, `#CFCFCF`, `max-w-prose` |
| CTAs | `primary` "Start a project", `secondary-dark` "See our services". Right aligned on desktop, stacked on mobile. |
| Background | Hero glow (see design system 2.5), `ParticleSphere` right 60% |
| Entrance | After the intro: headline lines rise 24 px with blur 6 px to 0, staggered 80 ms. See [09-motion-and-intro.md](09-motion-and-intro.md). |
| Mobile | Sphere sits behind the text at 40% opacity, 60% of hero height. H1 at 40 px. CTAs full width. |

### 1.2 Who we are + marquee (L)

| Part | Spec |
|---|---|
| Header grid | Eyebrow "Who we are" (cols 1-3). H2 (cols 4-12) "Most businesses do not need more tools. They need one reliable team." Below it `body-lg` paragraph. |
| Marquee | Six capabilities with crimson dots, between two hairlines |

### 1.3 What we do (D) `#services`

| Part | Spec |
|---|---|
| Header | Eyebrow "What we do", H2 "Everything your business needs online", note `[TODO: Confirm launch list]` (dev only) |
| List | Six `ServiceRow` items, in the order of `zoryx.md` section 6 |
| End | Optional text link "See all services ↗" to `/services` |

### 1.4 Work (L) `#work`

| Part | Spec |
|---|---|
| Header | Eyebrow "Selected concepts", H2 "Websites that win customers", note `[TODO: Real projects]` (dev only) |
| Grid | Three `WorkCard`s, equal columns on desktop, single column on mobile |
| Caption | Under the grid: "These are concept projects that show how we work. Real client work will appear here as it launches." |
| Link | "See all work ↗" to `/work` |

Reference variation, optional: staggered layout where the middle card is offset 48 px down (as on Exioraa), only if all three images keep the same 16:10 ratio.

### 1.5 Packages (G) `#packages`

| Part | Spec |
|---|---|
| Header | Eyebrow "Ways to work with us", H2 "Clear pricing. On-time delivery. No surprises." |
| Cards | Starter, Growth (featured), Scale. Equal height. |
| Footnote | "One-time project fees for builds, monthly retainers for marketing and maintenance. Final prices are provided in a written proposal before work starts." |

Prices stay `[TODO: Price]` until supplied.

### 1.6 Why Zoryx and Process (L)

| Part | Spec |
|---|---|
| Header | Eyebrow "Why Zoryx", H2 "Good businesses deserve great websites" |
| Promises | Four `PromiseCard`s, 4 columns desktop, 2 tablet, 1 mobile |
| Process | Hairline above. Five `ProcessStep`s, 5 columns desktop, stacked on mobile. |

Promises are marked `[TODO: owner to confirm]`. Keep them out of production until confirmed, or ship with owner approval recorded.

### 1.7 About and FAQ (L) `#about`

| Part | Spec |
|---|---|
| Left (cols 1-5) | Eyebrow "About Zoryx Studios", H2 "Good businesses deserve great websites. We build yours.", About paragraph, founder line `[TODO]`, link "More about us ↗" to `/about` |
| Right (cols 6-12) | Accordion with three to five questions |

### 1.8 Final CTA (L) `#contact`

| Part | Spec |
|---|---|
| Glow | One soft crimson ellipse behind the heading |
| Content | Centered. Eyebrow "Get started". H2 `display-md` "Launching a new brand or upgrading an old website? Let's talk." Two buttons. |
| Buttons | `primary` "Start a project" to `/contact`. `secondary-light` "Get a free website audit" only when the offer is confirmed. |

### 1.9 Footer (D)

See section 9 below.

---

## 2. Services `/services`

| # | Section | Band | Spec |
|---|---|---|---|
| 1 | Page hero | D | Eyebrow "Services". H1 "Everything your business needs online". Supporting line from the brand description. No sphere, a small orbital-arc graphic top right. Quick-jump pills linking to each service anchor and `#packages`. |
| 2 | Service sections x6 | alternate L and G | One per service, anchored by slug. See below. |
| 3 | Packages | G | Same as Home 1.5, `id="packages"` |
| 4 | Process | L | Same as Home 1.6 process |
| 5 | FAQ | L | Pricing, timelines, audit, support |
| 6 | Final CTA | L | Same as Home 1.8 |

### Service section layout

```
┌────────────────────────────────────────────────────────────┐
│ 01 / SERVICE     Website design and development            │
│                                                            │
│ What it is      │ Who it is for   │ What is included       │
│ one paragraph   │ one paragraph   │ • item                 │
│                 │                 │ • item                 │
│                 │                 │ • item                 │
│                                                            │
│ [Start a project ↗]                                        │
└────────────────────────────────────────────────────────────┘
```

- Left rail (cols 1-3): index and eyebrow, sticky on desktop.
- Content (cols 4-12): H2 at `headline-lg`, then three columns on desktop, stacked on mobile.
- The CTA links to `/contact?service=<slug>`.
- Slugs: `website`, `ecommerce`, `performance-marketing`, `seo`, `branding`, `maintenance`.

---

## 3. Work `/work`

| # | Section | Band | Spec |
|---|---|---|---|
| 1 | Page hero | D | Eyebrow "Work". H1 "Websites that win customers". Line: "Concept projects that show how we think and build." |
| 2 | Grid | L | `WorkCard`s, 3 columns desktop, 2 tablet, 1 mobile. Three concept cards at launch. |
| 3 | Honesty note | L | Short paragraph explaining Concept labels |
| 4 | Final CTA | L | "Have a project in mind? Let's talk." |

**Rule:** if the owner prefers to hide the Work section until real projects exist (allowed by `zoryx.md`), remove the nav link, the Home section, the sitemap entry, and redirect `/work` to `/services`. Make this a single config flag `features.work`.

Later, a case study page `/work/[slug]` follows this template: hero image, summary row (service, year, platform), challenge, approach, result, next project. Results only appear when real and approved.

---

## 4. About `/about`

| # | Section | Band | Spec |
|---|---|---|---|
| 1 | Page hero | D | Eyebrow "About Zoryx Studios". H1 "Good businesses deserve great websites." Lead: "We build yours." |
| 2 | Story | L | Two-column: left sticky eyebrow, right the About copy from `zoryx.md` section 9 |
| 3 | Founder | L | Photo (4:5, `rounded-lg`), name, title, 2-3 sentence bio. All `[TODO]` until supplied. If no photo, use the emblem on `#F2F2F2`. |
| 4 | How we work | G | The four promises as `PromiseCard`s |
| 5 | Process | L | Five steps |
| 6 | Team | L | Only if the owner supplies team members. Otherwise show the line "Founder-led, with specialist freelancers" **only if true** `[TODO]`. |
| 7 | Final CTA | L | Same as Home |

---

## 5. Contact `/contact`

```
┌──────────────────────────────────────────────────────────────┐
│ D  Page hero:  "Let's talk"   eyebrow "Contact"              │
├──────────────────────────────────────────────────────────────┤
│ L  cols 1-5: details              cols 6-12: FormCard        │
│    Email [TODO]                   Name                       │
│    WhatsApp [TODO]                Email                      │
│    Location [TODO]                Business name              │
│    LinkedIn [TODO]                Service needed             │
│    Response time [TODO]           Budget range (optional)    │
│    "What happens next" 3 steps    Message                    │
│                                   [Send enquiry ↗]           │
└──────────────────────────────────────────────────────────────┘
```

| Part | Spec |
|---|---|
| Hero | Dark band, shorter (min 360 px). H1 "Let's talk about your project." |
| Details column | Detail rows with `label-md` caption and `body-lg` value. Rows with no value are hidden in production. |
| What happens next | Three numbered steps: We read your message. We reply with questions or a call time. You get a written scope, timeline, and price. (The third repeats the promise, so confirm it first.) |
| Form | See `ContactForm`. Pre-selects the service from `?service=`. |
| Alternative | A small line below the form: "Prefer email? Write to `[TODO: email]`." |

---

## 6. Privacy `/privacy` and Terms `/terms`

- Dark compact hero with H1, light body.
- Prose layout: `max-w-prose`, `headline-md` for h2, `body-md` for text, table of contents on the left on desktop.
- Last-updated date line.
- Content `[TODO: legal text]`. Do not ship generated legal text without owner or lawyer review.

---

## 7. 404

Dark band, centered. Faint orbital arc and a single star. H1 "Page not found". Line: "That page does not exist or has moved." Buttons: Home, Contact.

---

## 8. Navbar (all pages)

See [06-component-library.md](06-component-library.md#4-navigation). On inner pages the navbar sits over the dark page hero, so it needs no change. On light first sections, keep the dark pill (it is already dark).

## 9. Footer (all pages)

```
┌──────────────────────────────────────────────────────────────────────┐
│ D                                                                    │
│ Have a project in mind?          Sitemap    Services     Details     │
│ The Future, By Design. Tell us   Home       Web Design   City [TODO] │
│ about your business ...          Services   E-Commerce   LinkedIn    │
│ email / WhatsApp [TODO]          Work       Perf. Ads    Instagram   │
│                                  About      SEO          [TODO]      │
│                                  Contact    Branding                 │
│ ──────────────────────────────────────────────────────────────────── │
│ ZORYX STUDIOS  (giant wordmark)                                      │
│ Zoryx Studios © 2026. The Future, By Design.     Privacy  Terms      │
└──────────────────────────────────────────────────────────────────────┘
```

- Lead column spans 5, links span 7 (3 sub-columns).
- Wordmark: Geist, `display-lg` on desktop (`headline-lg` on mobile), `tracking-tighter`, `aria-hidden`. Allowed to be clipped at the bottom edge for effect **(optional)**.
- Copyright year is computed at build time.

## 10. Responsive behaviour

| Breakpoint | Changes |
|---|---|
| 1280+ | Full layout as shown. |
| 1024-1279 | Container padding shrinks. Service rows keep 12 columns. Hero H1 at `clamp`. |
| 768-1023 | Navbar links stay. Packages and work in 2 columns, third wraps. Process in 3 + 2. |
| 640-767 | Navbar collapses to the menu button. Grids go single column. |
| below 640 | Display sizes use the mobile tokens. Buttons stack full width. Sphere fades behind text. |

Test widths: 360, 390, 768, 1024, 1280, 1440, 1920. No horizontal scrolling at any width.
