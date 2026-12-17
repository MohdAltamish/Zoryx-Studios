---
name: "Zoryx Studios (Exioraa System)"
description: "High-contrast editorial agency design system extracted from exioraa.com—alternating crisp white and deep obsidian bands with Geist typography, Geist Mono metadata, and crimson #D6282F accents—personalized for Zoryx Studios."
---

# Zoryx Studios — Design System

## Overview

This design system translates the editorial, high-contrast architecture of Exioraa Agency into the Zoryx Studios brand. It pairs generous white-space editorial sections with deep obsidian (`#0B0B0B`) showcase bands, tight-tracked **Geist** display typography, **Geist Mono** technical metadata, and restrained **Crimson** (`#D6282F`) accents. The interface feels calm, confident, and precise—engineered to build immediate trust with small and growing business owners.

## Colors

The system alternates between pure light editorial grounds (`#FFFFFF`, `#F2F2F2`) and deep dark showcase bands (`#0B0B0B`, `#181818`), using `#D6282F` crimson sparingly for primary action emphasis, status indicators, and subtle atmospheric hero accents.

- **Primary (`#0A0A0A` / `#FFFFFF`):** High-contrast monochrome ink and ground for maximum legibility.
- **Accent (`#D6282F`):** Signature Exioraa crimson used for primary CTAs, active indicators, and subtle hero orbital glow.
- **Surfaces:** Light mode steps from `#FFFFFF` (ground) to `#F2F2F2` (panel) and `#E9E9E9` (elevated tag/pill). Dark mode steps from `#0B0B0B` (dark band) to `#181818` (dark surface) and `#222222` (dark pill).

```yaml
colors:
  accent: "#D6282F"
  on-accent: "#FFFFFF"
  focus: "#2458E6"
  light:
    primary: "#0A0A0A"
    on-primary: "#FFFFFF"
    secondary: "#2B2B2B"
    on-secondary: "#FFFFFF"
    surface: "#FFFFFF"
    on-surface: "#0A0A0A"
    surface-variant: "#F2F2F2"
    on-surface-variant: "#2B2B2B"
    surface-container: "#E9E9E9"
    muted: "#6A6A6A"
    outline: "#E4E4E4"
  dark:
    primary: "#FFFFFF"
    on-primary: "#0B0B0B"
    secondary: "#CFCFCF"
    on-secondary: "#0B0B0B"
    surface: "#0B0B0B"
    on-surface: "#FFFFFF"
    surface-variant: "#181818"
    on-surface-variant: "#CFCFCF"
    surface-container: "#222222"
    muted: "#9B9B9B"
    outline: "#2C2C2C"
```

## Typography

**Geist** drives both display headlines (with tight negative tracking) and clean body copy. **Geist Mono** handles uppercase eyebrows, metadata tags, index numbers, and `[TODO]` owner placeholders.

```yaml
typography:
  display-lg:
    fontFamily: "Geist"
    fontSize: 88px
    fontWeight: 500
    lineHeight: 94px
    letterSpacing: -3.5px
  display-lg-mobile:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -1.2px
  display-md:
    fontFamily: "Geist"
    fontSize: 68px
    fontWeight: 500
    lineHeight: 72px
    letterSpacing: -2.8px
  display-md-mobile:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -1px
  headline-lg:
    fontFamily: "Geist"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 56px
    letterSpacing: -2.08px
  headline-lg-mobile:
    fontFamily: "Geist"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.8px
  headline-md:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.96px
  title-lg:
    fontFamily: "Geist"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.4px
  title-md:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Geist"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The layout uses a full-bleed alternating band architecture with a centered max-width container (`1360px` with `clamp(16px, 2.2vw, 32px)` horizontal gutters) and generous vertical section rhythm (`96px`–`120px` between major sections).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
```

## Elevation & Depth

Depth is conveyed purely through alternating surface polarity (`#FFFFFF` vs `#F2F2F2` vs `#0B0B0B`) and crisp `1px` hairline dividers (`#E4E4E4` on light, `#2C2C2C` on dark), without heavy drop shadows.

## Shapes

Interactive pills and navigation bars use full capsule radii (`9999px`), while editorial cards, concept project frames, and pricing panels use clean, restrained `12px`–`20px` radii.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion follows Exioraa's signature decelerating cubic-bezier (`cubic-bezier(0.2, 0.75, 0.2, 1)`). Scroll-revealed sections rise gently (`26px` -> `0`) with a subtle opacity fade over `900ms`, service rows glide `12px` right on hover, buttons lift `-2px` with a diagonal arrow nudge, and a continuous `45s` horizontal marquee showcases studio capabilities. All motion respects `prefers-reduced-motion`.

```yaml
motion:
  hover-lift:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.75, 0.2, 1)
  row-slide:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.75, 0.2, 1)
  scroll-reveal:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.75, 0.2, 1)
  image-zoom:
    duration: 1200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.75, 0.2, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, plain, confident, and warm—never hype or buzzwords.
- **Capitalisation:** Sentence case for headlines and body; uppercase `Geist Mono` for eyebrows and category tags.
- **Owner Placeholders:** Unconfirmed details from `zoryx.md` (founder, email, prices, real case studies) are marked visibly as `[TODO]` or clearly badged as `Concept` rather than invented.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
