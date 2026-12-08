# Timberlake Ministries — plan

## Now

- **Current Priority:** Check the homepage premium pass on the preview while client answers and photo rights are pending.
- **Next Action:** Re-run `/impeccable critique` on the homepage. Get a logo file for the favicon (none exists) and a larger hero original. Ask Erin whether the campus sleeps 336 or 400+, to confirm the 25 minimum and $10 team building, and swap in a Web3Forms key for the office email before launch.

## Recent

### [Tuesday Dec 8, 2026 · 12:55 PM] — Code
- **Did:** Homepage optimize pass (responsive image sizes on the page and menu, sharper rock wall and canoe photos, body font preload; body images 2.2 MB to 0.9 MB on phone, 2.5 MB to 2.0 MB on desktop). Then a polish pass: one arrow link style, orange kept for Get a Quote, clickable visit cards, a visible chosen state and focus ring in the activity list, 44 px touch targets. Committed and pushed to the preview (WORK).
- **Decided:** No meal clock (built in the bolder pass, then removed): Alex prefers the open space under "How a stay works" so the eye rests on the steps. Green closing, big campus numbers and green footer were not picked.
- **Blocked:** Hero is still soft on large and retina screens (source is 1800 px, phone crop 700 px); needs a larger original.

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

### [Tuesday Dec 1, 2026 · 5:00 PM] — Code
- **Did:** New homepage H1 "Be with your group. We'll handle the rest." and a StoryBrand intro, the free time band now shows the high ropes photo with a bottom fade, and the lake and pavilion hero returned with a portrait phone crop. Red canoes moved to Field Trips, the gym to "The run of the campus" and the life-jacket canoes to Activities Lake. Commits `63da987`, `5625647`, `716f760`, `8e39616`, pushed and live (WORK).
- **Decided:** Hero rule: the subject must stay whole on a full-height phone screen, so the hero needs a compact, centered subject (red canoes failed). The H1 is settled, no longer provisional.
- **Blocked:** Dutton High-Res files and license, Our Story and the social share image still reuse the hero photo (left as is, Alex to decide).

### [Tuesday Dec 1, 2026 · 3:54 PM] — Code
- **Did:** Landed the homepage typeset pass (type tokens, 46ch measure, Scripture quote), a full-screen hero with a clear header that turns white on scroll, unified dropdown menus that close on mouse leave, removed the closing Call button, then reviewed Pitstop's Drive and placed five photos (homepage cards, Day Events, Contact, Activities, Retreats). Commits `383aed8`, `fbfe3fe`, `14f9d75`, pushed and live at timberlake.vercel.app (WORK).
- **Decided:** Client photo originals live in the proudlysites.com Drive at `Proudly Sites/Clients/Timberlake/Photos/` (148 files uploaded); the repo keeps only web copies and `assets.md` records provenance.
- **Blocked:** Photo licenses and student releases (Dutton, Pitstop), Pitstop raw originals for five text-covered posts, laser tag and founders photos.

