# Timberlake Ministries — plan

## Now

- **Current Priority:** Finish the homepage critique fixes (optimize, bolder, polish) while launch content gaps wait on the client: rates, sleeping capacity, contact delivery, and photo rights from Dutton and Pitstop.
- **Next Action:** Run `/impeccable optimize` on the homepage. In parallel, send the Pitstop originals request (`content-inbox/pitstop-originals-request/`) and ask the client to confirm photo licenses, student releases, the Barracks name for `cabins-row`, and which building the hotel-style room (Drive #68) is.

## Recent

### [Tuesday Dec 1, 2026 · 3:54 PM] — Code
- **Did:** Landed the homepage typeset pass (type tokens, 46ch measure, Scripture quote), a full-screen hero with a clear header that turns white on scroll, unified dropdown menus that close on mouse leave, removed the closing Call button, then reviewed Pitstop's Drive and placed five photos (homepage cards, Day Events, Contact, Activities, Retreats). Commits `383aed8`, `fbfe3fe`, `14f9d75`, pushed and live at timberlake.vercel.app (WORK).
- **Decided:** Client photo originals live in the proudlysites.com Drive at `Proudly Sites/Clients/Timberlake/Photos/` (148 files uploaded); the repo keeps only web copies and `assets.md` records provenance.
- **Blocked:** Photo licenses and student releases (Dutton, Pitstop), Pitstop raw originals for five text-covered posts, laser tag and founders photos.

### [Tue Dec 1, 2026 · 2:30 PM] — Code
- **Did:** Ran an Impeccable critique of the homepage on Fable (25/36, three P1 and two P2 issues, snapshot in `.impeccable/critique/`) and landed the approved layout pass: ruled visit cards with the name above the photo, "What's included" as four tall 3:4 photos, stacked welcome band, varied section spacing and 4 px photo corners site-wide. Committed as `cae9767` on main, not pushed (WORK).
- **Decided:** Fix order is layout, typeset, optimize, bolder, polish. Photo corners are 4 px and "What's included" keeps large photos; Alex rejected small thumbnails in a ruled list. DESIGN.md records both.
- **Blocked:** The "A meeting space" photo (`group-gathering.webp`, 640 px) is too small for the tall crop and repeats the Day Events card. Choosing replacements waits on the Dutton license. Inner pages were not checked with the new photo corners.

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
