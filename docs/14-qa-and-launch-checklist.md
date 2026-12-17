# 14. QA and Launch Checklist

Run this on a preview deployment before every release, and in full before launch. Tick each item only after you have run the check and seen it pass.

## 1. Content integrity

- [ ] No invented clients, testimonials, case studies, statistics, awards, team members, or partner logos anywhere.
- [ ] Every Work card shows a visible **Concept** pill.
- [ ] No package prices are shown unless the owner supplied them.
- [ ] No banned claims ("#1", "trusted by hundreds", "award-winning", guarantees not approved).
- [ ] The four public promises are confirmed by the owner, or removed.
- [ ] "Free website audit" appears only if confirmed (`features.freeAudit`).
- [ ] Search the built HTML for `[TODO`, `TODO`, `.example`, `lorem`, `hello@zoryx.example`. Result: zero matches.
- [ ] All headings are 3 to 8 words where specified, in sentence case.
- [ ] Copy matches [08-content.md](08-content.md).
- [ ] Spelling and grammar checked. One spelling variant (US or UK) throughout.

## 2. Visual and design fidelity

- [ ] Colors match [05-design-system.md](05-design-system.md). No gold, ivory, or charcoal from `zoryx.md` section 11.
- [ ] Geist and Geist Mono only. Serif only inside the logo artwork.
- [ ] Bands alternate as in the band map. Hairlines are 1 px.
- [ ] No drop shadows, no stray gradients. Only the two allowed glows.
- [ ] Crimson covers roughly 5 to 10 percent of any screen.
- [ ] Buttons, pills, navbar are capsules. Cards use 12 to 20 px radii.
- [ ] Logo is the recolored SVG and sits correctly on dark and light.
- [ ] Hero matches `ui-ux/zoryx_studios_home/code.html` and the references in mood.
- [ ] Spacing follows the scale (96 px sections on desktop, 72 px on mobile).
- [ ] Side-by-side comparison with the mockup at 1440 px signed off by the owner.

## 3. Responsive

Test at 360, 390, 768, 1024, 1280, 1440, 1920 px, portrait and landscape on phones.

- [ ] No horizontal scrolling at any width.
- [ ] Navbar collapses to the menu below 768 px. The CTA stays visible.
- [ ] Hero headline is legible, sphere does not cover text.
- [ ] Grids reflow: 3 to 2 to 1 columns.
- [ ] Touch targets are at least 44 x 44 px.
- [ ] Text zoom to 200% and browser zoom to 400% keep the layout usable.
- [ ] Safe areas respected on notched iPhones.
- [ ] Forms are usable with the on-screen keyboard (no field hidden behind it).

## 4. Accessibility (WCAG 2.2 AA)

Automated: run `axe` on every page. Zero critical or serious issues. Then check manually.

- [ ] Skip link is first in tab order and works.
- [ ] Every interactive element is reachable and operable by keyboard. Tab order follows reading order.
- [ ] Focus ring (2 px `#2458E6`, 2 px offset) is visible on every element, on dark and light.
- [ ] Landmarks: header, nav, main, footer. One `h1` per page. Headings in order.
- [ ] Mobile menu traps focus, closes with Escape, returns focus to the button.
- [ ] Accordion buttons expose `aria-expanded`. Panels are labelled.
- [ ] Form: every field has a visible label. Errors are linked with `aria-describedby`. Errors are announced. Focus moves to the first error on submit, and to the success heading on success.
- [ ] Color contrast verified against the table in [05-design-system.md](05-design-system.md#7-contrast-and-accessibility-results). Crimson text is never used small on dark.
- [ ] Information is never conveyed by color alone.
- [ ] All meaningful images have alt text. Decorative images and the sphere canvas are hidden from assistive tech.
- [ ] Icon-only buttons have accessible names (arrow buttons, menu button).
- [ ] Marquee pauses on hover and focus, and stops with reduced motion.
- [ ] The intro can be skipped by keyboard. Content under it is `inert` while it runs.
- [ ] No content flashes more than three times per second.
- [ ] `prefers-reduced-motion` verified: no intro, no marquee, no rotation, no reveal transforms.
- [ ] Tested with VoiceOver (Safari, iOS) and one of NVDA or JAWS (Windows).
- [ ] Page language is set. Link text makes sense out of context.

## 5. Performance

Test on a throttled mobile profile and one real mid-range Android phone.

- [ ] Lighthouse mobile on every page: Performance 90 or higher, Accessibility 100, Best Practices 100, SEO 100.
- [ ] LCP 2.5 s or less. LCP element on Home is the H1, not the intro.
- [ ] CLS 0.1 or less (target 0), including when the intro curtain leaves.
- [ ] INP 200 ms or less.
- [ ] Home first-load JS 170 KB gzipped or less, excluding the intro chunk.
- [ ] Images are AVIF or WebP, responsive, lazy-loaded below the fold. No original PNGs shipped.
- [ ] Fonts preloaded, `font-display: swap`, no layout shift on swap.
- [ ] Sphere holds 60 fps on a recent phone, pauses off-screen, pauses on hidden tabs.
- [ ] No console errors or warnings in production.
- [ ] Caching headers set for static assets (immutable, one year for hashed files).

## 6. Intro

- [ ] Visual match to `zoryx-intro.mp4` at 0.40, 1.05, 2.35, 4.35, 4.90, 6.80, 8.75 s.
- [ ] Plays once per session on Home, first visit only.
- [ ] Skipped for reduced motion, no JS, slow connection, deep links, and crawlers.
- [ ] Skip works by click, touch, Enter, and Escape.
- [ ] Logo lands on the real navbar logo within 2 px at 1280, 1440, and 1920 px.
- [ ] No white flash before the curtain. No flash of unstyled content.
- [ ] Silent by default.
- [ ] Hero content is already in the DOM and readable when the intro is skipped.

## 7. Functional

- [ ] Every internal link resolves. No dead anchors. `/services#<slug>` anchors scroll correctly beneath the fixed navbar (use `scroll-margin-top`).
- [ ] `/contact?service=<slug>` pre-selects the dropdown.
- [ ] Form: valid submission sends one email to the owner inbox with the reply-to set.
- [ ] Form: invalid input shows the right messages. Honeypot submissions are dropped silently. Rapid resubmission is rate-limited.
- [ ] Form works with JavaScript disabled.
- [ ] Success and error states appear as specified.
- [ ] 404 page shows for unknown URLs with status 404.
- [ ] Redirects (`www`, trailing slash, `/service`, `/packages`) behave as specified.
- [ ] Email, phone, and social links open correctly (`mailto:`, `tel:` or WhatsApp, external with `rel="noopener noreferrer"`).
- [ ] Copyright year is correct.
- [ ] Print stylesheet is acceptable for Privacy and Terms.

## 8. SEO and analytics

- [ ] Each page has a unique title and meta description as in [11-seo-and-analytics.md](11-seo-and-analytics.md).
- [ ] Canonical, Open Graph, and Twitter tags present. OG image loads at 1200 x 630.
- [ ] `sitemap.xml` and `robots.txt` correct for production. Preview environments are `noindex`.
- [ ] JSON-LD validates in the Rich Results Test, and contains no placeholder values.
- [ ] Favicon, Apple touch icon, and manifest icons display.
- [ ] Analytics receives pageviews and every event in the event plan. No personal data is sent.
- [ ] Consent banner works if a consent-based tool is used.
- [ ] Social share preview checked on LinkedIn and at least one other platform.

## 9. Launch day

- [ ] Name, domain, and trademark checks completed ([15-open-items.md](15-open-items.md)).
- [ ] Domain points to the host. HTTPS valid, HSTS set after verification.
- [ ] Production environment variables set (`CONTACT_TO_EMAIL`, sender, keys, site URL).
- [ ] A real production test enquiry reaches the owner inbox.
- [ ] Privacy and Terms contain approved legal text.
- [ ] Security headers verified with an online scanner.
- [ ] Search Console and Bing Webmaster Tools verified. Sitemap submitted.
- [ ] Uptime monitoring active.
- [ ] Backups or a rollback path confirmed.
- [ ] Owner has approved the live site in writing.
- [ ] Social profiles link to the site, and the site's social links point to real profiles.

## 10. Cross-browser matrix

| Browser | Versions | Pass |
|---|---|---|
| Chrome (desktop, Android) | Current and previous | [ ] |
| Safari (macOS, iOS) | Current and previous, iOS 16+ | [ ] |
| Firefox | Current and previous | [ ] |
| Edge | Current | [ ] |
| Samsung Internet | Current | [ ] |

Check particularly: canvas sphere, `backdrop-filter` on the navbar, `<details>` styling, `text-wrap: balance` fallback, 100vh on mobile Safari (use `svh` or `dvh`).

## 11. Automated tests (CI)

| Test | Tool |
|---|---|
| Type check, lint | `tsc`, ESLint |
| Unit tests: validation schemas, content integrity (no missing keys, every project has `isConcept`, no price without `features.prices`) | Vitest |
| Smoke: every route returns 200 (404 returns 404) | Playwright |
| Accessibility on every route | Playwright with axe |
| Form happy path and error path | Playwright, with the mail provider mocked |
| Reduced-motion run: no intro element, no running animations | Playwright with `reducedMotion: 'reduce'` |
| Visual regression for key sections at 390 and 1440 px | Playwright screenshots |
| Lighthouse budgets | Lighthouse CI |
| Placeholder scan: fail if `[TODO` or `.example` appears in production output | Custom script |

## 12. Bug severity

| Level | Meaning | Rule |
|---|---|---|
| Blocker | Form broken, page not loading, fake claim visible, inaccessible core flow | Do not launch |
| High | Layout break at a main breakpoint, contrast failure, intro stuck | Fix before launch |
| Medium | Visual deviation from spec, minor motion issue | Fix before launch if possible |
| Low | Polish | Backlog |
