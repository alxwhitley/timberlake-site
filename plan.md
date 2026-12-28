# Timberlake Ministries — plan

## Now

- **Current Priority:** Get the site launch-ready without waiting on Erin and Jeremy's open items; target third or fourth week of January.
- **Next Action:** Alex gets a Web3Forms key for officetimberlake@gmail.com into Vercel, and gets Cloudflare access for timberlakeministries.org (mail is on Zoho; leave MX alone).

## Recent

### [Monday Dec 28, 2026 · 3:45 PM] — Code
- **Did:** Launch-readiness pass: cleared most dependency alerts (lockfile only), removed the two "coming soon" boxes, confirmed all old-site sitemap URLs resolve on the preview (WORK, pushed to the preview).
- **Decided:** Open client items do not block launch; the site hides what is missing.
- **Blocked:** Office form key and domain access; 5 alerts left in Astro's build tooling with no non-breaking fix.

### [Monday Dec 28, 2026 · 11:09 AM] — Code
- **Did:** Placed Erin's categorized photos; split Lodging into bunk and hotel style; added the thank-you page, short quote form, front-gate section, Wi-Fi and hours copy (pushed to the preview as d2143c0; build and 8 tests pass) (WORK).
- **Decided:** No map pin until the front gate is confirmed; thank-you email runs through `api/quote.js` once Resend and `QUOTE_TO_EMAIL` are set, Web3Forms until then.
- **Blocked:** Quote inbox, Resend sender, gate pin, Barracks photos, couple photo, meeting room names, Timber Treats name, service-animal policy.

### [Tuesday Dec 15, 2026 · 1:58 PM] - Code
- **Did:** Turned the Dec 11 walkthrough call into a follow-up email of nine client to-dos, edited with Alex, saved as a Gmail draft to Erin from alex@proudlysites.com (not sent); copy in `intake/2026-12-15-walkthrough-followup-email.md`.
- **Decided:** Short quote request first, longer rental agreement after Timberlake confirms; next-business-day reply promise; launch target third or fourth week of January.
- **Blocked:** Interior photos, meeting room list, new Timber Treats name, couple photo for About, deposit terms confirmation, and the main pricing contact.

### [December 11, 2026] — Preview
- **Did:** Published the Day Events photo edge correction, full-frame homepage campus gallery, and quote date field fix (`0272d1a`). Verified the gallery and all three visit-type date controls on the preview.
- **Confirmed:** Alex has photo permission.

### [Tuesday Dec 8, 2026 · 2:38 PM] — Code
- **Did:** Homepage premium pass, live on the preview (`8cf9aca`, `ec26f54`): responsive images and two sharper photos (phone body images 2.2 MB to 0.9 MB), one arrow link style with orange only for Get a Quote, clickable visit cards, 44 px touch targets, and hand-drawn marks that draw in on scroll site-wide (WORK).
- **Decided:** Keep open white space as an eye rest (meal clock built, then removed); marks drawing in is the one authored motion, with no scroll reveals, parallax, counters or hover zoom.
- **Blocked:** Hero soft on large screens until a larger lake original arrives; no logo file for a favicon.

### [Tuesday Dec 8, 2026 · 12:30 PM] — Code
- **Did:** Shipped the quote form and contact sending (Web3Forms, one real test received), noindex on vercel.app, two choices at most in closing sections, and hand-drawn marks on all 15 pages; pushed through `c5a5381` and live (WORK).
- **Decided:** Web3Forms; a section offers two actions at most; every page carries one or two marks (rules in `DESIGN.md`).
- **Blocked:** Office form key before launch. Agreement says 336 beds, site says 400+. Still open from Nov 23: `/rental-agreement` redirect and Timber Treats payment link. Photo licenses and releases (Dutton, Pitstop).

### [Monday Dec 7, 2026 · 5:55 PM] — Client answer (logged by Grok Bot)
- **Erin's answer (email Dec 7, 10:48 AM ET, reply to Alex's Dec 3 "A few questions about Timberlake lodging and rates"), for the quote form:**
  - Rates confirmed: $75 per person per night (standard lodging included), plus $60 per hotel room per night. The $60 rate covers Elliot's Ridge, the Speaker Cabins and the Cedar Hill hotel rooms.
  - Lodging is assigned by group size and availability; groups do not pick a specific cabin, Tree House or Retreat Center.
  - Extra space to spread out costs extra, with no set rate: the group calls and Timberlake prices it based on what they want and what's available.
  - Lake Houses are not ready: Jeremy has projects to finish, and the rental agreement paperwork and rate are not set. Do not list them as bookable or priced.
  - A baseline quote needs only head count and dates. If they already know they want hotel rooms or activities (swimming, ropes course, laser tag, etc.), those can be included in the quote.
- **Next:** Build the quote form around head count plus dates, with optional hotel rooms and activities, an estimate at $75/person/night + $60/hotel room/night, a "call us for extra space" note, and wording that Timberlake confirms availability and the final price. The overnight price question from Nov 23 is now answered; sleeping capacity and contact delivery are still open.
