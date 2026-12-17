# 03. Sitemap, Navigation, and User Flows

## 1. Sitemap

```
/                      Home
├── /services          Services (with #packages anchor)
├── /work              Work (Concept projects until real ones exist)
├── /about             About
├── /contact           Contact
├── /privacy           Privacy Policy
├── /terms             Terms
└── /404               Not found
```

Technical files: `/sitemap.xml`, `/robots.txt`, `/favicon.ico`, `/icon.svg`, `/apple-touch-icon.png`, `/og/default.png`.

### Page purposes

| Page | Purpose | Primary action |
|---|---|---|
| Home | Build trust fast, explain the offer, route to contact | Start a project |
| Services | One section per service: what it is, who it is for, what is included | Start a project (with service pre-selected) |
| Work | Show craft honestly | Start a project |
| About | Story, founder, how we work | Start a project |
| Contact | Capture the enquiry | Submit form |
| Privacy, Terms | Legal | None |

### URL rules

- Lowercase, hyphenated, no trailing slash, no file extensions.
- Service anchors on `/services`: `#website`, `#ecommerce`, `#performance-marketing`, `#seo`, `#branding`, `#maintenance`, `#packages`.
- Contact form pre-selection by query string: `/contact?service=ecommerce`. Allowed values match the anchors above.

## 2. Primary navigation

Floating pill bar, fixed at the top, 16 px from the viewport edge, max width 1160 px.

| Position | Item | Target | Notes |
|---|---|---|---|
| Left | Emblem and "Zoryx Studios" | `/` | Emblem alone below 480 px |
| Centre | Home | `/` | |
| Centre | Services | `/services` | |
| Centre | Work | `/work` | |
| Centre | About | `/about` | |
| Centre | Contact | `/contact` | |
| Right | **Start a project ↗** | `/contact` | Crimson pill. Primary CTA. |

- The current page link uses full-contrast text and a 2 px crimson underline (as in the intro hero).
- On Home, links may scroll to sections only if the section exists on the page; otherwise they go to the page.
- Below 768 px, the centre links collapse into a full-screen menu opened by a menu button. The CTA stays visible in the bar.

## 3. Footer navigation

| Column | Links |
|---|---|
| Lead | "Have a project in mind?", slogan "The Future, By Design.", email and WhatsApp `[TODO]` |
| Sitemap | Home, Services, Work, About, Contact |
| Services | Web Design, E-Commerce, Performance Ads, SEO, Branding, Maintenance (each links to its anchor on `/services`) |
| Details | City and country `[TODO]`, LinkedIn `[TODO]`, Instagram `[TODO]` |
| Bottom bar | "Zoryx Studios © 2026. The Future, By Design.", Privacy, Terms |

Giant wordmark "ZORYX STUDIOS" sits above the bottom bar. Social links render only when the URL is supplied; until then, show the `[TODO]` placeholder in development builds and hide the item in production.

## 4. Home page order

Combines `zoryx.md` section 12 with the structure in `ui-ux/.../code.html`.

| # | Section | Band | Source |
|---|---|---|---|
| 1 | Hero | Dark | Both |
| 2 | Who we are, with capability marquee | Light | Mockup |
| 3 | What we do (six service rows) | Dark | Both |
| 4 | Work (Concept cards) | Light | Both |
| 5 | Packages | Light grey | Mockup |
| 6 | Why Zoryx (four promises) and Process (five steps) | Light | Both |
| 7 | About and FAQ | Light | Both |
| 8 | Final call to action | Light | Both |
| 9 | Footer | Dark | Both |

## 5. User flows

### 5.1 Main conversion flow

```
Land on Home ─► Intro (first visit only) ─► Hero
      │
      ├─► "Start a project" ─────────────────────────────┐
      └─► Scroll: services ► work ► packages ► process ──┤
                                                          ▼
                                             /contact (form) ─► Success state
```

### 5.2 Service-led flow

```
Home service row arrow ─► /services#ecommerce ─► "Start a project" ─► /contact?service=ecommerce
                                                                       (dropdown pre-selected)
```

### 5.3 Trust-check flow

```
Home ─► About ─► (founder, how we work) ─► Contact
```

### 5.4 Returning visitor

```
Visit within the same session ─► Intro skipped ─► Hero appears immediately
```

### 5.5 Contact form states

| State | Behaviour |
|---|---|
| Idle | Labels visible above fields. Optional fields marked "Optional". |
| Focus | 2 px blue focus ring (`#2458E6`) plus stronger border |
| Invalid | Inline message under the field, red text with icon, `aria-describedby` linked |
| Submitting | Button shows progress and is disabled. Fields stay editable-locked. |
| Success | Form replaced by a confirmation: "Thanks. We'll reply within `[TODO: response time]`." Focus moves to the confirmation heading. |
| Error | Banner above the form with a retry and the fallback email address `[TODO]` |

### 5.6 Error and edge cases

| Case | Behaviour |
|---|---|
| Unknown URL | 404 page with links to Home and Contact |
| JavaScript disabled | Content and links work. The intro is skipped. The sphere is replaced by a static CSS fallback. The form posts as a normal HTML form. |
| Slow network | Hero text is real HTML, so it paints before JS. The intro never blocks first paint of content beneath. |
| Reduced motion | No intro, no marquee motion, no sphere rotation (a static frame is drawn), no reveal transforms |

## 6. Redirects and canonical rules

- `www` to apex, or the reverse, one canonical host `[TODO: domain]`.
- HTTP to HTTPS.
- Trailing slash removed.
- `/service` and `/packages` redirect to `/services` and `/services#packages`.
- Each page has a self-referencing canonical URL.
