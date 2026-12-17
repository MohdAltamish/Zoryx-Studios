# 15. Open Items for the Owner

Everything below is undecided or missing. The site uses a visible `[TODO]` placeholder (development builds only) for each. Nothing here has been invented.

**How to use:** answer each row, then update the file that owns it ([08-content.md](08-content.md) first). Mark the status column.

Priority: **P0** blocks launch. **P1** needed before launch but does not block the build. **P2** can follow launch.

## A. Decisions I made on your behalf (please confirm)

| ID | Decision | Why it matters | Priority | Status |
|---|---|---|---|---|
| D-01 | Use the `ui-ux` crimson palette (`#D6282F`, `#0B0B0B`, `#FFFFFF`) instead of the gold set in `zoryx.md` | You asked for the UI/UX palette. It changes the logo, banner, and every graphic. | P0 | Open |
| D-02 | Recolor the logo: white or near-black emblem and wordmark, crimson Z stroke | The supplied logo is gold | P0 | Open |
| D-03 | Geist and Geist Mono instead of a serif for headings | `ui-ux` and the intro use Geist | P1 | Open |
| D-04 | Alternating light and dark bands instead of a fully dark site | `ui-ux` design | P1 | Open |
| D-05 | Five navbar links (no "Packages"); Packages is a section | Matches the `zoryx.md` sitemap | P2 | Open |
| D-06 | Tech stack: Next.js, TypeScript, Tailwind, GSAP | `zoryx.md` left it open | P1 | Open |
| D-07 | Rebuild the intro live rather than playing the MP4 | Performance and accessibility | P1 | Open |
| D-08 | Intro is silent on the website | Autoplay sound is blocked and unwelcome | P2 | Open |
| D-09 | Hero supporting line: long (mockup) or short (`zoryx.md`, intro video) | Copy consistency | P2 | Open |
| D-10 | Services page and FAQ "included" lists, "who it is for" lines, and extra FAQ answers are written by me | Brand voice, but not supplied by you | P1 | Open |

## B. Brand and legal

| ID | Item | Source | Priority | Status |
|---|---|---|---|---|
| B-01 | Verify "Zoryx Studios": business name, domain, trademark | `zoryx.md` section 4 | P0 | Open |
| B-02 | Final logo files (SVG and PNG) | `zoryx.md` section 11 | P0 | Open |
| B-03 | Final fonts, ideally matching the logo typeface | `zoryx.md` section 11 | P1 | Open |
| B-04 | Confirm the logo typeface license allows use in a logo | | P1 | Open |
| B-05 | Legal business name | `zoryx.md` section 4 | P1 | Open |
| B-06 | Privacy Policy text | `zoryx.md` section 13 | P0 | Open |
| B-07 | Terms text | `zoryx.md` section 13 | P0 | Open |

## C. Company and contact

| ID | Item | Priority | Status |
|---|---|---|---|
| C-01 | Contact email | P0 | Open |
| C-02 | Phone or WhatsApp | P1 | Open |
| C-03 | City and country | P1 | Open |
| C-04 | Markets served (local, national, international) | P1 | Open |
| C-05 | Year founded | P2 | Open |
| C-06 | Website domain | P0 | Open |
| C-07 | LinkedIn page URL | P1 | Open |
| C-08 | Instagram and other social URLs | P2 | Open |
| C-09 | Typical response time for enquiries | P1 | Open |
| C-10 | Where form submissions go (email address or tool) | P0 | Open |

## D. People

| ID | Item | Priority | Status |
|---|---|---|---|
| P-01 | Founder full name | P1 | Open |
| P-02 | Founder title | P1 | Open |
| P-03 | Founder bio, 2 to 3 sentences | P1 | Open |
| P-04 | Founder photo | P1 | Open |
| P-05 | Co-founders (or "none") | P2 | Open |
| P-06 | Team members, or the statement "founder-led with specialist freelancers" | P2 | Open |

## E. Offer and pricing

| ID | Item | Priority | Status |
|---|---|---|---|
| O-01 | Final launch service list (the six) | P0 | Open |
| O-02 | Deliverables per service ("what is included") | P1 | Open |
| O-03 | Package contents (Starter, Growth, Scale) | P1 | Open |
| O-04 | Package prices, or the decision to keep "Request a quote" | P1 | Open |
| O-05 | Confirm each of the four public promises | P0 | Open |
| O-06 | Is the free website audit offered? If yes, what exactly is included? | P1 | Open |
| O-07 | Budget range options for the form, or remove the field | P2 | Open |
| O-08 | Typical project timelines | P2 | Open |
| O-09 | Can you work on existing sites and stores? | P2 | Open |
| O-10 | Priority niche: one or two segments to lead with | P1 | Open |

## F. Work and imagery

| ID | Item | Priority | Status |
|---|---|---|---|
| W-01 | Keep the three Concept projects, replace them, or hide the Work section until real projects exist | P1 | Open |
| W-02 | Confirm the rights and origin of the three concept images | P1 | Open |
| W-03 | Real project screenshots and write-ups, as they become available | P2 | Open |

## G. Technical

| ID | Item | Priority | Status |
|---|---|---|---|
| T-01 | Hosting | P1 | Open |
| T-02 | Analytics tool | P1 | Open |
| T-03 | Email delivery service | P1 | Open |
| T-04 | Spam protection choice (honeypot only, or Turnstile) | P2 | Open |
| T-05 | Whether to add a cookie or consent banner | P1 | Open |
| T-06 | Locale for `og:locale` and language of the site | P2 | Open |
| T-07 | Error tracking tool | P2 | Open |
| T-08 | Success measures: numeric targets for enquiries per month | P2 | Open |

## H. Inconsistencies found in the source files

| ID | Finding | Action |
|---|---|---|
| H-01 | `zoryx.md` and `ui-ux/zoryx_a3c11e.md` are identical copies | Delete one to avoid drift |
| H-02 | `ZORYX_INTRO_STYLE_BIBLE.md` still describes gold colors; the finished intro is crimson | Update or mark as timing-only |
| H-03 | `ui-ux/...design_system.md` mentions a `components/` folder that is not in the project | Rebuilt in [06-component-library.md](06-component-library.md) |
| H-04 | `code.html` contains `hello@zoryx.example` | Replace with the real address |
| H-05 | `code.html` loads Tailwind from a CDN and fonts from Google | Not for production. See [10-technical-architecture.md](10-technical-architecture.md#12-migration-from-codehtml). |
| H-06 | `code.html` `.reveal` is visible by default | Re-implement as described in [09-motion-and-intro.md](09-motion-and-intro.md#4-scroll-reveal) |
| H-07 | Crimson on dark and `#6A6A6A` on `#E9E9E9` fall just under AA for small text | Solved with added tokens in [05-design-system.md](05-design-system.md) |
| H-08 | The intro `SPEC.md` text says the Zoryx emblem is "crimson orbit and Z" and a white star, while the hero navbar uses white orbit | Final logo SVG will settle it. Navbar and intro must use the same version. |

## I. Review limits

For transparency, these are the limits of the analysis that produced these documents:

- The four Exioraa PDFs have no text layer. I read them as page images, so exact wording from them was not extracted. I used them for structure and look only.
- `reference.mov` (90 s) was reviewed from frames sampled every 6 seconds. Hover and scroll micro-interactions were taken from the design-system motion spec and the intro bible, not from a frame-by-frame review.
- I did not run the intro project, the mockup, or any build. Nothing was tested in a browser. Contrast ratios were calculated with the WCAG formula, not measured on a rendered page.
- `logo.png` and `banner.png` were viewed as images. No vector data was available, so logo geometry in this folder comes from `zoryx.md` and the emblem SVG in `code.html`.
