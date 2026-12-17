# 09. Motion and Intro Specification

Sources: `ZORYX_INTRO_STYLE_BIBLE.md` (timing, measured from `intro.mov`), `zoryx-intro/SPEC.md` and `zoryx-intro/compositions/*.html` (final look and code), and the motion section of the UI/UX design system.

**Rule of thumb:** the intro is the one cinematic moment. Everything else is quiet.

## 1. Principles

1. Motion explains and rewards. It never blocks content.
2. One easing curve for UI: `cubic-bezier(0.2, 0.75, 0.2, 1)`.
3. Short travel (12 to 26 px). Long fades (up to 900 ms).
4. Everything is deterministic: seeded randomness, no `Math.random()` in visuals.
5. Every animation has a reduced-motion fallback.
6. Only animate `transform` and `opacity`. The intro blur dissolve is the one exception, limited to the intro layer.

## 2. Intro: the site preloader

### 2.1 What exists

| File | What it is |
|---|---|
| `zoryx-intro.mp4` | The finished 9.0 s, 1920 x 1080, 60 fps film with sound. The visual proof. |
| `zoryx-intro/index.html` | Root timeline: three sub-compositions plus the audio track. |
| `compositions/preloader.html` | Eyebrow, five word swaps, five line-art icons, dissolve. |
| `compositions/logo-morph.html` | Emblem draw, wordmark reveal, descriptor, flight to navbar. |
| `compositions/hero.html` | Navbar, hero copy, particle sphere, orbital arcs, stars. |
| `intro.mov` | Reference intro (Exioraa). Not used on the site. |

### 2.2 Decision: rebuild it live

Do **not** play the MP4 as the site's preloader. Reasons: 5.4 MB blocks the first impression on slow networks, a video cannot morph into the real navbar, text would not be selectable or accessible, and it cannot adapt to viewport sizes.

Instead, port the HyperFrames compositions to a live component: `Intro` (client), built with GSAP, SVG, and canvas. The MP4 stays as a social and portfolio asset.

### 2.3 Timeline (9.0 s film, first 5.22 s is the preloader)

Times are in seconds from page load. This matches `SPEC.md` and the bible.

| Phase | Time | Duration | Action |
|---|---|---|---|
| 0. Curtain | 0.00 | 0.10 | `#0B0B0B` ground, soft crimson radial glow, eyebrow "WE BUILD" present |
| 1. `brands.` | 0.10 | 0.47 | Star icon draws with `stroke-dashoffset` (0.10 to 0.40), orbit fades in (0.22). Letters rise into an `overflow: hidden` mask. |
| 2. `websites.` | 0.57 | 0.73 | Old word rises out (yPercent 0 to -120) while the new rises in (+100 to 0). Browser icon draws: frame (0.65), bar (0.72), dots (0.76), crimson accent (0.78). |
| 3. `stores.` | 1.30 | 0.67 | Swap. Bag icon draws: body, handle, heart. The heart pulses once (1.70). |
| 4. `campaigns.` | 1.97 | 0.66 | Swap. Megaphone: horn, grip, two sound waves. |
| 5. `growth.` | 2.63 | 0.72 | Swap. Axis, rising zigzag line, arrow head in crimson. Longer hold. |
| 6. Dissolve | 3.35 | 0.28 | Stack blurs out: `blur(0 to 14px)`, `opacity 1 to 0`, `scale 1 to 0.94`, `power2.in`. |
| 7. Logo lockup | 3.60 | 1.02 | Star, orbit, and crimson Z draw (3.62 to 3.88). "ZORYX" letters reveal left to right, 45 ms stagger. Hairline grows (4.04). "STUDIOS" fades in (4.06). Hold. |
| 8. Morph | 4.63 | 0.59 | Curtain fades. Logo flies up-left and scales to 0.46, landing in the navbar logo slot (`power3.inOut`, 0.58 s). Hero headline, copy, and CTAs settle in. |
| 9. Hero hold | 5.22 onward | ongoing | Sphere rotates slowly. Headline and navbar are still. |

Word swap detail: characters rise `yPercent 100 to 0` over 0.24 s, `power3.out`, stagger 0.018 s. Outgoing characters leave `0 to -120` over 0.20 s, `power3.in`, stagger 0.016 s. Words end with a square crimson period.

### 2.4 Visual spec (final, crimson)

| Layer | Spec |
|---|---|
| Ground | `#0B0B0B` plus centered radial glow `rgba(214,40,47,0.16)` |
| Eyebrow | "WE BUILD", Geist Mono, uppercase, about 0.22em tracking, `#9B9B9B` |
| Words | Geist 500 to 600, lowercase, -0.04em tracking, `#FFFFFF`, period in `#D6282F` |
| Icons | 108 px line art, 1.5 to 2 px strokes, `#FFFFFF` with `#D6282F` accent strokes |
| Logo lockup | Emblem white with crimson Z, ZORYX serif white, hairline, STUDIOS thin spaced caps |
| Navbar | `#181818` at 82 to 90% opacity, 1 px `#2C2C2C`, capsule |
| Sphere | 1,550 points, 74% crimson and 26% white, radius about 312 px at 1080p, perspective 980, rotation about 1.35 rad per hero cycle, X tilt 0.24 |
| Arcs | Two ellipses, crimson at 22% and `#2C2C2C` at 18% |
| Stars | 64 stars, every ninth a four-point star, twinkling |
| Banned | Gold, serif headings, neon or purple gradients, unseeded random, "//" separators |

### 2.5 Implementation notes

- **Component:** `components/intro/Intro.tsx`, loaded with `next/dynamic` and `ssr: false`. Split into its own chunk so it never delays the hero's HTML or LCP.
- **Layering:** a `position: fixed; inset: 0; z-index: 100` curtain over the real page. The real hero is already rendered beneath it. When the curtain fades, nothing reflows.
- **Logo flight:** measure the real navbar logo slot with `getBoundingClientRect()` at the start of phase 8 and tween to it, instead of the hard-coded `x: -692, y: -474` in the video. This works at any viewport.
- **Sizes:** the video is authored at 1920 x 1080. Scale the stage with a CSS variable `--u: clamp(0.5, 100vw / 1920, 1)` so type and icons shrink on small screens. On phones, use a simplified layout (smaller icons, single column).
- **Seeded random:** port `mulberry32(20261217)` from `hero.html` for the sphere and stars.
- **Timeline:** one GSAP master timeline. Sub-timelines are not paused children.
- **Fonts:** wait for `document.fonts.ready` for Geist 500 and Geist Mono 500 before starting the timeline, with a 1.2 s timeout.
- **Performance:** target 60 fps on a mid-range phone. If the first 10 frames average above 20 ms, cut the sphere to 500 points and continue.
- **Audio:** the film has a sound track (`assets/sfx/intro_sfx.wav`). **The website intro is silent.** Browsers block autoplay, and unexpected sound hurts trust. Offer sound only if the owner asks, behind an explicit control.

### 2.6 Rules for when it plays

| Case | Behaviour |
|---|---|
| First visit in a session, on `/` | Plays in full (about 5.2 s) |
| Any later visit in the same session | Skipped. Use `sessionStorage` key `zoryx:intro-seen`. |
| Deep link to an inner page | Skipped. The intro belongs to Home only. |
| `prefers-reduced-motion: reduce` | Skipped. Show the final state at once. |
| JavaScript disabled | Skipped. Content is ordinary HTML. |
| Save-Data header or slow connection (`effectiveType` is `2g` or `slow-2g`) | Skipped |
| Crawler or Lighthouse user agent | Skipped |
| User presses **Skip intro**, Escape, Enter, or clicks | Fast-forwards the timeline to the hero over 300 ms |

**Skip control:** a "Skip intro" capsule at bottom right, Geist Mono 12 px, appearing at 0.4 s. It is a real `<button>`, focusable, with the first focus in the document while the intro runs. While the intro runs, the page beneath is `inert` and `aria-hidden`. When it ends, focus returns to the top of the page and `inert` is removed.

**Page load budget:** the curtain must appear within the first paint. Use a server-rendered curtain `<div>` with the ground color (`#0B0B0B`) so there is no white flash, and remove it if the intro is skipped.

### 2.7 Intro acceptance criteria

1. Matches the finished MP4 visually at 1920 x 1080 at t = 0.40, 1.05, 2.35, 4.35, 4.90, 6.80, 8.75 s (the QA frames in `SPEC.md`).
2. The logo lands exactly on the real navbar logo, within 2 px, at 1280, 1440, and 1920 px widths.
3. No layout shift (CLS 0) when the curtain leaves.
4. Intro chunk is loaded after the hero's content has painted. LCP element is hero text, not the intro.
5. Skip works by mouse, touch, and keyboard.
6. Reduced motion shows no intro and no sphere rotation.
7. Never plays twice in one session.

## 3. Hero ambient motion

| Element | Behaviour |
|---|---|
| Particle sphere | Continuous rotation, 0.0022 rad per frame in the mockup (time-based: about 0.13 rad/s). Pauses off-screen and on hidden tabs. |
| Orbital arcs | Very slow drift (under 1 degree per second). Optional. |
| Stars | Slow twinkle, 6 to 10 s period, small amplitude |
| Headline, navbar | Dead still after the entrance |

Entrance after the intro (or on load when the intro is skipped):

- Headline lines: `opacity 0 to 1`, `y 24 to 0`, `blur 6px to 0`, 440 ms, stagger 80 ms, `power4.out`.
- Supporting line: 400 ms, from 340 ms.
- CTAs: 420 ms, from 360 ms.
- Skipped-intro entrance: shorten the whole set to 600 ms total, no blur.

## 4. Scroll reveal

| Property | Value |
|---|---|
| Trigger | `IntersectionObserver`, `threshold: 0.12`, fire once |
| From | `opacity: 0`, `translateY(26px)` |
| To | `opacity: 1`, `translateY(0)` |
| Duration, easing | 900 ms, `cubic-bezier(0.2, 0.75, 0.2, 1)` |
| Stagger | Cards in a row: 80 ms steps, up to 4 |
| Applies to | Section headers, card grids, process rows, CTA blocks |
| Does not apply to | Hero (has its own entrance), navbar, footer, anything above the fold on load |
| No-JS | Elements are visible by default. The hidden state is added by JS. |
| Reduced motion | No transform. Visible immediately. |

**Important:** the mockup defines `.reveal` as already visible and relies on an `.in` class. In production, the **hidden** state must be applied by JavaScript after hydration, never in the server HTML, so content is never invisible to crawlers or non-JS visitors.

## 5. Hover and focus micro-interactions

| Element | Interaction | Spec |
|---|---|---|
| Button | Lift and arrow nudge | `translateY(-2px)`, arrow `translate(2px, -2px)`, 300 ms |
| Service row | Title slide, border | Title `translateX(12px)`, 500 ms. Border to `#CFCFCF`, 300 ms. |
| Service row icon button | Lift | `translateY(-2px)` when the row is hovered |
| Work card | Image zoom | `scale(1.05)`, 1200 ms |
| Nav link | Color | `#CFCFCF` to `#FFFFFF`, 300 ms |
| Accordion | Plus rotates | 45 degrees, 300 ms, panel height eases open over 300 ms |
| Marquee | Pause | On hover and on keyboard focus within |
| Package card | Lift | `translateY(-2px)`, 300 ms |
| Focus | Ring | 2 px `#2458E6`, 2 px offset, appears instantly (no transition) |

Touch devices: no hover-only information. Hover effects are decoration.

## 6. Page transitions

None at launch. Use the default instant navigation. A short 150 ms opacity fade is allowed if the framework supports it without layout shift. The navbar persists between pages.

## 7. Marquee

- `@keyframes marq { to { transform: translateX(-50%); } }`
- `animation: marq 45s linear infinite` on a `width: max-content` track holding two copies of the content.
- Pause on `:hover` and `:focus-within`.
- Reduced motion: no animation. Render a wrapped static list.

## 8. Reduced motion (global)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
  .marq-track { animation: none !important; }
  .reveal { opacity: 1 !important; transform: none !important; }
}
```

JS-driven motion (intro, sphere) reads `matchMedia('(prefers-reduced-motion: reduce)')` and also listens for changes.

## 9. Performance rules for motion

- The sphere canvas uses `devicePixelRatio` capped at 2.
- One `requestAnimationFrame` loop for the whole page's canvas work.
- No layout-triggering properties in animations (`top`, `left`, `width`, `height`).
- `will-change: transform` only on elements that are actively animating, removed afterward.
- Total motion JS (excluding the intro chunk) under 30 KB gzipped. GSAP is only needed for the intro and hero entrance, so load it with the intro chunk. Use CSS and `IntersectionObserver` for scroll reveal and hover.

## 10. Source reference for the build

| Need | Where to copy from |
|---|---|
| Word-swap and icon timings | `zoryx-intro/compositions/preloader.html` lines 205 to 280 |
| Icon SVG paths | Same file, `#icon-brands`, `#icon-websites`, `#icon-stores`, `#icon-campaigns`, `#icon-growth` |
| Logo draw and flight | `zoryx-intro/compositions/logo-morph.html` |
| Sphere math, stars, arcs | `zoryx-intro/compositions/hero.html`, `drawSphere()` |
| Simple sphere for the live hero | `ui-ux/zoryx_studios_home/code.html`, `#hero-orbit` script |
| Fonts | `zoryx-intro/assets/fonts/*.woff2` |
