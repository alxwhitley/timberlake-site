# Timberlake Ministries — plan

## Now

- **Current Priority:** Resolve launch content and functionality gaps from the original-site comparison, now including photo rights for the Dutton set.
- **Next Action:** Confirm current rates, sleeping capacity, contact delivery, Dutton web license and student photo releases, and which legacy forms, missions, sponsors and galleries to retain. Hold pushes and deployment.

## Recent

### [Tue Dec 1, 2026 · 11:11 AM] — Code
- **Did:** Downloaded and cataloged 115 Dutton Film + Photo images, placed 13 on Field Trips, Activities, Meals, Lodging and the homepage activity list, rebuilt homepage "What's included" as photo tiles and made the free time section a full-width canoe photo with shorter copy. Committed as `c21f331` on main, not pushed (WORK).
- **Decided:** "How a stay works" stays text only. Zipline is fall DSCF0278 and the Vomit Comet is DSCF0287. Green-house photos wait until the building is identified.
- **Blocked:** Photo web license and credit from Dutton, student photo releases, a laser tag photo and the green lake house identity are unconfirmed. High-Res file needed for the free time photo before launch.

### [Mon Nov 23, 2026 · 10:21 AM] — Code
- **Planned:** Review original-site differences before release, including the missing Timber Treats payment link, missions, sponsors and legacy galleries and forms (PLAN).
- **Blocked:** Current overnight price, capacity and contact delivery remain unconfirmed. The old `/rental-agreement` shortcut needs a redirect. Production verification needs release authorization.

### [Sat Nov 21, 2026 · 2:45 PM] — Code
- **Did:** Prepared canonical, social and Organization metadata, sitemap, preview indexing protection and redirects covering 38 old sitemap URLs. Verified production and preview builds locally (WORK).
- **Decided:** Used the existing www domain as the provisional production origin. Legacy event and archive URLs lead to the closest remaining sections.
- **Files:** `astro.config.mjs`, `vercel.json`, `src/layouts/Layout.astro`, `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts`, `public/admin/index.html`, `seo.md` and `plan.md`.

### [Sat Nov 21, 2026 · 2:10 PM] — Code
- **Did:** Audited 15 routes at five widths and fixed homepage animation overflow, mobile footer targets and invalid quote handoff. Build and navigation checks passed (WORK).
- **Decided:** Existing agreement discrepancies and email-draft contact delivery remain release review items.
- **Files:** `src/styles/home.css`, `src/styles/global.css`, `src/components/Estimate.astro` and `plan.md`.

### [Sat Nov 21, 2026 · 2:08 PM] — Code
- **Did:** Added a gentle lake opening and brief menu, button and arrow feedback, with reduced-motion support. Verified desktop, mobile and build (WORK).
- **Files:** `src/styles/home.css` animates the lake. `src/styles/global.css` supplies interaction feedback. `plan.md` records review.
