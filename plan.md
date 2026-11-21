# Timberlake Ministries — plan

## Now

- **Current Priority:** Local site review with the approved desktop and mobile navigation.
- **Next Action:** Gather remaining site feedback. Hold pushes and deployment pending release approval.

## Recent

### [Sat Nov 21, 2026 · 2:04 PM] — Code
- **Did:** Recorded Alex’s approval of the photo navigation for the local review build (WORK).
- **Files:** `plan.md` records the navigation approval.

### [Sat Nov 21, 2026 · 1:58 PM] — Code
- **Did:** Built and checked the mobile photo rows, Campus descriptions and exclusive accordion on phones and tablet. The 15-page build passed (WORK).
- **Files:** `src/data/navigation.ts` holds the three descriptions.
  - `src/components/SiteHeader.astro` associates each caption and description with its destination.
  - `src/styles/global.css` sets the row layout, dividers and disclosure alignment.
  - `plan.md` records the local review checkpoint.

### [Sat Nov 21, 2026 · 1:56 PM] — Code
- **Did:** Moved Call into the expanded mobile menu, added an accessible hamburger and close icon, and verified both states and the full build (WORK).
- **Files:** `src/components/SiteHeader.astro` supplies the icon and revised phone link placement.
  - `src/styles/global.css` sizes the control and contact row.
  - `DESIGN.md` records the updated mobile header direction.
  - `plan.md` records the review checkpoint.

### [Sat Nov 21, 2026 · 1:53 PM] — Code
- **Did:** Added real photos to the two visit-planning menus and verified desktop panels, mobile thumbnails, keyboard navigation and destination links at four viewport widths (WORK).
- **Decided:** Booked Groups and About keep their compact link lists. The photo menu is a local review version.
- **Files:** `src/components/SiteHeader.astro` renders and operates the menus.
  - `src/data/navigation.ts` maps the six destinations to their photos.
  - `src/styles/global.css` styles desktop panels and mobile rows.
  - `plan.md` records the local review checkpoint.

### [Sat Nov 21, 2026 · 1:45 PM] — Code
- **Did:** Built the 13 remaining pages with editable copy, six matched facilities photos, working navigation, live estimates, office inquiries, hosted forms and a one-page printable handout. Verified the production build at 1440, 390 and 320 pixels (WORK).
- **Decided:** Alex delegated all remaining copy and layout decisions for consolidated local review. The estimate uses online agreement terms, with office pricing for Day Events. Contact prepares a visitor-sent email and also links to the existing ministry web form during preview.
- **Blocked:** Release requires separate authorization. The online overnight agreement lists $75 per person per night and its PDF lists $65. Both agreements list 336 sleeping spaces versus 400+ in discovery Q14. Confirm current rates, capacity, and the permanent web contact form before launch.
