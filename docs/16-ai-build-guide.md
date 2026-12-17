# 16. AI Build Guide

Instructions for an AI coding assistant (or a new developer) that builds the Zoryx Studios website from these documents. Paste the system prompt in section 2 at the start of a session, then work through the task prompts in section 4.

## 1. Read first

1. [README.md](README.md): source-of-truth order and content rules.
2. [05-design-system.md](05-design-system.md): tokens.
3. [07-page-specs.md](07-page-specs.md) and [08-content.md](08-content.md): what to build and say.
4. The prototype: `../ui-ux/zoryx_studios_home/code.html`.

## 2. System prompt (paste at the start)

```text
You are building the website for Zoryx Studios, a new web agency. All specs are in the docs/ folder.

PRIORITY OF SOURCES
- Look, palette, type, layout, components, motion: docs/05, 06, 07, 09 (these follow the ui-ux design system).
- Words, services, promises, sitemap: docs/08 (this follows zoryx.md).
- If a spec is silent, choose the simplest option that fits the brand and say what you assumed.

HARD RULES
1. Never invent clients, testimonials, case studies, statistics, awards, team members, partner logos, prices, or contact details.
2. Unknown facts stay as [TODO: ...] placeholders from docs/08 and docs/15. They render only in development builds.
3. Every Work card carries a visible "Concept" pill.
4. Palette: #0B0B0B, #FFFFFF, #D6282F plus the grey and added tokens in docs/05. No gold, no ivory, no charcoal #0F0F10.
5. Fonts: Geist and Geist Mono only in the UI. A serif appears only inside the logo artwork.
6. No drop shadows. Only two soft crimson glows are allowed (docs/05 section 2.5).
7. Crimson text is never smaller than 24 px on dark backgrounds. Use the added accent tokens for small crimson text.
8. Accessibility: WCAG 2.2 AA, keyboard operable, visible focus ring (2 px #2458E6, 2 px offset), semantic HTML, reduced-motion support.
9. Motion: transform and opacity only, one easing cubic-bezier(0.2, 0.75, 0.2, 1), no Math.random() in visuals (seeded RNG only).
10. Voice: plain language, short sentences, "we" and "you", no hype or buzzwords, headlines 3 to 8 words.

STACK (proposed in docs/10): Next.js App Router, TypeScript strict, Tailwind CSS, GSAP for the intro and hero entrance only, native canvas for the sphere, self-hosted fonts.

WORKING STYLE
- Build in the phases of docs/13. Do not skip ahead.
- Read the relevant doc before each task. Quote the section you are implementing.
- Put copy in src/content/*.ts, never hard-code it in components.
- After each task, run typecheck, lint, build, and the tests that apply. Report what you ran and what you saw. If you did not run a check, say so.
- Do not use the Tailwind CDN, Google Fonts links, or Material Symbols web font from code.html in production code.
- Ask before changing any decision recorded in docs/01 section 4 or docs/15 section A.
```

## 3. Guard rails by area

| Area | Do | Do not |
|---|---|---|
| Copy | Take text from [08-content.md](08-content.md) | Write new claims, numbers, names |
| Placeholders | Use the `Placeholder` component and `features` flags | Hide a TODO by writing a fake value |
| Colors | Use tokens | Hard-code hex outside the tokens file |
| Components | Reuse from [06-component-library.md](06-component-library.md) | Create near-duplicates |
| Images | Use the optimized concept images with the alt text in 08 | Use stock photos of handshakes, offices, laptops |
| Intro | Gate as in [09-motion-and-intro.md](09-motion-and-intro.md#26-rules-for-when-it-plays) | Autoplay sound, block first paint, play the MP4 |
| Form | Validate on client and server, include a no-JS path | Store messages, expose keys, skip rate limiting |
| Reveal | Add hidden state with JS after hydration | Ship invisible content in server HTML |
| Dependencies | Add only what the stack table lists | Add UI kits, animation libraries, or CMSs without approval |

## 4. Task prompts (in order)

Each prompt is self-contained. Replace nothing; paste as written.

### Task 1. Scaffold and tokens

```text
Follow docs/10 and docs/05. Create the Next.js (App Router, TypeScript strict) project with Tailwind. Self-host Geist and Geist Mono from zoryx-intro/assets/fonts using next/font/local. Implement all colour, type, spacing, radius, and motion tokens from docs/05, including the "added" accessibility tokens, as CSS variables and in tailwind.config.ts. Add the global reduced-motion block from docs/09 section 8. Add ESLint, Prettier, and a CI workflow for typecheck, lint, and build. Report the commands you ran and their results.
```

### Task 2. Foundations

```text
Implement the layout primitives, typography components, Button, IconButton, Pill, SkipLink, and the Emblem, Logo, LogoStacked, and Wordmark components from docs/06. Use the emblem SVG paths in docs/06 section 10 as a stand-in until the final SVG exists. Build a hidden /styleguide page (noindex) that shows each component in every state on dark and light backgrounds. Run axe on it and report the results.
```

### Task 3. Shell and hero

```text
Implement Navbar (desktop and mobile menu with focus trap), Footer, and the Home hero with ParticleSphere, per docs/06 and docs/07 sections 1.1 and 9. Content comes from src/content/*.ts populated from docs/08. The sphere must be seeded, pause off-screen and on hidden tabs, and draw one static frame under reduced motion. Verify at 390, 768, and 1440 px.
```

### Task 4. Home sections

```text
Implement Home sections 1.2 to 1.8 from docs/07 using the components in docs/06. Prices stay as [TODO] chips via the Placeholder component. Work cards use the three concept images (optimize them as in docs/12 section 4) and carry the Concept pill. Match structure and spacing to ui-ux/zoryx_studios_home/code.html. Verify no horizontal scroll from 360 px up.
```

### Task 5. Inner pages and form

```text
Implement /services, /work, /about, /contact, /privacy, /terms, and the 404 page per docs/07 sections 2 to 7. Build ContactForm and POST /api/contact per docs/10 section 5 (zod validation, honeypot, timing check, rate limit, email send). The form must work without JavaScript. Support /contact?service=<slug>. Test success and error paths with the mail provider mocked.
```

### Task 6. Intro and motion

```text
Port the intro from zoryx-intro/compositions (preloader.html, logo-morph.html, hero.html) to a live Intro component per docs/09 sections 2.3 to 2.7. Use a server-rendered #0B0B0B curtain, a lazy-loaded client chunk, session gating, a Skip intro button, inert page content while it runs, and a measured landing on the real navbar logo slot. Intro is silent. Then implement the hero entrance, the scroll reveal (hidden state applied by JS), and the hover interactions from docs/09 sections 3 to 5. Compare against zoryx-intro/zoryx-intro.mp4 at 0.40, 1.05, 2.35, 4.35, 4.90, 6.80, and 8.75 s and report differences.
```

### Task 7. SEO, analytics, hardening

```text
Implement metadata, Open Graph, JSON-LD (omitting any property that is still a TODO), sitemap, and robots per docs/11. Add the analytics event plan using a cookieless tool behind a thin wrapper. Add the security headers from docs/10 section 8. Add the placeholder-scan script that fails a production build when "[TODO", ".example", or "lorem" appears in rendered output.
```

### Task 8. QA

```text
Run through docs/14 sections 1 to 8 on a preview build. For each unchecked item, either fix it or list it with a reason. Report Lighthouse mobile scores for every page, the axe result for every page, and the first-load JS size for Home. Do not tick an item you did not verify.
```

## 5. Review prompt (for pull requests)

```text
Review this change against the docs/ folder. Check, in order: (1) no invented facts, (2) palette and font rules, (3) accessibility and contrast, (4) reduced motion, (5) performance budgets, (6) content matches docs/08, (7) no placeholder leaks to production. List violations with file and line. Do not approve if any hard rule from docs/16 section 2 is broken.
```

## 6. When the spec is silent or contradictory

1. Check [01-asset-analysis.md](01-asset-analysis.md#4-conflicts-and-how-they-are-resolved).
2. Apply the source-of-truth order in the [README](README.md).
3. Choose the simplest option that fits the brand.
4. Write the assumption in the pull request and add a row to [15-open-items.md](15-open-items.md) section A.

## 7. Reference snippets

**Placeholder component behaviour**

```tsx
export function Placeholder({ children }: { children: string }) {
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS !== '1') {
    return null;
  }
  return <span className="font-label text-label-md uppercase text-dark-muted">[TODO: {children}]</span>;
}
```

**Session gate for the intro**

```ts
export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const conn = (navigator as any).connection;
  if (conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType)) return false;
  if (sessionStorage.getItem('zoryx:intro-seen')) return false;
  return true;
}
```

**Seeded random (from `zoryx-intro/compositions/hero.html`)**

```ts
export function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

**Fibonacci sphere point set**

```ts
const N = 900;
const golden = Math.PI * (3 - Math.sqrt(5));
const rand = mulberry32(20261217);
const pts = Array.from({ length: N }, (_, i) => {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = golden * i + (rand() - 0.5) * 0.16;
  const j = 0.94 + rand() * 0.12;
  return { x: Math.cos(theta) * r * j, y: y * j, z: Math.sin(theta) * r * j,
           size: 1 + rand() * 1.9, accent: rand() < 0.7 };
});
```
