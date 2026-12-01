# Timberlake Ministries — plan

## Now

- **Current Priority:** Finish the homepage critique fixes (optimize, bolder, polish) while launch content gaps wait on the client: rates, sleeping capacity, contact delivery, and photo rights from Dutton and Pitstop.
- **Next Action:** Run `/impeccable optimize` on the homepage. In parallel, ask Dutton for High-Res files of F0495 (free time band) and the other web-size photos with the license request, send the Pitstop originals request (`content-inbox/pitstop-originals-request/`), and ask the client to confirm photo licenses, student releases, the Barracks name for `cabins-row`, and which building the hotel-style room (Drive #68) is.

## Recent

### [Tuesday Dec 1, 2026 · 5:00 PM] — Code
- **Did:** New homepage H1 "Be with your group. We'll handle the rest." and a StoryBrand intro, the free time band now shows the high ropes photo with a bottom fade, and the lake and pavilion hero returned with a portrait phone crop. Red canoes moved to Field Trips, the gym to "The run of the campus" and the life-jacket canoes to Activities Lake. Commits `63da987`, `5625647`, `716f760`, `8e39616`, pushed and live (WORK).
- **Decided:** Hero rule: the subject must stay whole on a full-height phone screen, so the hero needs a compact, centered subject (red canoes failed). The H1 is settled, no longer provisional.
- **Blocked:** Dutton High-Res files and license, Our Story and the social share image still reuse the hero photo (left as is, Alex to decide).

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
