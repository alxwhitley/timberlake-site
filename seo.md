# Timberlake Ministries: SEO Strategy (`seo.md`)

**Status:** draft (2026-11-21), not approved by Alex
**Lane:** Proudly client (camps vertical)
**Last full pass:** none (setup draft 2026-11-21)
**Method:** `~/websites/_system/geo-core.md`. Build spec: `~/websites/_system/on-page-spec.md`. Operations: `~/websites/_system/seo/` (start at `README.md`; first-time steps in `setup.md`).

## Site card

| Field | Value |
|---|---|
| Lane | Proudly |
| Production URL | https://www.timberlakeministries.org/ `[VERIFY which build is live]` (indexable, served through Cloudflare) |
| Platform / deploy | Astro 7, Decap boilerplate, Vercel |
| Search Console property | none known |
| Business and location | Christian retreat and day-event campus: overnight retreats and camps, day events, school field trips. Location `[VERIFY]` |
| Main CTA | Get a Quote (`/rates`); call the office on mobile; tour request via `/contact` |
| Status | redesign in progress |
| Pass cadence | at launch, then monthly |

### Technical status (from code and live checks, 2026-11-21)

| Check | Status | Evidence |
|---|---|---|
| `site` / sitemap | missing | no `site`; no sitemap integration |
| Canonical | missing |  |
| Robots / indexing | check | no switch found |
| Titles and meta | partial | meta description present |
| Open Graph | missing |  |
| Schema | missing | add Organization + LodgingBusiness / EventVenue as fits |
| Hub pages | ok | `/retreats`, `/day-events`, `/field-trips`, `/rates`, `/lodging`, `/meals`, `/activities`, `/group-leaders`, `/faq` already work as compact pages |

---

## Strategy sections 0-10

Positioning doc: `PRODUCT.md` and `intake/discovery-notes.md` (callers' own words in section 4 are the buyer language bank). Fill sections 0-10 from `~/websites/_system/seo-template.md` during setup (`setup.md` section 4). Until then this file carries only the site card, targets marked `to verify`, and the log.


---

## 11. Search Console

No property yet. At launch Alex (or the owner) adds `sc-domain:timberlakeministries.org` and grants the service account Restricted access (`search-console.md` 1). Before launch, pull the old site's URL list (its `/sitemap.xml`) so every old URL gets a 301.

## 12. Targeted keywords

Candidates only. Nothing here is verified unless the Evidence column cites Search Console or a SERP read. Method: `~/websites/_system/seo/compact-keywords.md`.

| Phrase | Intent | Target page | Status | Evidence | Position (date) |
|---|---|---|---|---|---|
| church retreat center [region] nc | buying | /retreats | to verify | none; region needed |  |
| youth retreat venue nc | buying | /retreats | to verify | none |  |
| school field trip [county] nc | buying | /field-trips | to verify | none |  |
| team building venue [area] | buying | /day-events | to verify | none |  |
| retreat center rates | buying | /rates | to verify | none |  |

## Gaps to fix (ranked)

1. Confirm the production domain and location.
2. Set `site`, add sitemap, canonical, OG, schema.
3. Use the callers' words (intake section 4) in titles and H1s of the booking-path pages.
4. Pull the current site's URLs and map 301s at launch.

## Open decisions

| Decision | Blocks | Owner |
|---|---|---|
| Production domain and location wording | titles, local | Alex / Jeremy and Erin |

## 13. Monitoring log

Appended by the recurring pass (`~/websites/_system/seo/monitoring.md`), one line each, newest at the bottom.

- 2026-11-21 · pass: setup draft · redesign; no GSC property. No changes made.

## Local launch preparation (2026-11-21)

- The working production-origin assumption is `https://www.timberlakeministries.org`. Confirm domain ownership, canonical host and Vercel domain configuration at cutover.
- Astro generates canonical, Open Graph and Organization metadata on the 15 public pages, plus `/sitemap.xml` and `/robots.txt`. Preview builds include noindex and disallow crawling. Production builds enable indexing when Vercel sets `VERCEL_ENV=production`.
- The current public sitemap contained 38 URLs. All are retained or mapped in `vercel.json`; older event, mission, news and archived media paths go to their closest available sections. Recheck with Search Console before cutover, including any indexed URLs absent from that sitemap.
- The published overnight online form and PDF disagree on rate. The approved discovery and agreement also disagree on sleeping capacity. Resolve both before indexing.
- Search Console property, sitemap submission, Decap login, Vercel host routing and production crawl checks need the authorized release environment. Contact submissions currently prepare an email draft. The local contact form requires a permanent delivery decision.
- The technical status table above records the pre-work baseline.
- 2026-12-08: every `*.vercel.app` host sends `X-Robots-Tag: noindex, nofollow` (`vercel.json`), because the preview runs as Vercel production. The real domain is unaffected; check it has no such header at cutover.
