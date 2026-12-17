# Kinetic Preloader-to-Hero Intro Style Bible (1-of-1 Replication Spec)

Measured across **all 515 frames** (`10.078s`, `2940×1912` VFR ~60 fps, silent) of [intro.mov](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/intro.mov), adapted for **Zoryx Studios** per [zoryx.md](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/zoryx.md), [logo.png](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/logo.png), and [banner.png](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/banner.png).

---

## 1. Exact Beat-by-Beat Timing (`intro.mov` Page Load `f053 = 1.967s` -> `t_rel = 0.000s`)

Total active intro sequence duration: **`8.10s`** (`486 frames @ 60 fps`).

| Phase | Ref Frames | Ref Time (`t_rel`) | Duration | Visual Action & Choreography |
|---|---|---|---|---|
| **0. Curtain Init** | `f053–f059` | `0.00s – 0.10s` | `0.10s` | Matte dark ground + centered soft radial glow + tiny tracked eyebrow (`WE BUILD`) already present. |
| **1. Word 1 (`brands.`)** | `f060–f086` | `0.12s – 0.57s` | `0.45s` | SVG star icon draws via `stroke-dashoffset` (`0.12s–0.43s`); `brands.` characters stagger up into `overflow: hidden` mask (`0.26s–0.46s`); brief hold (`0.46s–0.57s`). |
| **2. Word 2 (`stores.` -> Zoryx: `websites.`)** | `f086–f128` | `0.57s – 1.30s` | `0.73s` | Outgoing word staggers up out (`Y: 0 -> -100%`) as incoming word staggers up in (`Y: +100% -> 0`) over `~0.25s`; icon morphs/redraws above; settled hold `0.85s–1.30s`. |
| **3. Word 3 (`campaigns.` -> Zoryx: `stores.`)** | `f128–f166` | `1.30s – 1.97s` | `0.67s` | Same vertical masked character-stagger swap (`1.30s–1.55s`); icon animates secondary accent strokes (waves/pulse); settled hold `1.55s–1.97s`. |
| **4. Word 4 (`content.` -> Zoryx: `campaigns.`)** | `f166–f204` | `1.97s – 2.63s` | `0.66s` | Vertical masked character-stagger swap (`1.97s–2.22s`); icon stroke draw + inner detail; settled hold `2.22s–2.63s`. |
| **5. Word 5 (`growth.`)** | `f204–f242` | `2.63s – 3.35s` | `0.72s` | Vertical masked swap (`2.63s–2.87s`); L-axis white + upward zigzag arrow in accent color; extended payoff hold (`2.87s–3.35s`). |
| **6. Blur-Dissolve Out** | `f242–f259` | `3.35s – 3.63s` | `0.28s` | Icon + eyebrow + `growth.` dissolve out simultaneously (`blur(0 -> 14px)`, `opacity: 1 -> 0`, `scale: 1 -> 0.94`). |
| **7. Logo Lockup Reveal** | `f257–f315` | `3.60s – 4.62s` | `1.02s` | Emblem parts pop/draw in (`3.60s–3.78s`); primary wordmark reveals letter-by-letter left-to-right (`3.70s–4.02s`); descriptor fades in (`4.02s–4.22s`); clean center hold (`4.22s–4.62s`). |
| **8. Preloader -> Hero Morph** | `f316–f349` | `4.63s – 5.22s` | `0.59s` | Curtain fades out (`opacity 1 -> 0`). Centered logo **glides up-left and scales down** (`scale ~0.48`) directly into the top floating pill navbar while Hero headline, supporting copy, CTAs, and 3D particle globe fade/settle in. |
| **9. Hero Ambient Hold** | `f349–f514` | `5.22s – 8.10s` | `2.88s` | Continuous slow 3D rotation of the right-side particle sphere + faint orbital arcs/star points; headline and navbar remain dead still. |

---

## 2. Visual Grammar & 1-of-1 Zoryx Studios Mapping

| Layer | Reference (`intro.mov`) | Zoryx Studios 1-of-1 Adaptation (`zoryx.md`) |
|---|---|---|
| **Ground** | Deep charcoal `#070707` + subtle centered crimson radial glow (`~14%` tint) | Matte charcoal black `#0F0F10` + subtle centered champagne-gold radial glow (`rgba(201,169,110,0.10)` with fine 1.5% grain to prevent H.264 banding) |
| **Primary Ink** | Crisp off-white `#F5F5F5` | Warm ivory `#F4EFE6` |
| **Accent** | Crimson `#B9132F` (square period `.`, icon highlight stroke, active CTA tint) | Champagne gold `#C9A96E` (square period `.`, icon highlight stroke, hairline rule, orbital arcs, active CTA border/tint) |
| **Eyebrow** | `WE BUILD` (`10px`, uppercase, tracking `0.28em`, muted grey) | `WE BUILD` (`12px` @ 1080p, uppercase Inter 500, tracking `0.30em`, `rgba(244,239,230,0.52)`) |
| **Kinetic Words** | `brands.` -> `stores.` -> `campaigns.` -> `content.` -> `growth.` (clean geometric sans, lowercase + square accent period) | `brands.` -> `websites.` -> `stores.` -> `campaigns.` -> `growth.` (Inter 600 lowercase, tight `-0.03em` tracking, `#C9A96E` square period) |
| **Logo Lockup** | 4-tile emblem + `Exioraa Agency®` | Vector recreation of [logo.png](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/logo.png): 4-pointed tapered star + Z diagonal inside gapped orbit circle + `ZORYX` (Cormorant Garamond / Playfair Display) + hairline + `STUDIOS` |
| **Hero Headline** | Left-aligned 3-line display sans (`Building Brands / That Grow, Sell / and Scale`) | Left-aligned 3-line display serif (`Cormorant Garamond` / `Playfair Display`): `Crafted with care.` / `Delivered as promised.` / `Built for growth.` |
| **Hero Right Canvas** | Red/white 3D rotating particle dot sphere | Champagne-gold `#C9A96E` + warm-ivory `#F4EFE6` 3D rotating particle sphere framed by hairline orbital arcs & faint 4-point stars (from [banner.png](file:///Users/mohdaltamish/Desktop/Zoryx%20Studios/banner.png)) |
| **Navbar & CTAs** | Floating rounded pill navbar + bottom-right 2 pill buttons (`View Projects ↗`, `Reach Out ↗`) | Floating rounded hairline pill navbar (`Home`, `Services`, `Work`, `About`, `Contact`, `Start a project`) + bottom-right dual pill CTAs (`Start a project ↗`, `See our services ↗`) |

---

## 3. Sound Design Mapping (`AI Video Edit - Assets`)

`intro.mov` is silent; for the HyperFrames film render we pair subtle, luxury-restrained WAVs from `AI Video Edit - Assets/Styles folder used in the video/sound_effects/`:
- **Word swaps (`0.57s`, `1.30s`, `1.97s`, `2.63s`)**: `c02_tactile_clicks__02_braun_rotary_detent.wav` (low gain, crisp mechanical tick)
- **Blur dissolve & Logo reveal (`3.35s`, `3.60s`)**: `c01_transitions__01_silk_air_whoosh_fast.wav` + `c05_payoff_chimes__01_warm_glass_fifth.wav`
- **Hero morph (`4.63s`)**: `c06_subtle_impacts__01_clean_keynote_sub_hit.wav`
