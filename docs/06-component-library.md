# 06. Component Library

All components use the tokens in [05-design-system.md](05-design-system.md). Markup patterns come from `ui-ux/zoryx_studios_home/code.html`. The design system names four component families (accordion, button, card, typography); the mockup's `data-component-id` attributes are kept as IDs here.

**Conventions**

- One React component per entry, in `src/components/`. Server components by default. Mark client components only where noted.
- Every interactive component supports keyboard use and shows the focus ring (2 px `#2458E6`, 2 px offset).
- Sizes in the tables are desktop. Mobile adjustments are noted.
- "On dark" and "on light" mean the surface the component sits on.

## 1. Layout primitives

### `Section`

| Prop | Values | Default |
|---|---|---|
| `tone` | `dark`, `light`, `grey` | `light` |
| `id` | string | none |
| `padded` | boolean | true |

- Renders `<section>` with ground color from the band map, `py-section-lg` (72 px on mobile), side padding from the container rule.
- Applies `border-b` hairline if followed by a band of the same tone.

### `Container`

`max-w-[1360px] mx-auto` with `px: clamp(16px, 2.2vw, 32px)`.

### `SectionHeader`

12-column grid row. Props: `eyebrow`, `title`, `note` (optional), `tone`.

- Eyebrow in columns 1 to 3. Title in 4 to 9 (or 4 to 12 when no note). Note in 10 to 12, right aligned on desktop.
- Stacks on mobile: eyebrow, title, note.
- Title is an `h2` at `headline-lg`.

### `Reveal` (client)

Wrapper that adds the `reveal` behaviour: rises 26 px to 0 with opacity 0 to 1 over 900 ms, triggered once at 12% visibility. Props: `delay` (ms, for stagger up to 4 steps of 80 ms). No-op under reduced motion.

## 2. Typography components

| Component | Element | Token | Notes |
|---|---|---|---|
| `DisplayHeading` (`typography-display`) | `h1` or `h2` | `display-lg` / `display-md` | Hero and final CTA only. One `h1` per page. |
| `Heading` | `h2` to `h4` | `headline-lg`, `headline-md`, `title-lg`, `title-md` | Chosen by `size` prop, not by level. |
| `Body` (`typography-body`) | `p` | `body-lg`, `body-md` | `max-w-prose`, `text-pretty` |
| `Eyebrow` (`typography-label`) | `span` | `label-md` | Geist Mono, uppercase. Variants: plain, with `+` prefix, with accent dot. |
| `Placeholder` | `span` | `label-md` | Renders `[TODO: ...]` in Geist Mono. **Development and preview builds only.** In production it renders nothing, and the build fails if a required placeholder is still present (see [14-qa-and-launch-checklist.md](14-qa-and-launch-checklist.md)). |

## 3. Buttons

### `Button` (`button-with-icon`, `button-primary`)

| Variant | Fill | Text | Border | Use |
|---|---|---|---|---|
| `primary` | `#D6282F` | `#FFFFFF` | none | Main CTA. On dark and light. |
| `secondary-dark` | `#222222` | `#FFFFFF` | 1 px `#2C2C2C` | Secondary CTA on dark |
| `secondary-light` | `#FFFFFF` | `#0A0A0A` | 1 px `#E4E4E4` | Secondary CTA on light |
| `ink` | `#0A0A0A` | `#FFFFFF` | none | Package cards (non-featured) |
| `ghost` | transparent | current | none | Text links with arrow |

| Property | Value |
|---|---|
| Shape | Capsule, `rounded-full` |
| Size `md` | 44 px high, padding 16 x 24 px (`py-gutter-md px-gutter-lg`), label `label-lg` |
| Size `sm` | 40 px high, padding 8 x 16 px (navbar) |
| Icon | `arrow_outward`, `label-lg` size, trailing |
| Hover | Lift -2 px (300 ms). Arrow moves +2 px x, -2 px y. |
| Active | Lift 0 px, 96% brightness |
| Focus | 2 px `#2458E6` outline, 2 px offset |
| Disabled | 40% opacity, `aria-disabled`, no hover |
| Loading | Label replaced by "Sending..." and a 14 px spinner. `aria-busy="true"`. |
| Full width | Package cards: `justify-between`, label left, arrow right |

Renders `<a>` when `href` is given, otherwise `<button>`. Never a `div`.

### `IconButton` (`button-icon`)

44 x 44 px circle, 1 px border, `#181818` fill on dark. Used at the end of service rows. Needs `aria-label` ("Enquire about Website Design and Development"). Lifts -2 px when the parent row is hovered.

### `Pill`

Non-interactive capsule for tags: `label-md`, padding 4 x 8 px, fill `#222222` with `#CFCFCF` text on dark, `#F2F2F2` fill with `#2B2B2B` text on light. The **Concept** pill uses the light style, uppercase.

## 4. Navigation

### `Navbar` (client)

| Property | Value |
|---|---|
| Position | `fixed`, `top: 16px`, centered, `max-width: 1160px`, `z-50`. Wrapper is `pointer-events: none`, the bar is `pointer-events: auto`. |
| Style | `rgba(11,11,11,0.90)` fill, 1 px `#2C2C2C` border, `rounded-full`, padding 8 x 16 px |
| Left | `Logo` (emblem 24 px plus "Zoryx Studios", label-lg) |
| Centre | Five links, `label-lg`, `#CFCFCF`, hover `#FFFFFF`. Active link `#FFFFFF` with 2 px crimson underline offset 3 px. |
| Right | `Button primary size=sm` "Start a project" |
| Backdrop | `backdrop-filter: blur(12px)` is allowed here only |
| Scroll | Hides on scroll down more than 80 px, shows on scroll up. Always visible with keyboard focus inside. |
| Landmark | `<nav aria-label="Primary navigation">` |
| `aria-current` | `page` on the active link |

**Mobile (below 768 px)**

- Bar shows emblem, "Start a project" (icon-only arrow below 380 px), and a menu button (44 px).
- Menu opens a full-screen `#0B0B0B` sheet with the five links at `headline-md` (32 px), the CTA, and contact details. Focus is trapped. Escape closes it. Body scroll is locked. The first link receives focus on open.
- Menu items stagger in (4 x 60 ms) unless reduced motion.

### `Footer`

See [07-page-specs.md](07-page-specs.md#9-footer-all-pages). Dark band, 12-column grid, `border-t` hairline.

### `Breadcrumb`

Not used. Pages are one level deep.

## 5. Cards

### `ServiceRow` (`card-interactive-2`)

Grid of 12 columns on desktop.

| Columns | Content |
|---|---|
| 1 to 5 | Service title, `headline-md` |
| 6 to 10 | `body-md` description in `#CFCFCF`, then 3 `Pill` tags |
| 11 to 12 | `IconButton` right aligned |

- Border bottom 1 px `#2C2C2C`. List has a top border.
- Hover: border turns `#CFCFCF`, title translates 12 px right over 500 ms, icon button lifts.
- Optional (Exioraa pattern): sibling rows fade to 55% opacity while one is hovered. Off by default for accessibility.
- Mobile: single column, 24 px vertical gap, `IconButton` below tags.
- The whole row is not a link. The `IconButton` is the link, to `/contact?service=<slug>`. Optionally a second text link "Learn more" goes to `/services#<slug>`.

### `WorkCard` (`card-interactive`)

| Part | Spec |
|---|---|
| Frame | `rounded-lg` (20 px), 1 px `#E4E4E4`, white ground, clips children |
| Image | 16:10, `object-cover`, `#E9E9E9` placeholder behind. Zoom to 1.05 over 1200 ms on hover. |
| Body | Padding 24 px. Title `title-lg`, subtitle `body-md` in `light-muted`. |
| Tag | `Pill` with text **Concept**, top right of body, uppercase. Mandatory while no real project exists. |
| Link | Entire card links to `/contact` until case pages exist. |

Props: `title`, `subtitle`, `image` (with `alt`), `isConcept` (default true), `href`.

### `PackageCard` (`card-action`)

| Part | Spec |
|---|---|
| Frame | `rounded-lg`, white, padding 32 px, 1 px `#E4E4E4`. Featured: 2 px `#0A0A0A`. |
| Header row | Index "01 · Starter" in `label-md` mono (crimson `accent-on-light` on the featured card, `light-muted-strong` on others). Price chip on the right. |
| Price chip | `Pill` showing `[TODO: Price]` until prices are supplied. When supplied: "From $X" style, as the owner decides. |
| Body | Title `headline-md`, description `body-md`, then a feature list separated by a top hairline. |
| Footer | Full-width `Button` (`ink`, featured uses `primary`) "Start a project" with arrow. |
| Heights | Cards in a row stretch to equal height. |

### `PromiseCard` (`card-elevated`)

`rounded-md`, `#F2F2F2` fill, 1 px `#E4E4E4`, padding 24 px. Header row: title (`title-md`) and index (`label-md`, `light-muted-strong`). Body `body-md`.

### `ProcessStep`

No frame. Index in `label-md` (`accent-on-light`), title `title-lg`, text `body-md` in `light-muted-strong`. Five columns desktop, one column mobile with a left hairline connecting steps **(added)**.

### `FormCard`

`rounded-lg`, `#F2F2F2` fill, padding 32 px (24 px mobile). Holds the contact form.

## 6. Accordion (`accordion-group`)

Native `<details>` and `<summary>` with progressive enhancement, or a client `Accordion` that implements the WAI-ARIA disclosure pattern.

| Part | Spec |
|---|---|
| Item | Border bottom 1 px, vertical padding 24 px |
| Trigger | `title-md` question left, `add` icon right (rotates 45 degrees when open, 300 ms) |
| Panel | `body-md`, `light-muted-strong`, `max-w-prose`, top padding 16 px |
| Behaviour | Multiple items may be open. First item open by default. |
| A11y | Trigger is a `button` with `aria-expanded` and `aria-controls`. Panel has `role="region"` and `aria-labelledby`. Summary marker hidden with `list-none`. |

Optional variant on the Exioraa pattern: each item is a `rounded-md` grey card. Use only if the design review prefers it.

## 7. Forms

### `Field`

| Part | Spec |
|---|---|
| Label | Above the input, `label-lg`, always visible. Never use placeholder as label. |
| Optional marker | "Optional" in `label-sm` mono next to the label |
| Input | 48 px high, `rounded` (12 px), 1 px `field-border-light`, white fill, padding 0 16 px, `body-md` |
| Textarea | Min 140 px high, resize vertical |
| Select | Native `<select>` styled to match, custom chevron. Options are the six services plus "Not sure yet". |
| Focus | Border `#0A0A0A`, outline 2 px `#2458E6` offset 2 px |
| Error | Border `#B81F26`, message below with an icon, `role="alert"` only on submit, `aria-invalid="true"`, `aria-describedby` |
| Help | `label-sm`, `light-muted-strong` |
| Autocomplete | `name`, `email`, `organization` attributes set |

### `ContactForm` (client)

Fields: Name (required), Email (required), Business name, Service needed (select), Budget range (optional, `[TODO: ranges]`, hidden until the owner supplies them), Message (required, minimum 10 characters).

- Hidden honeypot field `website` plus a time-to-submit check.
- Client validation on blur and on submit. Server validates again.
- Submit shows `Button` loading state.
- Success and error states in [03-sitemap-and-user-flows.md](03-sitemap-and-user-flows.md#55-contact-form-states).
- Works without JavaScript as a normal POST.
- Consent line under the button: "By sending this form you agree to our Privacy Policy." with link.

## 8. Marquee (`CapabilityMarquee`, client optional)

| Property | Value |
|---|---|
| Track | Flex, `width: max-content`, animation `marq 45s linear infinite` moving to `-50%` |
| Content | Six capabilities, alternating `#0A0A0A` and `#6A6A6A` text (`title-lg`), each followed by a 6 px crimson dot. The set is duplicated once for a seamless loop. |
| Duplicates | `aria-hidden="true"` on the second set |
| Hover | Pauses |
| Reduced motion | No animation. Content wraps into a static, centered list. |
| Borders | Top and bottom 1 px `#E4E4E4`, vertical padding 16 px |

## 9. Hero visual: `ParticleSphere` (client)

- Canvas, absolutely positioned on the right 60% of the hero (full width on mobile at 60% height).
- Fibonacci sphere. Mockup uses 420 points; the intro uses 1,550. Use **420 on mobile, 900 on desktop**, tune on devices.
- Mix: about 67% crimson, 33% white. Size 1.1 or 1.8 px scaled by depth. Alpha 0.15 to 0.80 by depth.
- Rotation: 0.0022 rad per frame (about 8 degrees per second at 60 fps). Use time-based delta, not frame count **(added)**.
- Seeded jitter only. No `Math.random()` so the picture is stable between loads.
- Pauses when off-screen (`IntersectionObserver`) or tab hidden.
- Honors reduced motion by drawing a single static frame.
- `aria-hidden="true"`, `pointer-events: none`.
- Optional faint orbital arcs (SVG) and sparse four-point stars layered above.

## 10. Logo components

| Component | Output |
|---|---|
| `Emblem` | Inline SVG, props `size`, `tone` (`on-dark`, `on-light`, `mono`) |
| `Logo` | Emblem plus "Zoryx Studios" text (navbar) |
| `LogoStacked` | Emblem, ZORYX, hairline, STUDIOS (intro, About, OG) |
| `Wordmark` | Decorative "ZORYX STUDIOS" in Geist for the footer, `aria-hidden` |

Emblem path data (from `code.html`, viewBox 32 x 32):

```svg
<path d="M25.5 10.2A11.5 11.5 0 1 0 27.5 16" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
<path d="M16 7.5L17.6 14.4L24.5 16L17.6 17.6L16 24.5L14.4 17.6L7.5 16L14.4 14.4L16 7.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M12.5 12.5L19.5 19.5" stroke="#D6282F" stroke-width="1.4" stroke-linecap="round"/>
```

The final vector from the owner or designer replaces this when it arrives.

## 11. Feedback and utility

| Component | Spec |
|---|---|
| `Toast` | Not used. Form feedback is inline. |
| `ConsentBanner` | Only if analytics requires consent. Bottom-left card, `rounded-lg`, two equal buttons (Accept, Reject). Dark surface. |
| `SkipLink` | First focusable element. Visible on focus. Jumps to `#main`. |
| `IntroSkip` | "Skip intro" pill, bottom right, `label-md`. Appears after 400 ms. Keyboard focusable. |
| `NotFound` | Display heading "Page not found", body, two buttons (Home, Contact). |

## 12. Component status table

| Component | Needed on | Build phase |
|---|---|---|
| Section, Container, SectionHeader, Reveal | All | 1 |
| Typography set | All | 1 |
| Button, IconButton, Pill | All | 1 |
| Logo set | All | 1 |
| Navbar, Footer | All | 2 |
| ParticleSphere | Home | 2 |
| ServiceRow | Home, Services | 3 |
| CapabilityMarquee | Home | 3 |
| WorkCard | Home, Work | 3 |
| PackageCard | Home, Services | 3 |
| PromiseCard, ProcessStep | Home, About | 3 |
| Accordion | Home, About | 3 |
| Field, ContactForm, FormCard | Contact | 4 |
| Intro (preloader and morph) | Home | 5 |
