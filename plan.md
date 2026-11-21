# Timberlake Ministries — plan

## Now

- **Current Priority:** Review the full-screen mobile homepage hero locally.
- **Next Action:** Incorporate site feedback. Hold pushes and deployment.

## Recent

### [Sat Nov 21, 2026 · 2:06 PM] — Code
- **Did:** Expanded the homepage hero to fill the mobile viewport beneath navigation and verified three phone sizes and the build (WORK).
- **Files:** `src/styles/home.css` adjusts the mobile hero height. `plan.md` records the review checkpoint.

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
