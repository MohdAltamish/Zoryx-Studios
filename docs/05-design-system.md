# 05. Design System

Base: `ui-ux/zoryx_studios_exioraa_system_design_system.md` and `ui-ux/zoryx_studios_home/code.html`. Additions made for accessibility and for the gaps found in analysis are marked **(added)**.

## 1. Principles

1. **Editorial and calm.** Big type, generous space, few elements.
2. **High contrast bands.** Alternate light and dark full-bleed sections.
3. **One accent.** Crimson `#D6282F`, used sparingly.
4. **Depth through polarity and hairlines.** No drop shadows.
5. **Motion that settles.** One decelerating curve, short travel, reduced-motion safe.
6. **Honest content.** Placeholders and Concept labels are part of the system.

## 2. Color tokens

### 2.1 Core

| Token | Hex | Use |
|---|---|---|
| `accent` | `#D6282F` | Primary buttons, active states, indicators, particle sphere |
| `on-accent` | `#FFFFFF` | Text on accent |
| `focus` | `#2458E6` | Focus ring on all surfaces |

### 2.2 Light surfaces

| Token | Hex | Use |
|---|---|---|
| `light-primary` | `#0A0A0A` | Ink, dark buttons on light |
| `light-on-primary` | `#FFFFFF` | Text on dark buttons |
| `light-secondary` | `#2B2B2B` | Secondary text |
| `light-surface` | `#FFFFFF` | Page ground |
| `light-surface-variant` | `#F2F2F2` | Panels, packages band, cards |
| `light-surface-container` | `#E9E9E9` | Tags, image placeholders |
| `light-muted` | `#6A6A6A` | Tertiary text on white only |
| `light-outline` | `#E4E4E4` | Decorative hairlines |

### 2.3 Dark surfaces

| Token | Hex | Use |
|---|---|---|
| `dark-primary` | `#FFFFFF` | Ink on dark |
| `dark-surface` | `#0B0B0B` | Dark band ground |
| `dark-surface-variant` | `#181818` | Navbar, circular buttons |
| `dark-surface-container` | `#222222` | Tags, secondary buttons |
| `dark-secondary` | `#CFCFCF` | Secondary text |
| `dark-muted` | `#9B9B9B` | Tertiary text |
| `dark-outline` | `#2C2C2C` | Decorative hairlines |

### 2.4 Added tokens (accessibility)

| Token | Hex | Reason |
|---|---|---|
| `light-muted-strong` **(added)** | `#595959` | Muted text on `#F2F2F2` and `#E9E9E9` (5.77:1 on `#E9E9E9`) |
| `accent-on-light` **(added)** | `#B81F26` | Small crimson text on light grounds (6.44:1 on white, 5.75:1 on `#F2F2F2`) |
| `accent-on-dark` **(added)** | `#E8484E` | Small crimson text on dark grounds, only when unavoidable (5.13:1 on `#0B0B0B`) |
| `field-border-light` **(added)** | `#8A8A8A` | Input borders on white (3.45:1) |
| `field-border-dark` **(added)** | `#6E6E6E` | Input borders on dark (3.86:1 on `#0B0B0B`) |

### 2.5 Allowed effects

| Effect | Spec |
|---|---|
| Hero glow | `radial-gradient(55% 60% at 74% 42%, rgba(214,40,47,0.16) 0%, rgba(11,11,11,0) 72%)` |
| Final CTA glow | One 520 x 320 px ellipse, `bg-accent`, `opacity 0.20`, `blur-3xl`. Optionally replace by a radial gradient at 16% alpha for easier performance. |
| Intro grain | 1.5% noise, only inside the intro, to avoid banding in video. |
| Packages band tint | `#F2F2F2` flat. (The Exioraa pricing band uses a pink tint. Zoryx stays neutral.) |

Everything else is forbidden: other gradients, drop shadows, glassmorphism blur beyond the navbar, neon, glow on text.

### 2.6 Band map

| Band | Ground | Used by |
|---|---|---|
| Dark | `#0B0B0B` | Hero, Services, Footer, Intro, hero of inner pages |
| Light | `#FFFFFF` | Who we are, Work, Why Zoryx, About, Final CTA |
| Light grey | `#F2F2F2` | Packages, FAQ cards, form card |

Never place two bands of the same color directly after each other unless they are separated by a hairline.

## 3. Typography

Fonts: **Geist** (400, 500, 600) and **Geist Mono** (400, 500). Self-host both as WOFF2. `font-display: swap`. Preload Geist 500 and Geist 400. The project already contains `zoryx-intro/assets/fonts/` with Geist Regular, Medium, SemiBold and Geist Mono Regular, Medium.

| Token | Font | Size / line | Weight | Tracking | Mobile |
|---|---|---|---|---|---|
| `display-lg` | Geist | 88 / 94 | 500 | -3.5 px | 32 / 36, -1.2 px |
| `display-md` | Geist | 68 / 72 | 500 | -2.8 px | 32 / 36, -1 px |
| `headline-lg` | Geist | 52 / 56 | 500 | -2.08 px | 28 / 34, -0.8 px |
| `headline-md` | Geist | 32 / 38 | 500 | -0.96 px | same |
| `title-lg` | Geist | 22 / 28 | 500 | -0.4 px | same |
| `title-md` | Geist | 18 / 24 | 500 | -0.2 px | same |
| `body-lg` | Geist | 17 / 26 | 400 | -0.1 px | same |
| `body-md` | Geist | 15 / 23 | 400 | 0 | same |
| `label-lg` | Geist | 14 / 20 | 500 | 0 | same |
| `label-md` | Geist Mono | 12 / 16 | 500 | 0.6 px | same |
| `label-sm` | Geist Mono | 11 / 14 | 400 | 0.8 px | same |

Rules:

- Headlines use `text-balance`. Paragraphs use `text-pretty` and `max-w-prose` (about 65 characters).
- Mono labels are uppercase.
- **Mobile display size.** The mockup drops `display-lg` from 88 to 32 px with nothing between. Add a fluid step **(added)**: `clamp(40px, 8vw, 88px)` for the hero headline at 640 to 1280 px, so tablets do not jump. Keep 32 px minimum only for headings longer than 40 characters.
- Minimum body text is 15 px. Minimum label is 11 px.

## 4. Spacing and layout

| Token | Value |
|---|---|
| `gutter-xs` | 4 px |
| `gutter-sm` | 8 px |
| `gutter-md` | 16 px |
| `gutter-lg` | 24 px |
| `gutter-xl` | 32 px |
| `section-sm` | 48 px |
| `section-md` | 72 px |
| `section-lg` | 96 px |

- Container: `max-width: 1360px`, side padding `clamp(16px, 2.2vw, 32px)` (the mockup uses a flat 32 px, so the clamp is **(added)** to keep phones at 16 px).
- Grid: 12 columns, 32 px gap on desktop, 16 px on mobile.
- Section pattern: a 12-column header row. Eyebrow in columns 1 to 3, heading in columns 4 to 9 or 4 to 12, optional note in columns 10 to 12.
- Vertical rhythm: 96 px between major sections (72 px on mobile **(added)**). 48 px between header and content.
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

## 5. Shape and depth

| Token | Value | Use |
|---|---|---|
| `rounded-sm` | 6 px | Small tags in forms |
| `rounded` | 12 px | Inputs, small cards |
| `rounded-md` | 16 px | Promise cards |
| `rounded-lg` | 20 px | Work cards, package cards |
| `rounded-full` | 9999 px | Buttons, pills, navbar, tags, arrow buttons |

- Borders: 1 px hairline. Featured package uses 2 px `#0A0A0A`.
- Shadows: none.
- The services band and footer may sit inside inset rounded containers (20 px radius, 16 px inset) as on the Exioraa references. Optional **(added)**, decide in design review.

## 6. Motion tokens

One easing for everything: `cubic-bezier(0.2, 0.75, 0.2, 1)`.

| Token | Duration | Use |
|---|---|---|
| `hover-lift` | 300 ms | Buttons lift -2 px, arrows nudge +2 px right and -2 px up, link color |
| `row-slide` | 500 ms | Service title slides 12 px right on row hover |
| `scroll-reveal` | 900 ms | Section rises 26 px to 0 and fades in |
| `image-zoom` | 1200 ms | Card image scales to 1.05 on hover |
| `marquee` | 45 s linear, infinite | Capability marquee, pauses on hover |

Reduced motion: no transforms, no marquee, no sphere rotation, no intro. Opacity-only transitions up to 150 ms are allowed. Full motion detail is in [09-motion-and-intro.md](09-motion-and-intro.md).

## 7. Contrast and accessibility results

Computed with the WCAG 2.x relative luminance formula. AA needs 4.5:1 for normal text, 3:1 for large text (24 px, or 18.66 px bold) and UI components.

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `#FFFFFF` | `#D6282F` | 5.00 | Pass. Button text is safe. |
| `#D6282F` | `#FFFFFF` | 5.00 | Pass. |
| `#D6282F` | `#F2F2F2` | 4.46 | **Fails** for small text. Use `accent-on-light`. |
| `#D6282F` | `#0B0B0B` | 3.94 | **Fails** for body text. Large text and UI only. |
| `#D6282F` | `#181818` | 3.55 | **Fails** for body text. Large text and UI only. |
| `#0A0A0A` | `#FFFFFF` | 19.80 | Pass |
| `#2B2B2B` | `#FFFFFF` | 14.16 | Pass |
| `#6A6A6A` | `#FFFFFF` | 5.41 | Pass |
| `#6A6A6A` | `#F2F2F2` | 4.83 | Pass |
| `#6A6A6A` | `#E9E9E9` | 4.46 | **Fails** narrowly. Use `light-muted-strong`. |
| `#595959` | `#E9E9E9` | 5.77 | Pass |
| `#FFFFFF` | `#0B0B0B` | 19.68 | Pass |
| `#CFCFCF` | `#0B0B0B` | 12.63 | Pass |
| `#9B9B9B` | `#0B0B0B` | 7.08 | Pass |
| `#9B9B9B` | `#181818` | 6.39 | Pass |
| `#9B9B9B` | `#222222` | 5.72 | Pass |
| `#CFCFCF` | `#222222` | 10.21 | Pass |
| `#2458E6` (focus) | `#FFFFFF` | 5.81 | Pass (3:1 needed) |
| `#2458E6` (focus) | `#0B0B0B` | 3.39 | Pass (3:1 needed). Add a 2 px offset so it reads against both sides. |
| `#B81F26` | `#FFFFFF` | 6.44 | Pass |
| `#E8484E` | `#0B0B0B` | 5.13 | Pass |
| `#E4E4E4` | `#FFFFFF` | 1.27 | Decorative only |
| `#2C2C2C` | `#0B0B0B` | 1.41 | Decorative only |
| `#8A8A8A` | `#FFFFFF` | 3.45 | Pass for input borders (3:1) |
| `#6E6E6E` | `#0B0B0B` | 3.86 | Pass for input borders |

Rules that follow from the table:

1. Never set crimson text smaller than 24 px on dark.
2. Index numbers such as "01" in crimson on light need `accent-on-light` when on `#F2F2F2`.
3. Hairlines are decoration. Interactive fields use `field-border-*`.
4. Every focusable element shows a 2 px `#2458E6` outline with a 2 px offset.
5. Never rely on color alone for state. Errors get an icon and text.
6. Touch targets are 44 x 44 px at minimum. The navbar pill buttons and the circular arrow buttons are already 44 px.

## 8. Iconography

- Arrow: `arrow_outward` (↗), used on every CTA and service row.
- Plus: `add` rotates 45 degrees when an accordion opens.
- Emblem: inline SVG, 24 px, 1.2 to 1.4 px strokes, `currentColor` with a crimson Z stroke.
- Self-host the icon subset. Do not load the full Material Symbols font on production.

## 9. Tailwind configuration

Take the theme from `code.html` (`globalThis.tailwind.config`) as the starting file. Move it to `tailwind.config.ts`, add the **(added)** tokens, and replace the CDN script with the build pipeline. A reference token map for CSS variables:

```css
:root {
  /* core */
  --accent: #D6282F;
  --on-accent: #FFFFFF;
  --focus: #2458E6;

  /* light */
  --light-primary: #0A0A0A;
  --light-secondary: #2B2B2B;
  --light-surface: #FFFFFF;
  --light-surface-variant: #F2F2F2;
  --light-surface-container: #E9E9E9;
  --light-muted: #6A6A6A;
  --light-muted-strong: #595959;
  --light-outline: #E4E4E4;
  --accent-on-light: #B81F26;
  --field-border-light: #8A8A8A;

  /* dark */
  --dark-primary: #FFFFFF;
  --dark-surface: #0B0B0B;
  --dark-surface-variant: #181818;
  --dark-surface-container: #222222;
  --dark-secondary: #CFCFCF;
  --dark-muted: #9B9B9B;
  --dark-outline: #2C2C2C;
  --accent-on-dark: #E8484E;
  --field-border-dark: #6E6E6E;

  /* motion */
  --ease: cubic-bezier(0.2, 0.75, 0.2, 1);
  --dur-hover: 300ms;
  --dur-row: 500ms;
  --dur-reveal: 900ms;
  --dur-zoom: 1200ms;
}
```

## 10. What to leave out

- Light/dark user toggle. The bands are fixed.
- Serif display fonts in the UI.
- Gold, ivory, and charcoal from `zoryx.md` section 11.
