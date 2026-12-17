# Zoryx Studios Website: Documentation Index

**Tagline:** The Future, By Design.
**Status:** Pre-build. All documents are drafts for owner review.
**Prepared:** 2026-12-17

This folder holds every document needed to design, build, test, and launch the Zoryx Studios website. All files are Markdown. Read them in the order below.

## Read in this order

| # | Document | Purpose | Main reader |
|---|---|---|---|
| 01 | [asset-analysis.md](01-asset-analysis.md) | What each file in the project folder contains, what we learned from it, and where the sources conflict | Everyone |
| 02 | [prd.md](02-prd.md) | Goals, audience, scope, requirements, success measures | Owner, PM |
| 03 | [sitemap-and-user-flows.md](03-sitemap-and-user-flows.md) | Pages, URLs, navigation, user journeys | Design, Dev |
| 04 | [brand-guidelines.md](04-brand-guidelines.md) | Brand voice, logo usage, imagery, do and don't | Design, Content |
| 05 | [design-system.md](05-design-system.md) | Colors, type, spacing, radius, motion tokens, contrast results | Design, Dev |
| 06 | [component-library.md](06-component-library.md) | Every UI component: anatomy, variants, states, a11y | Design, Dev |
| 07 | [page-specs.md](07-page-specs.md) | Section-by-section wireframes for every page | Design, Dev |
| 08 | [content.md](08-content.md) | All page copy, with `[TODO]` placeholders for unknowns | Content, Dev |
| 09 | [motion-and-intro.md](09-motion-and-intro.md) | Intro preloader, hero sphere, scroll and hover motion | Dev, Motion |
| 10 | [technical-architecture.md](10-technical-architecture.md) | Proposed stack, folders, forms, performance budgets, deployment | Dev |
| 11 | [seo-and-analytics.md](11-seo-and-analytics.md) | Metadata, structured data, sitemap, events | Dev, Marketing |
| 12 | [assets-manifest.md](12-assets-manifest.md) | Asset inventory, missing assets, export specs | Design, Dev |
| 13 | [implementation-plan.md](13-implementation-plan.md) | Phased build plan with acceptance criteria | PM, Dev |
| 14 | [qa-and-launch-checklist.md](14-qa-and-launch-checklist.md) | Accessibility, performance, browser, and launch checks | QA, Dev |
| 15 | [open-items.md](15-open-items.md) | Everything the owner must still decide or supply | Owner |
| 16 | [ai-build-guide.md](16-ai-build-guide.md) | Rules and prompts for an AI coding assistant building the site | Dev, AI |

## Source of truth: which input wins

The project folder contains inputs that disagree on color, type, and theme. These rules settle every conflict. Details are in [01-asset-analysis.md](01-asset-analysis.md#4-conflicts-and-how-they-are-resolved).

| Question | Source that wins | Why |
|---|---|---|
| Color palette, typography, layout, components, motion | `ui-ux/` (design system and `code.html`) | You asked for the UI/UX palette. The finished intro video already follows it. |
| Visual mood and layout patterns | `references/` (Exioraa screenshots and recording) | You asked for a modern, clean, aesthetic result like the references. |
| Copy, services, promises, sitemap, rules about inventing facts | `zoryx.md` | It is the brand source of truth. |
| Intro choreography and timing | `ZORYX_INTRO_STYLE_BIBLE.md` and `zoryx-intro/SPEC.md` | They are measured from `intro.mov` and implemented in `zoryx-intro/`. |
| Logo shape and proportions | `logo.png` and `zoryx.md` section 11 | They define the artwork. |

**Where `zoryx.md` and `ui-ux/` disagree, `ui-ux/` wins on how the site looks, and `zoryx.md` wins on what the site says.**

## Non-negotiable content rules

These come from `zoryx.md` section 1 and apply to every document and every line of site copy.

1. Never invent clients, testimonials, case studies, statistics, awards, team members, or partner logos.
2. Anything not yet decided stays as a visible `[TODO: ...]` placeholder and is listed in [15-open-items.md](15-open-items.md).
3. Do not show prices until the owner supplies them.
4. Work shown before real projects exist must carry a visible **Concept** label.
5. Do not claim "#1", "trusted by hundreds", or similar.

## Quick facts

| Item | Value |
|---|---|
| Brand | Zoryx Studios (short: Zoryx, pronounced ZOR-iks) |
| Type | Web agency: websites, online stores, SEO, performance marketing, branding, maintenance |
| Stage | New agency, no public portfolio yet |
| Primary CTA | Start a project |
| Secondary CTA | Get a free website audit `[TODO: confirm offer]` |
| Pages | Home, Services, Work, About, Contact, Privacy, Terms, 404 |
| Palette | Obsidian `#0B0B0B`, white `#FFFFFF`, crimson `#D6282F` (see [05-design-system.md](05-design-system.md)) |
| Fonts | Geist (display and body), Geist Mono (labels) |
| Proposed stack | Next.js, TypeScript, Tailwind CSS, GSAP (see [10-technical-architecture.md](10-technical-architecture.md)) |

## How to keep these docs current

- Change a decision in the document that owns it, then update [15-open-items.md](15-open-items.md).
- When the owner fills in a `[TODO]`, replace the placeholder in [08-content.md](08-content.md) first, then in code.
- Record any new conflict in section 4 of [01-asset-analysis.md](01-asset-analysis.md).
