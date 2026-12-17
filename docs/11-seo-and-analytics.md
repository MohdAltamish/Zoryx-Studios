# 11. SEO and Analytics

SEO basics from `zoryx.md` section 13: unique page titles and meta descriptions, clean URLs, sitemap, and Open Graph tags. This document adds structured data, rules for a new site, and an event plan.

Domain is not confirmed. Use `https://[TODO-domain]` as the base and read it from `NEXT_PUBLIC_SITE_URL`.

## 1. Metadata per page

Title pattern: `Page title | Zoryx Studios`. Keep titles to 60 characters or fewer and descriptions to 155 characters or fewer.

| Page | Title | Meta description |
|---|---|---|
| Home | Zoryx Studios \| The Future, By Design. | We design and build websites and online stores for growing businesses, then help you win customers through SEO and performance marketing. |
| Services | Services \| Zoryx Studios | Website design, online stores, SEO, performance marketing, branding, and ongoing support for growing businesses. |
| Work | Work \| Zoryx Studios | Concept projects showing how Zoryx Studios designs and builds websites and online stores. |
| About | About \| Zoryx Studios | Zoryx Studios helps small and growing businesses look credible online and turn visitors into customers. |
| Contact | Contact \| Zoryx Studios | Tell us about your project. Zoryx Studios will reply with questions or a time to talk. |
| Privacy | Privacy Policy \| Zoryx Studios | How Zoryx Studios collects and uses information from the contact form and website. |
| Terms | Terms \| Zoryx Studios | Terms of use for the Zoryx Studios website. |
| 404 | Page not found \| Zoryx Studios | `noindex` |

The Home title uses a pipe, so there is no "| Zoryx Studios" suffix on top of it.

All descriptions are proposed. Each reuses approved copy from `zoryx.md`.

## 2. Open Graph and social cards

| Tag | Value |
|---|---|
| `og:type` | `website` |
| `og:site_name` | Zoryx Studios |
| `og:title`, `og:description` | Same as the page title and description |
| `og:url` | Canonical URL |
| `og:image` | `/og/default.png`, 1200 x 630, alt "Zoryx Studios. The Future, By Design." |
| `og:locale` | `en` `[TODO: confirm, e.g. en_US, en_IN, en_GB]` |
| `twitter:card` | `summary_large_image` |

**OG image design:** `#0B0B0B` ground, stacked logo (on dark) at center-left, slogan in Geist, a faint crimson sphere or orbital arc on the right. Do not reuse the gold `banner.png`.

## 3. Technical SEO

| Item | Rule |
|---|---|
| Canonical | Self-referencing on every page |
| Language | `<html lang="en">` |
| Headings | One `h1` per page, logical order |
| URLs | Clean, lowercase, no trailing slash, as in [03-sitemap-and-user-flows.md](03-sitemap-and-user-flows.md) |
| `sitemap.xml` | Lists `/`, `/services`, `/work` (if enabled), `/about`, `/contact`, `/privacy`, `/terms` with `lastmod` |
| `robots.txt` | Production: allow all, link the sitemap. Preview and staging: disallow all. |
| 404 |  | Returns HTTP 404 and `noindex` |
| Redirects | 301 for the rules in the sitemap document |
| Images | Descriptive alt text. Decorative images use `alt=""`. |
| Internal links | Descriptive anchor text. Services in the footer link to `/services#<slug>`. |
| Speed | Meets the budgets in [10-technical-architecture.md](10-technical-architecture.md#6-performance-budgets) |
| Mobile | Mobile-first and responsive |
| Content in HTML | All text is server-rendered. The intro and reveal effects never hide text from crawlers. |
| Favicons | `favicon.ico`, `icon.svg` (emblem), `apple-touch-icon.png` (180 px), manifest icons 192 and 512 |
| Theme color | `<meta name="theme-color" content="#0B0B0B">` |

## 4. Structured data (JSON-LD)

Only publish facts that are true and supplied by the owner. Leave out any property whose value is still a `[TODO]`.

**Site-wide `Organization` (or `ProfessionalService`)**

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Zoryx Studios",
  "alternateName": "Zoryx",
  "slogan": "The Future, By Design.",
  "description": "A web agency that designs and builds websites and online stores for growing businesses, then helps them get customers through SEO and performance marketing.",
  "url": "https://[TODO-domain]",
  "logo": "https://[TODO-domain]/icon-512.png",
  "email": "[TODO]",
  "telephone": "[TODO]",
  "address": { "@type": "PostalAddress", "addressLocality": "[TODO]", "addressCountry": "[TODO]" },
  "sameAs": ["[TODO: LinkedIn]", "[TODO: Instagram]"],
  "areaServed": "[TODO: markets served]"
}
```

**Per page**

| Page | Schema |
|---|---|
| Home |  | `WebSite` (name, url) |
| Services |  | `Service` for each of the six services (name, description, provider) |
| FAQ block (Home, Services) | `FAQPage`, only for the questions that are visible and have final answers. Omit the audit question until it is confirmed. |
| About |  | `AboutPage`, `Person` for the founder once supplied |
| Contact |  | `ContactPage` |
| All inner pages | `BreadcrumbList` is optional |

Do **not** add `AggregateRating`, `Review`, or `Offer` with prices. There are none.

Validate with Google's Rich Results Test and Schema Markup Validator before launch.

## 5. Keywords and positioning

No keyword research has been done, and none is invented here. Natural topics from the approved copy:

- web design agency, website design and development, small business websites
- Shopify store setup, WooCommerce store setup
- SEO for small businesses
- Meta Ads and Google Ads management
- branding and visual identity
- website maintenance and support

`[TODO: add location terms once the city and markets are confirmed, for example "web design agency in [city]"]`. Local intent is often the strongest early signal for a new agency, so the location decision in [15-open-items.md](15-open-items.md) matters for SEO.

Run proper keyword research before writing any new pages or posts.

## 6. Search Console and indexing plan

1. Verify the domain (DNS) in Google Search Console and Bing Webmaster Tools.
2. Submit `sitemap.xml`.
3. Request indexing for Home and Services after launch.
4. Create a Google Business Profile once the business address or service area is confirmed `[TODO]`.
5. Add the site URL to the LinkedIn page and social profiles.

## 7. Analytics

**Tool:** `[TODO: confirm]`. Proposed: Plausible or Umami (cookieless, no consent banner in most regions). If Google Analytics is chosen, add a consent banner (`ConsentBanner` component) and load analytics only after consent.

### 7.1 Event plan

| Event | Fires when | Properties |
|---|---|---|
| `pageview` | Each route | path |
| `cta_click` | Any "Start a project" or secondary CTA is clicked | `location` (`navbar`, `hero`, `packages`, `final`, `footer`, `service-row`), `label` |
| `service_interest` | Service row arrow clicked | `service` slug |
| `package_interest` | Package button clicked | `package` |
| `intro_skipped` | User skips the intro | `time_ms` |
| `intro_completed` | Intro finishes | none |
| `form_start` | First field focused | none |
| `form_submit_success` | API returns ok | `service` |
| `form_submit_error` | Validation or server failure | `reason` |
| `outbound_click` | Email, WhatsApp, LinkedIn, Instagram link clicked | `channel` |
| `faq_open` | Accordion item opened | `question_id` |

No personal data (name, email, message) is ever sent to analytics.

### 7.2 Goals and funnel

Main conversion: `form_submit_success`.

Funnel: visit, `cta_click`, `/contact` view, `form_start`, `form_submit_success`.

### 7.3 Monitoring

- Core Web Vitals field data via Search Console and the analytics tool's vitals support.
- Uptime check on `/` and `/api/contact` health.
- Error tracking (optional, `[TODO: Sentry or equivalent]`), with personal data scrubbed.
- Form delivery alert if no enquiry has been received in an unusual window (owner decides).

## 8. Privacy notes

- The Privacy page must list: what the form collects (name, email, business name, service, budget, message), why, how long it is kept, who processes it (email provider, hosting, analytics), and how to contact the owner to delete data.
- If analytics is cookieless and no cookies are set, say so plainly.
- Legal text needs owner or lawyer review. `[TODO]`
