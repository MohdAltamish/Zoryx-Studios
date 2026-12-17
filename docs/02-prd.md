# 02. Product Requirements Document (PRD)

## 1. Summary

Build the marketing website for **Zoryx Studios**, a new web agency. The site must make a visitor trust the studio within seconds, explain what it does and for whom, and move the visitor to send an enquiry.

The site is a modern, clean, editorial site. It follows the Zoryx UI/UX design system (obsidian, white, crimson, Geist) and takes its quality bar from the Exioraa references.

## 2. Goals

| # | Goal | How the site delivers it |
|---|---|---|
| G1 | Visitors trust the agency within a few seconds | Cinematic intro, calm hero, precise typography, honest copy, no fake proof |
| G2 | Visitors understand what Zoryx does and for whom | Hero line, "Who we are" band, six service rows, audience in FAQ and About |
| G3 | Visitors send an enquiry | "Start a project" CTA in navbar, hero, packages, final CTA, footer; short contact form |

## 3. Non-goals (for launch)

- No blog or journal.
- No client login, dashboard, or booking calendar.
- No live chat.
- No CMS-driven portfolio (static data file is enough until real projects exist).
- No pricing numbers (owner has not set them).
- No multi-language support.

## 4. Audience

**Primary:** owners of small and growing businesses who need a credible online presence and more customers. Examples: local retailers, direct-to-consumer brands, service businesses, clinics, restaurants, early-stage startups. `[TODO: choose one or two priority niches]`

| They struggle with | They want |
|---|---|
| No website, or an outdated one that brings no enquiries | More enquiries and sales |
| No time or skill to run a site, a store, and ads | A brand that looks trustworthy |
| Past agencies with unclear pricing, delays, poor communication | One reliable team |

**Design consequence:** plain language, specific deliverables, visible scope and pricing model, and a short path to contact.

## 5. Personas

| Persona | Context | Looks for | Success |
|---|---|---|---|
| **Local business owner** (clinic, restaurant, retailer) | Has a dated or missing site, limited time, mobile-first | Clear services, simple process, a person to talk to | Fills the contact form |
| **DTC founder** | Wants a Shopify or WooCommerce store plus ads | Store setup, marketing, evidence of craft | Reads services, opens Scale package, enquires |
| **Early-stage startup founder** | Needs a credible site and brand fast | Branding plus web, speed, clear process | Reads process and about, enquires |

## 6. Scope

### 6.1 Pages

Home, Services, Work, About, Contact, Privacy Policy, Terms, 404. Detail in [03-sitemap-and-user-flows.md](03-sitemap-and-user-flows.md) and [07-page-specs.md](07-page-specs.md).

### 6.2 Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| F-01 | Live intro preloader (word swaps, logo lockup, fly into navbar) plays once per session, with a skip control | Must |
| F-02 | Intro is skipped automatically for `prefers-reduced-motion` and for repeat views in the same session | Must |
| F-03 | Floating pill navbar, sticky, with mobile menu | Must |
| F-04 | Hero with three-line headline, supporting line, two CTAs, and a canvas particle sphere | Must |
| F-05 | Capability marquee that pauses on hover and stops under reduced motion | Must |
| F-06 | Six service rows on Home; full service sections on Services | Must |
| F-07 | Work grid, with each card labelled **Concept** until real projects exist | Must |
| F-08 | Three package cards with `[TODO]` price chips and no numbers | Must |
| F-09 | "Why Zoryx" four promises and five-step process | Must |
| F-10 | About copy, founder block (placeholder until supplied), FAQ accordion | Must |
| F-11 | Contact form with Name, Email, Business name, Service needed, Budget range (optional), Message | Must |
| F-12 | Form validation, success state, error state, spam protection, delivery to owner email | Must |
| F-13 | Footer with logo, slogan, sitemap, services, contact details, socials, legal links, giant wordmark | Must |
| F-14 | Scroll-reveal motion on sections | Should |
| F-15 | Per-page metadata, Open Graph, sitemap.xml, robots.txt, JSON-LD | Must |
| F-16 | Privacy and Terms pages | Must (legal content is a `[TODO]`) |
| F-17 | Custom 404 page | Should |
| F-18 | Cookie or consent banner, only if analytics that needs consent is used | Conditional |
| F-19 | Analytics events for CTA clicks and form submissions | Should |
| F-20 | "Get a free website audit" CTA | Conditional on owner confirming the offer |

### 6.3 Non-functional requirements

| Area | Requirement |
|---|---|
| Responsive | Mobile-first. Tested at 360, 390, 768, 1024, 1280, 1440, 1920 px wide. |
| Performance | Lighthouse mobile: Performance 90 or higher, LCP 2.5 s or less, CLS 0.1 or less, INP 200 ms or less. Initial JS under 170 KB gzipped excluding the intro chunk. |
| Accessibility | WCAG 2.2 AA. Keyboard navigable, visible focus, semantic landmarks, alt text, reduced-motion support. |
| SEO | Unique title and meta description per page, clean URLs, sitemap, Open Graph, JSON-LD. |
| Browser support | Last two versions of Chrome, Safari, Firefox, Edge. iOS Safari 16 and later. Android Chrome. |
| Security | HTTPS only, security headers, form rate limiting, no secrets in client code. |
| Privacy | No tracking before consent where the law requires it. Plain Privacy page. |
| Motion | Subtle. No heavy animation. The intro is the one cinematic moment. |

## 7. Content rules

From `zoryx.md`, binding on every page:

- Plain language, short sentences, specific deliverables, confident and warm.
- "We" for the studio, "you" for the client. Headlines are 3 to 8 words.
- No hype, jargon, buzzwords, or unprovable claims.
- No invented clients, testimonials, case studies, statistics, awards, team, or partner logos.
- Unknown facts appear as visible `[TODO: ...]` placeholders.

## 8. Success measures

Targets are proposals. The owner has not set numeric goals, so they are marked `[TODO: confirm]`. Do not publish them on the site.

| Measure | How measured | Target |
|---|---|---|
| Enquiries submitted | Form success event | `[TODO]` per month |
| Visit to enquiry rate | Analytics | `[TODO]` |
| "Start a project" click-through | CTA click events | `[TODO]` |
| Core Web Vitals pass | Search Console and Lighthouse CI | 100% of pages in "Good" |
| Accessibility audit | axe and manual checks | Zero critical or serious issues |

## 9. Assumptions

| # | Assumption | Status |
|---|---|---|
| A-01 | Palette is the UI/UX crimson system, not the gold set in `zoryx.md` | Confirm |
| A-02 | Logo is recolored to white and crimson as an SVG | Confirm |
| A-03 | Tech stack is Next.js, TypeScript, Tailwind CSS, GSAP | Proposed |
| A-04 | Contact form posts to a server route that emails the owner | Proposed |
| A-05 | Work section shows three labelled Concept projects until real work exists | Proposed in `zoryx.md` |
| A-06 | Packages show names and contents with `[TODO]` price chips | Per `zoryx.md` |
| A-07 | Site language is English | Assumed |
| A-08 | Hosting and analytics are not decided | Open |

## 10. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| "Zoryx Studios" name, domain, trademark unchecked | Rebrand or legal issue after launch | Verify before launch ([15-open-items.md](15-open-items.md)) |
| Palette conflict not confirmed | Rework of logo and banner | Get sign-off on C-01 and C-02 early |
| Concept work read as real clients | Trust damage | Visible Concept pill on every card, plus a line under the grid |
| Heavy intro hurts Core Web Vitals | Poor LCP and bounce | Intro code split, skip control, once per session, hero content ready beneath |
| Crimson text fails contrast on dark | Accessibility failures | Never use crimson for body text on dark. See [05-design-system.md](05-design-system.md) |
| No real contact channel yet | Form goes nowhere | Block launch until the destination is set |
| Placeholders shipped by accident | Looks unfinished | Launch checklist searches for `[TODO` ([14-qa-and-launch-checklist.md](14-qa-and-launch-checklist.md)) |

## 11. Launch criteria

The site may launch when all of these are true:

1. All Must requirements are done and pass [14-qa-and-launch-checklist.md](14-qa-and-launch-checklist.md).
2. The contact form delivers a test enquiry to the owner.
3. No `[TODO` string is visible on any public page, or each remaining one is approved as intentional by the owner.
4. Privacy and Terms pages contain real text.
5. Domain, HTTPS, and redirects work.
6. Name, domain, and trademark checks are complete.
