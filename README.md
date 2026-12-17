# Zoryx Studios

**The Future, By Design.**

Official website for **Zoryx Studios** — a web agency that designs and builds websites and online stores for growing businesses, and drives customer acquisition through SEO and performance marketing.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript 5.8
- **Styling & Motion:** Tailwind CSS 3.4, GSAP 3.12, local Geist & Geist Mono fonts (`next/font/local`)
- **Validation & Security:** Zod, CSP & security headers in [`next.config.ts`](next.config.ts)
- **Email:** Resend API via `ResendEmailProvider` (falls back to `MockEmailProvider` when unconfigured)
- **Testing & Quality:** Vitest, Playwright + `@axe-core/playwright`, ESLint, Prettier, custom build guards

---

## Getting Started

### Prerequisites

- **Node.js** 22+
- **pnpm** 10+

### Local Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Configure these in `.env.local` (see [`.env.example`](.env.example)):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, `sitemap.xml`, and `robots.txt` |
| `CONTACT_TO_EMAIL` | Destination email for contact form enquiries |
| `CONTACT_FROM_EMAIL` | Verified sender address for Resend |
| `RESEND_API_KEY` | Resend API key (uses `MockEmailProvider` if omitted) |
| `TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile secret key |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | Optional analytics domain allowed in CSP |
| `RATE_LIMIT_KV_URL` | Optional KV store URL for rate limiting |

---

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Run `prebuild` check, `next build`, and `postbuild` placeholder scan |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint (`next lint`) |
| `pnpm typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `pnpm format` | Format `src/`, `scripts/`, and `tests/` with Prettier |
| `pnpm format:check` | Verify Prettier formatting |
| `pnpm test:unit` | Run Vitest unit tests (`tests/unit/`) |
| `pnpm test:e2e` | Run Playwright end-to-end & accessibility tests (`tests/e2e/`) |
| `pnpm optimize:assets` | Generate AVIF/WebP concept images, OG image, and icons via `sharp` |

---

## Routes & Architecture

- **Pages:** `/`, `/services`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`, `/styleguide`, plus `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest`
- **Redirects:** `/service` → `/services`, `/packages` → `/services#packages`
- **Contact API (`POST /api/contact`):** Supports JSON and HTML form submissions with Zod validation, honeypot field, 3-second minimum fill-time check, and IP rate limiting (5 requests per 10 minutes)
- **Feature Flags & Content Integrity:** Controlled in [`src/content/site.ts`](src/content/site.ts) (`features`), enforced at build time by [`scripts/prebuild-check.mjs`](scripts/prebuild-check.mjs) and [`scripts/check-placeholders.mjs`](scripts/check-placeholders.mjs) to prevent `[TODO`, `.example`, or `lorem` strings from shipping to production

---

## Project Structure

```text
├── src/
│   ├── app/          # App Router pages, metadata routes, and /api/contact
│   ├── components/   # Brand, layout, home, work, intro, motion, forms, SEO, and UI
│   ├── content/      # Typed site copy, services, packages, work concepts, FAQ, process
│   ├── lib/          # Validation, email provider, rate limiter, SEO, analytics, motion
│   └── styles/       # Global Tailwind styles and design tokens
├── public/           # Local Geist fonts, favicons, OG image, AVIF/WebP concept assets
├── scripts/          # Prebuild checks, postbuild placeholder scanner, asset optimizer
├── tests/            # Vitest unit tests and Playwright + axe-core E2E suite
├── docs/             # Architecture, PRD, design system, content, and launch docs
├── ui-ux/            # Design system specs, brand HTML, and source imagery
└── zoryx-intro/      # HyperFrames intro video project and assets
```

---

## CI & Documentation

- **CI (`.github/workflows/ci.yml`):** Runs `typecheck`, `lint`, `format:check`, `test:unit`, and `build` on pushes and PRs to `main`.
- **Full Documentation:** See [`docs/README.md`](docs/README.md) for the complete PRD, design system, component specs, content rules, and launch checklist.
