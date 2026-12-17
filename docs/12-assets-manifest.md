# 12. Assets Manifest

Lists every asset in the project folder, its status for the website, and every asset that still has to be made.

## 1. Existing assets

| File | Details | Website use | Status |
|---|---|---|---|
| `logo.png` | 1476 x 1358, gold on black, raster | Reference artwork for redrawing the SVG logo. Not used on the site. | Archive |
| `banner.png` | 3061 x 1312, gold on black | Reference for the banner composition. Not used on the site until recolored. | Needs recolor |
| `zoryx-intro.mp4` | 1920 x 1080, 9.0 s, 60 fps, with audio, 5.4 MB | Social and portfolio asset. Not loaded by site pages. | Ready |
| `zoryx-intro/` (HyperFrames project) | HTML compositions, GSAP | Source to port into the live `Intro` component | Ready |
| `zoryx-intro/assets/fonts/*.woff2` | Geist Regular, Medium, SemiBold. Geist Mono Regular, Medium | Self-hosted site fonts | Ready. Confirm the Geist license (SIL OFL 1.1) is included. |
| `zoryx-intro/assets/sfx/intro_sfx.wav` | Intro sound track | Not used on the site (silent intro) | Optional |
| `intro.mov` | Exioraa reference intro, 10.08 s, silent | Timing reference only. Do not publish. | Reference only |
| `references/*.pdf`, `reference.mov` | Exioraa screenshots and walkthrough | Inspiration only. Do not copy their text, images, or logos. | Reference only |
| `ui-ux/.../images/image_1.png` | Concept storefront | Work card 1 (Concept) | Optimize |
| `ui-ux/.../images/image_2.png` | Concept brand stationery | Work card 2 (Concept) | Optimize |
| `ui-ux/.../images/image_3.png` | Concept lead-gen interface | Work card 3 (Concept) | Optimize |
| `ui-ux/.../code.html` | Home mockup | Build reference | Ready |
| `ui-ux/*design_system.md` | Tokens | Build reference | Ready |
| `ZORYX_INTRO_STYLE_BIBLE.md` | Timing spec (gold colors outdated) | Timing reference | Partly outdated |
| `zoryx.md`, `ui-ux/zoryx_a3c11e.md` | Brand context (two identical copies) | Content source | Ready. Keep one copy. |

**Legal and ethics note on references.** The Exioraa material is a design reference. Use its patterns, not its words, images, client logos, case studies, or numbers.

## 2. Assets to produce

### 2.1 Brand

| # | Asset | Spec | Owner | Blocks |
|---|---|---|---|---|
| B-01 | Logo as SVG, on-dark version | Stacked lockup. Emblem white, Z stroke `#D6282F`, wordmark white. Outlined text, no font dependency. | Designer | Navbar, intro, footer, OG |
| B-02 | Logo as SVG, on-light version | Same, `#0A0A0A` with crimson Z | Designer | Light bands, documents |
| B-03 | Emblem only, SVG | For navbar, favicon, avatars. Strokes checked at 16 px. | Designer | Favicon |
| B-04 | Mono white and mono black SVGs | | Designer | Print, overlays |
| B-05 | Wordmark SVG | "ZORYX" in the logo serif, outlined | Designer | Intro lockup |
| B-06 | Recolored banner | 3061 x 1312 and a 1500 x 500 LinkedIn crop, crimson palette | Designer | Social |
| B-07 | Brand sheet | One page: logo versions, colors, fonts | Designer | Hand-off |

### 2.2 Web

| # | Asset | Spec |
|---|---|---|
| W-01 | `favicon.ico` | 48 x 48 multi-size, emblem on `#0B0B0B` |
| W-02 | `icon.svg` | Emblem, adapts with `prefers-color-scheme` |
| W-03 | `apple-touch-icon.png` | 180 x 180, emblem on `#0B0B0B`, no transparency |
| W-04 | PWA icons | 192 and 512 px, plus 512 maskable |
| W-05 | `og/default.png` | 1200 x 630 |
| W-06 | Concept images, optimized | AVIF and WebP, 640 to 1920 px wide, 16:10 |
| W-07 | Hero sphere fallback | Static SVG or WebP of the sphere for no-JS and reduced motion, about 20 KB |
| W-08 | Orbital arc and star SVGs | For page heroes and the 404 page |
| W-09 | Icon subset | `arrow_outward`, `add`, `menu`, `close`, as inline SVG |
| W-10 | Intro icon SVGs | Five line icons from `preloader.html`, extracted as components |
| W-11 | `manifest.webmanifest` | Name "Zoryx Studios", theme color `#0B0B0B`, background `#0B0B0B` |

### 2.3 Content-dependent (owner must supply)

| # | Asset | Needed for |
|---|---|---|
| C-01 | Founder photo | About page |
| C-02 | Team photos | About page, only if a team exists |
| C-03 | Real project screenshots and written case studies | Work page, replacing Concept cards |
| C-04 | Legal text | Privacy and Terms |
| C-05 | Contact details and social URLs | Footer, Contact, JSON-LD |

### 2.4 Optional

| # | Asset | Note |
|---|---|---|
| O-01 | Sound toggle assets for the intro | Only if sound is wanted |
| O-02 | Short loop of the hero sphere (WebM) | Alternative to canvas, heavier |
| O-03 | Email signature and social templates | After launch |

## 3. Naming and structure

- Lowercase, hyphens, no spaces: `concept-storefront.webp`, not `image_1.png`.
- Suffix size and format: `concept-storefront-1280.avif`.
- Logo files: `zoryx-logo-stacked-on-dark.svg`, `zoryx-logo-stacked-on-light.svg`, `zoryx-emblem-on-dark.svg`.
- Source files (Figma, AI) live outside the web repo, in `design-source/`.

## 4. Export and optimization checklist

1. SVGs: remove metadata, outline text, set `viewBox`, use `currentColor` where the color changes, minify with SVGO.
2. Raster images: strip EXIF, use sRGB, export AVIF (quality 55 to 65) and WebP (quality 75 to 80).
3. Each concept image under 150 KB at 1280 px.
4. Provide alt text in the content files, not only in the markup.
5. Fonts: WOFF2 only, subset Latin if possible (Geist and Geist Mono are variable-capable; the project has static weights).
6. Never ship the original PNGs (1.2 to 1.5 MB each) or the MOV files.

## 5. Licensing

| Asset | License to confirm |
|---|---|
| Geist and Geist Mono | SIL Open Font License 1.1. Keep the license text with the fonts. |
| Material Symbols | Apache 2.0 |
| GSAP | GSAP standard license (free for most uses, check the current terms for your case) |
| Concept images | Confirm they were generated or made by the owner, and that there are no third-party rights. `[TODO]` |
| Intro sound | Confirm origin and license. `[TODO]` Only needed if used. |
| Logo and serif typeface in the logo | Confirm the typeface used in the logo allows logo use. `[TODO]` |

## 6. What not to ship

- `intro.mov`, `reference.mov`, the Exioraa PDFs, and `.hyperframes/` artifacts.
- `ZORYX_INTRO_STYLE_BIBLE.md` and any other working notes.
- `.DS_Store` files.
- The gold logo and banner.
