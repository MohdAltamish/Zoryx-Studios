# 01. Asset Analysis

This document records what is in the project folder, what each file tells us, and how conflicts between files are resolved.

## 1. Folder inventory

```
Zoryx Studios/
├── zoryx.md                              Brand context (source of truth for content)
├── ZORYX_INTRO_STYLE_BIBLE.md            Measured intro spec adapted for Zoryx
├── logo.png                              1476 x 1358, logo artwork
├── banner.png                            3061 x 1312, brand banner
├── intro.mov                             10.08 s, 2940 x 1912, silent, reference intro (Exioraa)
├── zoryx-intro.mp4                       9.00 s, 1920 x 1080, with audio, finished Zoryx intro
├── references/
│   ├── Exioraa Agency.pdf                Home page full-page capture
│   ├── About Exioraa ... Mohali.pdf      About page full-page capture
│   ├── Contact Exioraa ... Call.pdf      Contact page full-page capture
│   ├── Work   Case Studies ... .pdf      Work page full-page capture
│   └── reference.mov                     90.6 s, 2940 x 1912, 60 fps, site walkthrough
├── ui-ux/
│   ├── zoryx_a3c11e.md                   Copy of the brand context (same as zoryx.md)
│   ├── zoryx_studios_exioraa_system_design_system.md   Design tokens and rules
│   └── zoryx_studios_home/
│       ├── code.html                     Full home page mockup (Tailwind + vanilla JS)
│       └── images/image_1..3.png         Three concept images
└── zoryx-intro/                          HyperFrames project that produced zoryx-intro.mp4
    ├── SPEC.md, AGENTS.md, package.json, meta.json
    ├── index.html                        Root timeline (1920 x 1080, 60 fps, 9 s)
    ├── compositions/preloader.html       Word swaps and icons
    ├── compositions/logo-morph.html      Logo lockup reveal and fly-to-nav
    ├── compositions/hero.html            Hero, navbar, particle sphere
    └── assets/fonts, assets/sfx          Geist, Geist Mono, intro_sfx.wav
```

## 2. What each input tells us

### 2.1 `zoryx.md`: brand and content

- Defines identity, audience, six services, three proposed packages (no prices), four public promises, five-step process, slogan, trust line, voice rules, sitemap, home page section order, contact form fields, and technical requirements.
- Sets hard rules: no invented facts, visible `[TODO]` placeholders, label concept work as "Concept".
- Leaves open: founder, company details, contact details, niche, prices, tech stack, hosting, analytics, legal copy.
- Its visual section proposes champagne gold on charcoal with serif headings. The UI/UX system replaces that (see section 4).

### 2.2 `ui-ux/`: the design system you asked me to use

- **Palette:** obsidian `#0B0B0B`, white `#FFFFFF`, crimson `#D6282F`, plus grey steps (full list in [05-design-system.md](05-design-system.md)).
- **Type:** Geist for display and body, Geist Mono for eyebrows, tags, and index numbers.
- **Layout:** alternating full-bleed light and dark bands, 1360 px container, 96 px vertical rhythm.
- **Shape:** capsule pills (9999 px) for buttons and nav, 12 to 20 px for cards.
- **Motion:** one easing curve, `cubic-bezier(0.2, 0.75, 0.2, 1)`, 900 ms scroll reveal, 45 s marquee, reduced-motion support.
- **`code.html`:** a complete home page with nine sections, a canvas particle sphere, and a marquee. It is the best single guide to the intended build.
- **Concept images:** three images (storefront, brand stationery, lead-generation interface) already labelled "Concept" in the mockup.
- **Gap:** the design system refers to a `components/` folder (accordion, button, card, typography) that is not in the project. The component specs in [06-component-library.md](06-component-library.md) are rebuilt from `code.html`.

### 2.3 `references/`: the quality bar

Four Exioraa pages and one walkthrough video. Patterns worth reusing:

| Pattern | What it looks like | Use at Zoryx |
|---|---|---|
| Floating pill navbar | Rounded translucent bar, logo left, links centre, pill CTA right, active link in accent | Yes. Matches the mockup. |
| Dark hero with 3D dot sphere | Left-aligned three-line headline, crimson and white dot sphere on the right, mono labels along the bottom, CTAs bottom right | Yes. |
| Eyebrow chips | Small mono uppercase label with an accent dot | Yes. |
| Large editorial headings | 52 to 88 px, tight tracking, sentence case | Yes. |
| Services as rows | Big title left, description and tags centre, circular arrow button right, row nudges right on hover | Yes. |
| Staggered work grid | Large project images with tag pills and category labels | Yes, with Concept labels. |
| Three-card pricing band | Soft tinted band, three cards, middle card highlighted | Yes, with `[TODO]` prices. |
| FAQ accordion | Rounded cards with plus icon | Yes. |
| Dark rounded footer with giant wordmark | Link columns, oversized brand name | Yes. |
| Page intro with large heading and a contact form beside details | Contact and About pages | Yes. |
| Logo marquee of clients | "Trusted by" strip | **No.** Zoryx has no clients. Use a capability marquee instead (as the mockup does). |
| Statistics strip ("by the numbers") | Four big figures | **No.** No verified numbers exist. |
| Case study cards with results | Big metric per card | **No.** Use Concept cards only. |
| Journal or blog block | Article cards | **Not at launch.** Optional later. |
| Testimonials | Quote cards | **No.** None exist. |

**Limits of this review.** The four PDFs are image-only captures with no text layer. I read them as rendered images. The 90-second video was reviewed from frames sampled every 6 seconds, so hover and scroll micro-interactions come from the design-system motion spec and the intro bible, not from frame-by-frame study of the recording.

### 2.4 `intro.mov` and the style bible

- `intro.mov` is the Exioraa reference intro, silent, 10.08 s.
- `ZORYX_INTRO_STYLE_BIBLE.md` measures it across 515 frames and maps it to Zoryx: nine phases over 8.10 s, from a word-swap preloader (`brands.` `websites.` `stores.` `campaigns.` `growth.`), to a logo lockup, to a morph into the hero.
- **The bible's colors are the older gold set** (`#C9A96E`). The built intro is crimson. Use the bible for timing and choreography only.

### 2.5 `zoryx-intro/` and `zoryx-intro.mp4`: the finished intro

- A HyperFrames project. 1920 x 1080, 60 fps, 9.0 s, 540 frames, with a sound-effect track.
- `SPEC.md` is the final look: obsidian ground, crimson accent, Geist and Geist Mono, banned list (gold, serif headings, neon or purple gradients, unseeded `Math.random()`).
- Timing: word swaps 0 to 3.35 s, blur dissolve 3.35 to 3.63 s, logo lockup 3.60 to 4.62 s, logo flies into the navbar 4.63 to 5.22 s, ambient hero to 9.00 s.
- `hero.html` shows production values worth porting: 1,550 deterministic Fibonacci-sphere dots, 74% crimson and 26% white, seeded random (`mulberry32`), radial glow `rgba(214,40,47,0.16)`, 84 px hero headline with `-0.04em` tracking.
- The MP4 proves the look. For the website, rebuild the sequence live in HTML, CSS, and GSAP (see [09-motion-and-intro.md](09-motion-and-intro.md)).

### 2.6 `logo.png` and `banner.png`

- **Logo:** the four-pointed tapered star with a diagonal Z stroke inside a gapped orbit circle, stacked over the serif "ZORYX", a hairline, and "STUDIOS" in thin spaced capitals. It is rendered in gold on black.
- **Banner:** the same emblem and a wide composition with orbital arcs and the trust line, also gold on black.
- **Implication:** both files are in the old gold palette. They cannot sit unchanged on the white bands of the new design, and gold does not belong to the crimson system. See conflict C-02 below and [04-brand-guidelines.md](04-brand-guidelines.md).

## 3. Source summary: what the website needs from each

| Need | Taken from |
|---|---|
| Copy, services, promises, process, slogan | `zoryx.md` |
| Colors, type, spacing, radius, motion | `ui-ux/` design system |
| Page structure and section styling | `ui-ux/zoryx_studios_home/code.html` and `references/` |
| Intro sequence | `zoryx-intro/` (look) and style bible (timing) |
| Emblem shape | `logo.png` and the SVG emblem in `code.html` |
| Hero imagery | Canvas particle sphere (code and `hero.html`) |
| Work imagery | `ui-ux/zoryx_studios_home/images/` (label Concept) |

## 4. Conflicts and how they are resolved

| ID | Conflict | Resolution | Needs owner confirmation |
|---|---|---|---|
| C-01 | `zoryx.md` says champagne gold `#C9A96E` on charcoal `#0F0F10` with ivory text. `ui-ux/` says crimson `#D6282F` on obsidian `#0B0B0B` and white. | Use the `ui-ux/` palette, as requested. Gold is retired from the site UI. | Yes |
| C-02 | Original `logo.png` and `banner.png` were gold. The site palette is crimson. | Rebuilt the canonical 8-point compass star + integrated crimson `Z` + `Cinzel` swash-`X` lockup and banners as pure vector SVGs and 2× PNGs in `ui-ux/zoryx_studios_brand/assets/`, and applied this anthem across `ui-ux/zoryx_studios_home/code.html`, `ui-ux/zoryx_studios_brand/index.html`, and `zoryx-intro/`. | Resolved |
| C-03 | `zoryx.md`: serif headings (Cormorant Garamond or Playfair Display), Inter body. `ui-ux/`: Geist and Geist Mono only. The intro `SPEC.md` bans serif headings. | Geist and Geist Mono everywhere in the UI. The serif appears only inside the logo artwork. | Yes |
| C-04 | `zoryx.md`: dark theme by default. `ui-ux/`: alternating light and dark bands with a dark hero and dark footer. | Alternating bands. The hero, services, and footer are dark. | No |
| C-05 | `zoryx.md` avoids gradients and glow. `ui-ux/` uses a crimson radial glow behind the hero and behind the final call to action. | Allow the two soft radial glows at 16% alpha or lower, and the intro grain. No other gradients, no drop shadows, no neon. | No |
| C-06 | Sitemap in `zoryx.md` has five pages. The mockup navbar adds "Packages". | Keep five pages in the navbar. Packages is a section on Home and an anchor on Services (`/services#packages`). | No |
| C-07 | The mockup's secondary hero button is "See our services". `zoryx.md` secondary CTA is "Get a free website audit". | Hero uses "See our services" (as `zoryx.md` section 12 specifies for the hero). The free-audit button is used in the final CTA only, and only once the owner confirms the offer. | Yes |
| C-08 | The style bible's palette and the finished intro's palette differ (gold vs crimson). | Finished intro and `SPEC.md` win. | No |
| C-09 | `code.html` uses `hello@zoryx.example` and the `.example` domain. | Treat as a placeholder. Replace with the real address when supplied. | Yes |
| C-10 | The design system mentions a `components/` folder that does not exist. | Rebuilt in [06-component-library.md](06-component-library.md). | No |
| C-11 | The mockup text colour `#6A6A6A` on `#E9E9E9` gives 4.46:1 and crimson text on dark gives 3.94:1. Both are just under WCAG AA for body text. | Do not use crimson for body-size text on dark. Use `#595959` for muted text on grey surfaces. See [05-design-system.md](05-design-system.md#7-contrast-and-accessibility-results). | No |
| C-12 | The mockup's input and card borders (`#E4E4E4`, `#2C2C2C`) are far below 3:1. | Fine for decorative dividers. Form fields use a stronger border token. | No |

## 5. Gaps that block a complete build

Tracked in full in [15-open-items.md](15-open-items.md). The blockers are:

1. ~~Final logo as vector (SVG).~~ Done (`ui-ux/zoryx_studios_brand/assets/logos/`).
2. Contact email and form destination.
3. Final service list and whether the free audit is offered.
4. Founder and company details.
5. Domain and hosting.
6. Legal copy for Privacy and Terms.

None of them blocks starting the build. Each has a visible placeholder.
