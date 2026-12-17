# 10. Technical Architecture

`zoryx.md` leaves the tech stack and hosting undecided (`[TODO]`). Everything here is a **proposal**. It is chosen to fit what the design files already assume (Tailwind tokens, vanilla-JS interactions, canvas) and the requirements: fast, accessible, SEO-friendly, easy for a small studio to maintain. The owner may change it. If so, update [15-open-items.md](15-open-items.md).

## 1. Recommended stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router) with **TypeScript** | Static generation, metadata API, image and font optimization, route handlers for the form |
| Styling | **Tailwind CSS 4** | `code.html` is already written in Tailwind with a full token config |
| Animation | **GSAP 3** (intro and hero only), CSS and `IntersectionObserver` for everything else | Matches the HyperFrames compositions. Keeps the main bundle small. |
| Canvas | Native 2D canvas | No Three.js needed. The sphere is projected points. |
| Fonts | Self-hosted Geist and Geist Mono via `next/font/local` (WOFF2 already in `zoryx-intro/assets/fonts/`) | No third-party request, no layout shift |
| Icons | Inline SVG components plus a subset of Material Symbols (`arrow_outward`, `add`, `menu`, `close`) | Mockup uses Material Symbols |
| Forms | Route handler `POST /api/contact` with `zod` validation | Works without JS, one place for spam control |
| Email delivery | **Resend** (or any transactional email API) | Simple API, no server to run `[TODO: confirm tool]` |
| Spam control | Honeypot, minimum fill time, IP rate limit, optional Cloudflare Turnstile | Privacy-friendlier than reCAPTCHA |
| Content | Typed data files in `src/content/` | Small site, no CMS needed. Easy to swap for a CMS later. |
| Analytics | **Plausible** or **Umami** (cookieless) `[TODO: confirm tool]` | No consent banner needed in most cases |
| Hosting | **Vercel** `[TODO: confirm hosting]` | First-class Next.js support, preview deployments |
| Package manager | pnpm | Fast, disk-efficient |
| Quality | ESLint, Prettier, TypeScript strict, Playwright, axe, Lighthouse CI | See [14-qa-and-launch-checklist.md](14-qa-and-launch-checklist.md) |

**Simpler alternative:** Astro with a few client islands (intro, form, accordion). Better raw performance, less React. Choose it if the owner prefers a leaner site. The docs apply equally, except for the component file extensions.

## 2. Repository layout

```
zoryx-studios-web/
├── public/
│   ├── fonts/                     Geist-*.woff2, GeistMono-*.woff2
│   ├── images/
│   │   ├── concepts/              concept-storefront.webp, concept-brand.webp, concept-funnel.webp (+ avif, sizes)
│   │   └── founder/               (when supplied)
│   ├── og/default.png             1200 x 630
│   ├── favicon.ico, icon.svg, apple-touch-icon.png
│   ├── video/zoryx-intro.mp4      optional, for social only (not loaded by pages)
│   └── robots.txt                 (or generated)
├── src/
│   ├── app/
│   │   ├── layout.tsx             fonts, metadata base, navbar, footer, skip link
│   │   ├── page.tsx               Home
│   │   ├── services/page.tsx
│   │   ├── work/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── opengraph-image.tsx    optional generated OG
│   │   └── api/contact/route.ts
│   ├── components/
│   │   ├── layout/                Section, Container, SectionHeader, Navbar, Footer, SkipLink
│   │   ├── ui/                    Button, IconButton, Pill, Eyebrow, Heading, Body, Accordion, Field
│   │   ├── brand/                 Emblem, Logo, LogoStacked, Wordmark
│   │   ├── home/                  Hero, WhoWeAre, ServicesList, WorkGrid, Packages, WhyAndProcess, AboutFaq, FinalCta
│   │   ├── motion/                Reveal, CapabilityMarquee, ParticleSphere
│   │   ├── intro/                 Intro.tsx, icons.tsx, timeline.ts, useIntroGate.ts
│   │   └── forms/                 ContactForm.tsx
│   ├── content/
│   │   ├── site.ts                name, slogan, contact details (TODOs), nav, socials
│   │   ├── services.ts            six services (slug, title, description, tags, what, who, included)
│   │   ├── packages.ts            three packages (price: null until supplied)
│   │   ├── work.ts                concept projects (isConcept: true)
│   │   ├── faq.ts
│   │   └── process.ts
│   ├── lib/
│   │   ├── seo.ts                 metadata and JSON-LD helpers
│   │   ├── rng.ts                 mulberry32
│   │   ├── motion.ts              reduced-motion and session helpers
│   │   └── validation.ts          zod schemas shared by client and server
│   └── styles/globals.css         CSS variables, base styles, reduced-motion block
├── tests/                         Playwright and axe specs
├── docs/                          this folder
├── tailwind.config.ts
├── next.config.ts
├── .env.example
├── package.json
└── README.md
```

## 3. Rendering strategy

| Route | Strategy |
|---|---|
| `/`, `/services`, `/work`, `/about`, `/contact`, `/privacy`, `/terms` | Static (SSG). All content is built at deploy time. |
| `/api/contact` | Server route (Node runtime), no caching |
| `sitemap.xml`, `robots.txt` | Generated at build |

Client components: `Navbar` (menu state, scroll hide), `Reveal`, `CapabilityMarquee` (optional), `ParticleSphere`, `Accordion` (if not using `<details>`), `ContactForm`, `Intro`. Everything else is a server component.

## 4. Environment variables

`.env.example` (never commit real values):

```
NEXT_PUBLIC_SITE_URL=https://[TODO-domain]
CONTACT_TO_EMAIL=[TODO]
CONTACT_FROM_EMAIL=[TODO: verified sender]
RESEND_API_KEY=
TURNSTILE_SITE_KEY=         # optional
TURNSTILE_SECRET_KEY=       # optional
NEXT_PUBLIC_ANALYTICS_DOMAIN=
RATE_LIMIT_KV_URL=          # optional, for rate limiting
```

## 5. Contact form pipeline

```
Browser ──POST /api/contact──► validate (zod) ──► honeypot & timing check
                                   │                     │
                                   │ fail                │ pass
                                   ▼                     ▼
                         400 with field errors     rate-limit by IP (5 per 10 min)
                                                         │
                                                         ▼
                                              send email to CONTACT_TO_EMAIL
                                              (reply-to = visitor email)
                                                         │
                                           ┌─────────────┴─────────────┐
                                           ▼                           ▼
                                     200 { ok: true }         502 { ok: false }
```

| Topic | Spec |
|---|---|
| Schema | `name` (1 to 100), `email` (valid), `business` (0 to 120), `service` (enum of six slugs plus `unsure`), `budget` (optional, enum when supplied), `message` (10 to 3000), `website` (honeypot, must be empty), `ts` (render timestamp) |
| Timing | Reject if submitted under 3 seconds after render |
| Email | Plain-text and HTML. Subject: `New enquiry: {service} from {name}`. Reply-To is the visitor. |
| Storage | None at launch (privacy by default). Optionally log a hashed IP for rate limiting only. |
| No JS | The form works as a normal `application/x-www-form-urlencoded` POST and redirects to `/contact?sent=1`. |
| Errors | The user never sees stack traces. Log server-side. |
| Auto-reply | Optional. Off by default until the owner writes the copy. |

## 6. Performance budgets

| Metric | Budget |
|---|---|
| Lighthouse mobile (Home) | Performance 90 or higher, Accessibility 100, Best Practices 100, SEO 100 |
| LCP | 2.5 s or less on a Moto G Power over 4G throttling. LCP element is hero text. |
| CLS | 0.1 or less (target 0) |
| INP | 200 ms or less |
| Total JS on Home, first load | 170 KB gzipped or less, **excluding** the lazy intro chunk (GSAP plus intro, about 60 KB gzipped) |
| Fonts | Geist 400 and 500 preloaded. Others on demand. Total preloaded under 90 KB. |
| Images | AVIF and WebP, responsive `sizes`, `loading="lazy"` below the fold, `priority` only for the first visible image |
| Third-party scripts | Analytics only. Under 3 KB if using Plausible. |
| Intro chunk | Loaded with `requestIdleCallback` after first paint, or immediately for first-time visitors on fast connections |

## 7. Images

Source concept images: `ui-ux/zoryx_studios_home/images/image_1..3.png` (1.2 to 1.5 MB each).

| Output | Spec |
|---|---|
| Format | AVIF primary, WebP fallback |
| Sizes | 640, 960, 1280, 1920 px wide |
| Ratio | 16:10, `object-cover` |
| Alt text | See [08-content.md](08-content.md#24-work) |
| Placeholder | `#E9E9E9` solid or a blur data URL |
| OG | 1200 x 630 PNG on `#0B0B0B` with the stacked logo and the slogan |

## 8. Security

- HTTPS only, HSTS (1 year, `includeSubDomains`) after launch is stable.
- Headers: `Content-Security-Policy` (self, plus analytics domain, plus Turnstile if used), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off), `X-Frame-Options: DENY`.
- Sanitize and length-limit every form field. Escape output in emails.
- No secrets in client bundles. Only `NEXT_PUBLIC_*` variables are exposed.
- Dependencies: Dependabot or Renovate, `pnpm audit` in CI.
- Do not use the Tailwind CDN script from `code.html` in production. It is for prototyping only.

## 9. CI and deployment

| Stage | Action |
|---|---|
| Pull request | Install, typecheck, lint, unit tests, build, Playwright (smoke and axe), Lighthouse CI, preview deployment |
| Main branch | Same checks, then production deploy |
| Pre-launch gate | Script fails the build in production mode if any `[TODO` text, `.example` email, or `lorem` string is present in rendered output |
| Rollback | Redeploy the previous production deployment |

Environments: **Local**, **Preview** (per pull request, `noindex`), **Production**.

Preview and staging must send `X-Robots-Tag: noindex` and use a disallow-all `robots.txt`.

## 10. Content and feature flags

`src/content/site.ts` holds switches that implement the owner's open decisions:

```ts
export const features = {
  work: true,            // hide Work page, nav link, and Home section if false
  freeAudit: false,      // show "Get a free website audit" CTAs and FAQ item
  budgetField: false,    // show Budget range in the form
  prices: false,         // show package prices (needs numbers in packages.ts)
  intro: true,           // play the intro
  socials: false,        // show social links (needs URLs)
} as const;
```

Each flag corresponds to a `[TODO]` the owner must decide. Switching a flag on without the supporting data fails the build.

## 11. Browser and device support

Chrome, Edge, Firefox, Safari: last two major versions. iOS Safari 16+. Android Chrome current. No Internet Explorer.

Use `@supports` fallbacks for `backdrop-filter`. The navbar stays legible with a solid `rgba(11,11,11,0.95)` fill if blur is unavailable.

## 12. Migration from `code.html`

`code.html` is a prototype. Port, do not copy-paste:

| In `code.html` | Production |
|---|---|
| Tailwind CDN `<script>` and inline config | Build-time Tailwind with `tailwind.config.ts` |
| Google Fonts links (Geist, Geist Mono, Material Symbols) | Self-hosted fonts, SVG icon components |
| `data-design-text-token` and `data-component-*` attributes | Remove. Replace with typed components. |
| Inline `style` radial gradients | CSS variables and utility classes |
| `.reveal` visible by default | JS-applied hidden state (see [09-motion-and-intro.md](09-motion-and-intro.md#4-scroll-reveal)) |
| `hello@zoryx.example` | Value from `site.ts` |
| `min-h-[1024px]` on `main` | Remove |
| Duplicated service row markup | `ServicesList` mapping `services.ts` |
| Inline canvas script | `ParticleSphere` client component |
