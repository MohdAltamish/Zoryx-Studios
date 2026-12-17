# 13. Implementation Plan

A phased plan. Each phase ends in something reviewable. Phases are ordered by dependency, not by calendar. No durations are given because team size and availability are not known. Add dates once the owner assigns people.

**Stack assumption:** Next.js, TypeScript, Tailwind, GSAP (see [10-technical-architecture.md](10-technical-architecture.md)).

## Phase 0. Decisions and setup

**Goal:** unblock the build.

| Task | Output | Owner |
|---|---|---|
| Confirm palette decision C-01 and logo decision C-02 | Written yes or no | Owner |
| Confirm tech stack and hosting | Updated [10](10-technical-architecture.md) | Owner, Dev |
| Verify name, domain, trademark availability | Domain bought, notes | Owner |
| Create the repository and the project scaffold | Empty site deploys to a preview URL | Dev |
| Add tokens, fonts, global CSS, reduced-motion block | `globals.css`, `tailwind.config.ts` | Dev |
| Produce logo SVGs B-01 to B-05 | SVG files | Designer |
| Set up CI (typecheck, lint, build) | Passing pipeline | Dev |

**Done when:** a blank page renders in Geist on `#0B0B0B`, deploys from CI, and the logo SVGs exist (or a documented stand-in is used).

## Phase 1. Foundations

**Goal:** the building blocks.

- `Section`, `Container`, `SectionHeader`, `Reveal`
- Typography components and token classes
- `Button`, `IconButton`, `Pill`
- `Emblem`, `Logo`, `LogoStacked`, `Wordmark`
- `SkipLink`
- A `/styleguide` page (hidden with `noindex`, not linked) showing every component in every state, on dark and light

**Done when:** the styleguide matches [05-design-system.md](05-design-system.md) and every contrast pair passes.

## Phase 2. Shell and hero

**Goal:** the first impression, without the intro.

- `Navbar` with desktop and mobile menu
- `Footer` with the giant wordmark
- Home hero with `ParticleSphere`, glow, eyebrows, H1, CTAs
- Content files: `site.ts`, `services.ts`, `packages.ts`, `work.ts`, `faq.ts`, `process.ts`
- Metadata base and `layout.tsx`

**Done when:** the Home hero matches the mockup at 1440 px and works at 390 px. Lighthouse mobile Performance is 90 or higher on this partial page.

## Phase 3. Home page sections

**Goal:** the complete Home page.

1. Who we are and `CapabilityMarquee`
2. What we do (`ServiceRow` x6)
3. Work (`WorkCard` x3 with Concept pills), with optimized images
4. Packages (`PackageCard` x3, `[TODO]` prices)
5. Why Zoryx (`PromiseCard` x4) and Process (`ProcessStep` x5)
6. About and FAQ (`Accordion`)
7. Final CTA

**Done when:** Home matches `code.html` in structure and spacing, all copy matches [08-content.md](08-content.md), and there is no horizontal scroll from 360 px up.

## Phase 4. Inner pages and the form

**Goal:** every page and a working enquiry path.

- Services page with six sections and anchors
- Work page
- About page
- Contact page, `Field`, `ContactForm`, `/api/contact`, validation, spam control, email delivery to a test inbox
- Privacy and Terms pages with placeholder structure
- 404 page

**Done when:** a test enquiry arrives in the test inbox, errors and success states work with and without JavaScript, and `?service=` pre-selects the dropdown.

## Phase 5. Intro and motion

**Goal:** the cinematic moment.

- Port the preloader, logo lockup, and morph to `Intro`
- Gate logic (session, reduced motion, slow network, deep links)
- Skip control, focus management, `inert`
- Hero entrance, scroll reveal, hover polish
- Compare against `zoryx-intro.mp4` frame by frame at the seven QA times

**Done when:** the acceptance criteria in [09-motion-and-intro.md](09-motion-and-intro.md#27-intro-acceptance-criteria) pass and the intro does not worsen LCP or CLS.

## Phase 6. SEO, analytics, accessibility, performance

- Per-page metadata, Open Graph, JSON-LD, sitemap, robots
- Favicons, OG image
- Analytics events from [11-seo-and-analytics.md](11-seo-and-analytics.md)
- Accessibility audit and fixes
- Performance tuning and the Lighthouse budget
- Security headers

**Done when:** the whole of [14-qa-and-launch-checklist.md](14-qa-and-launch-checklist.md), sections 1 to 8, passes.

## Phase 7. Content fill and launch

- Owner supplies the items in [15-open-items.md](15-open-items.md)
- Replace placeholders, flip feature flags
- Production environment variables, domain, HTTPS, redirects
- Production test enquiry
- Launch checklist section 9
- Submit sitemap to Search Console

**Done when:** no `[TODO` strings remain in production output, and the owner has approved the live site.

## Phase 8. After launch

- Watch Search Console, analytics, and form delivery for the first two weeks
- Replace Concept cards with real projects as they ship
- Add case study pages `/work/[slug]`
- Consider a journal only if the owner will maintain it
- Review performance monthly

## Dependency map

```
Phase 0 ─► Phase 1 ─► Phase 2 ─► Phase 3 ─► Phase 4 ─► Phase 5 ─► Phase 6 ─► Phase 7
   │                                                                        ▲
   └── logo SVGs, decisions ─────────────────────────────────────────────────┘
        owner content (15-open-items.md) can arrive any time before Phase 7
```

Phase 5 (intro) can run in parallel with Phase 4 once Phase 2 is done.

## Task ownership key

| Role | Responsibilities |
|---|---|
| Owner | Decisions, content, approvals, legal text |
| Designer | Logo SVGs, banner recolor, OG image, image optimization review |
| Dev | Everything in code |
| QA | Checklist run, device tests |

For a founder-led studio, one person may hold several roles. The order still applies.

## Risks to the plan

| Risk | Effect | Response |
|---|---|---|
| Owner declines crimson palette | Logo, banner, intro, and design system rework | Get sign-off in Phase 0 |
| No final logo SVG | Navbar and intro use the stand-in emblem from `code.html` | Accept the stand-in for Phases 1 to 6, replace in Phase 7 |
| Contact email not available | Cannot test delivery to the real inbox | Use a test inbox, swap at launch |
| Intro port takes longer than planned | Delays Phase 5 | It does not block launch. Ship with `features.intro = false` and add it after. |
| Concept images have unclear rights | Legal exposure | Confirm origin, or replace |

## Definition of done (every task)

1. Matches the relevant spec in this folder.
2. Works at 360, 768, and 1440 px.
3. Keyboard operable, visible focus, no axe violations.
4. Respects reduced motion.
5. Copy comes from the content files, not hard-coded.
6. No `[TODO` leaks into production output.
7. Reviewed on a preview deployment.
