# 04. Brand Guidelines

Source: `zoryx.md` (identity, voice), the UI/UX design system (color and type), and `ui-ux/zoryx_studios_brand/` (official logo, banners, brand guide). Where they differ, see [01-asset-analysis.md](01-asset-analysis.md#4-conflicts-and-how-they-are-resolved).

## 1. Brand at a glance

| | |
|---|---|
| Name | Zoryx Studios. Short form: Zoryx. Pronounced ZOR-iks. |
| Slogan | **The Future, By Design.** |
| Trust line | Crafted with care. Delivered as promised. Built for growth. |
| Positioning | A premium web design and development studio first. Marketing and branding support it. |
| Personality | Elegant, calm, confident, precise, trustworthy. A subtle space and science influence. |
| Feel | A design house, not a gaming or generic tech brand. Minimal, editorial, cinematic. |

## 2. Voice and tone

| Do | Do not |
|---|---|
| Plain language | Hype, jargon, buzzwords |
| Short sentences | Long, stacked claims |
| Say what the client gets | Vague promises |
| Confident and warm | Cold or boastful |
| "We" for the studio, "you" for the client | Third person ("Zoryx believes...") in body copy |
| Sentence case headlines of 3 to 8 words | Title Case Everywhere, all-caps headlines |

**Banned claims:** "#1 agency", "trusted by hundreds of brands", "award-winning", any number of clients, any percentage uplift, any guarantee the owner has not approved.

**Words to avoid:** synergy, cutting-edge, next-level, revolutionary, world-class, leverage, holistic, 360, rockstar, ninja, game-changing.

### Voice examples

| Instead of | Write |
|---|---|
| "We leverage cutting-edge solutions to maximise ROI" | "We build the site, set up the store, and bring in the right traffic." |
| "World-class digital experiences" | "Fast, mobile-first websites built around your goals." |
| "Results guaranteed" | "Clear scope, timeline, and pricing before work starts." |

### Microcopy

- Buttons: verb first, short. "Start a project", "See our services".
- Errors: say what happened and what to do. "Enter a valid email address."
- Success: warm and specific. "Thanks. We have your message."
- Placeholders in development: `[TODO: what is needed]`, in Geist Mono.

## 3. Logo

**Official files:** `ui-ux/zoryx_studios_brand/assets/logos/` (SVG and PNG), with a visual guide in `ui-ux/zoryx_studios_brand/index.html`. They are in the crimson palette and **replace** the gold `logo.png`, which is no longer in the project root. They also replace the logo description in `zoryx.md` section 11 where the two differ (see section 3.1).

### 3.1 Anatomy (as drawn in the official files)

1. **Emblem:** an eight-point compass star. Four long, slender cardinal points and four shorter diagonal points, drawn in white (on dark) or near-black (on light). A crimson Z-shaped core stroke crosses the centre. A segmented crimson orbit ring surrounds the star, broken into short arcs.
2. **Wordmark:** "ZORYX" in high-contrast serif capitals with wide letter spacing and an extended tail on the X. The brand guide names the typeface as Cinzel. In the SVG files the letters are outlined paths, so the site does not need the font to show the logo.
3. **Rule and descriptor:** a crimson hairline, then "STUDIOS" in small, widely spaced capitals in grey (`#CFCFCF` on dark, `#6A6A6A` on light).
4. **Layouts:** stacked and centred (primary), horizontal (navbar), and emblem alone (favicon and avatar).

> **Difference from `zoryx.md`:** that file describes a four-pointed star with a gapped circle. The official logo is an eight-point star with a segmented ring. The official files win. The four-point emblem still appears in the old inline SVG in the navbar of `code.html`, in `zoryx-intro/compositions/logo-morph.html`, and in `zoryx-intro.mp4`. Those must be updated (see [09-motion-and-intro.md](09-motion-and-intro.md#21-what-exists) and [15-open-items.md](15-open-items.md)).

### 3.2 File set

| File | Size | Ground | Use |
|---|---|---|---|
| `zoryx-logo-dark.svg` / `.png` | 1200 x 900 | `#0B0B0B` | Stacked lockup for dark placements: intro, About, OG image |
| `zoryx-logo-light.svg` / `.png` | 1200 x 900 | `#FFFFFF` | Stacked lockup for light placements and documents |
| `zoryx-logo-horizontal-dark.svg` / `.png` | 1200 x 320 | `#0B0B0B` | Navbar and footer on dark |
| `zoryx-logo-horizontal-light.svg` / `.png` | 1200 x 320 | `#FFFFFF` | Light headers, documents |
| `zoryx-emblem-dark.svg` / `.png` | 512 x 512, rounded square (radius 96) | `#0B0B0B` | Favicon, app icon, social avatar |
| `zoryx-emblem-light.svg` / `.png` | 512 x 512, rounded square, 2 px `#E4E4E4` border | `#FFFFFF` | Light avatar |

Colors used: crimson `#D6282F`, white `#FFFFFF` or ink `#0A0A0A`, secondary grey `#CFCFCF` (dark) or `#6A6A6A` (light).

**Limitation:** every SVG has an opaque background rectangle baked in. They work as favicons, avatars, and standalone images. They cannot sit on a coloured band or inside the navbar as they are. A **transparent-background** emblem and horizontal lockup are needed for the navbar, footer, and intro (task B-08 in [12-assets-manifest.md](12-assets-manifest.md)). Until then, set the navbar logo on a matching `#0B0B0B` ground or strip the first `<rect>` from a copy of the file.

### 3.3 Lockups on the website

| Lockup | File | Where |
|---|---|---|
| Primary (stacked) | `zoryx-logo-dark.svg` | Intro, About hero, OG image |
| Horizontal | `zoryx-logo-horizontal-dark.svg` (transparent copy) | Navbar, footer |
| Emblem only | `zoryx-emblem-dark.svg` | Favicon, mobile navbar below 480 px, apple-touch-icon |
| Wordmark band | "ZORYX STUDIOS" set in Geist | Footer decoration (`aria-hidden`) |

### 3.4 Clear space and size (from the brand guide)

- Clear space: at least one emblem height on every side of every lockup. In the navbar the pill's padding counts as clear space.
- Minimum emblem size: **24 px**. Do not use a smaller emblem. For a 16 px favicon use the dark emblem tile at 32 px and let the browser scale it, and check it by eye.
- Zero glow, bevel, or shadow. Dividers are 1 px.

### 3.5 Don'ts

- Do not use the old gold logo or banner.
- Do not use the four-point emblem (it is superseded).
- Do not add gradients, glow, 3D, drop shadows, or metallic shine.
- Do not stretch, rotate, outline, or recolor.
- Do not place the logo on busy imagery.
- Do not retype "ZORYX" in a live font. Use the outlined SVG paths.
- Do not close the gaps in the orbit ring.

## 4. Color

Full tokens are in [05-design-system.md](05-design-system.md). In brief:

| Role | Color |
|---|---|
| Dark ground | `#0B0B0B` obsidian |
| Light ground | `#FFFFFF` white, `#F2F2F2` panel |
| Ink | `#0A0A0A` on light, `#FFFFFF` on dark |
| Accent | `#D6282F` crimson |

**Crimson rules**

- Use it for the primary button, active states, small indicators (dots, index numbers at large sizes), the Z stroke, the particle sphere, and the two soft glows.
- Keep it to roughly 5 to 10 percent of any screen.
- Never use it for long text, and never as small text on dark (see contrast results).
- Never combine it with other hues. No gradients between colors.

## 5. Typography

| Role | Font |
|---|---|
| Display, headings, body, buttons | Geist |
| Eyebrows, tags, index numbers, metadata, placeholders | Geist Mono, uppercase, 11 to 12 px |
| Logo artwork only | High-contrast serif (Cinzel per the brand guide), outlined in the SVG files |

Headlines are sentence case, tightly tracked (negative letter spacing), 3 to 8 words. Eyebrows are Geist Mono uppercase with a leading `+` or an accent dot.

## 6. Imagery and graphic language

| Element | Guidance |
|---|---|
| Hero visual | Canvas particle sphere in crimson and white, with faint orbital arcs and sparse four-point star marks. |
| Orbital arcs | 1 px lines, 8 to 14% opacity, used as hero and CTA texture. Echo the logo's orbit. |
| Star points | Tiny four-pointed stars, 4 to 10 px, sparse, 20 to 40% opacity. |
| Dividers | 1 px hairlines. Never thick rules. |
| Project imagery | Concept images from `ui-ux/zoryx_studios_home/images/`. Clean, product-focused, 16:10. |
| Icons | Material Symbols Outlined (arrow_outward, add), or inline SVG at 1.5 px stroke to match the emblem. |
| Photography | Real photography of Zoryx work or team only. No handshake, generic office, or laptop-on-desk stock. |
| Empty space | Generous. The layout should breathe. |

## 7. Brand voice applied: section headings

Approved headings from `zoryx.md`:

- Websites that win customers.
- Clear pricing. On-time delivery. No surprises.
- Good businesses deserve great websites. We build yours.

Full copy is in [08-content.md](08-content.md).

## 8. Co-branded assets

| Asset | Rule |
|---|---|
| Banners | Use `ui-ux/zoryx_studios_brand/assets/banners/zoryx-banner-dark` and `-light` (2400 x 1028, SVG and PNG). Use the PNGs on the web. The SVGs load Geist from a relative path and show a fallback font when used as a standalone image. |
| Email signature | Use the "on light" navbar lockup, Geist, the slogan in Geist Mono. |
| Social avatar | `zoryx-emblem-dark.png`. |
| LinkedIn tagline | Websites crafted with care, delivered as promised, and built to grow your business. |
