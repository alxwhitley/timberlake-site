# Site structure — Timberlake Ministries

> **STATUS: v3 — sitemap + nav APPROVED by Alex (2026-11-21). Gate S closed** together
> with `pages/home-copy.md` v1. Built from `intake/discovery-notes.md` (client answers, Q#), an
> inventory of the old site (`ANTI-REFERENCE.md`), and a comparison of three regional
> camp/retreat sites (Shocco Springs AL, Twin Lakes MS, Lake Forest Ranch MS).
> Follow-ups to the client aren't possible. Anything marked **[Assumption]** is
> Alex's call, not a client statement.

## Business goals the structure serves

1. **Fill 400+ beds with overnight groups.** Large or multiple groups keep the lights
   on, and small churches stay welcome (Q14).
2. **Grow day bookings:** banquets, business and team-building days, field trips (Q4).
3. **Cut phone back-and-forth.** Cost first, then what's included (Q11). Meal times
   cause the most confusion (Q13).
4. **Get the rules to the whole group,** not just the leader (Q4, Q13).
5. **Leave room to grow:** lake houses, Frazier's chapel, activities buildings,
   weddings, reunions, public memberships (Q4, Q5).

Most visitors arrive by word of mouth (Q16), already half-trusting Timberlake. The
site's job is to confirm the choice fast: *Is this for a group like mine? What's
there? What does it cost? How do I book?* The navigation follows those questions in
that order.

## Organizing idea

Timberlake is a **venue with a staffed kitchen and staffed activities**. Groups bring
their own leaders and program (Q8, Q9). Visit types are named for what the visitor
is planning, not the contract name. The three types match the old site's three rental
agreements and are the booking calculator's three rental types:

| Visitor-facing name | Contract / calculator type | Who books |
|---|---|---|
| Retreats & Camps | Overnight Group Rental | Youth and children's pastors, church leaders |
| Day Events | Day Use Rental | Church leaders, businesses |
| School Field Trips | School Field Trip Rental | Teachers |

"Retreats & Camps" is accurate as long as the page says plainly that the group runs
its own program. Timberlake hosts the camp. It doesn't run it.

## Sitemap

### Bring Your Group
- `/retreats` — **Retreats & Camps.** One or more nights. Fits church retreats, D-Now,
  camp weeks and sports camps that a group runs itself, adult, men's, women's and
  marriage retreats, and extended field trips. Includes lodging, a meeting space,
  3 meals a day, and access to the arcade, gym, playground and lake. Add-ons:
  adventure course, team building, laser tag. Leader and speaker rooms in Cedar Hill.
  Groups of 10 to 400+. Starting price → quote.
- `/day-events` — **Day Events.** One day. Banquets, church family days, Sunday
  school trips, business meetings and team-building days. Choose a meeting space and
  activities; meals optional. Starting price → quote.
- `/field-trips` — **School Field Trips.** Written for teachers. Adventure course,
  staff-led games and team building, gym and arcade, pool, playground and lake,
  optional meal, Timber Treats. Starting price → quote.

### The Campus
- `/lodging` — **Lodging & Meeting Spaces.** Cabins, Retreat Center, Cedar Hill
  hotel-style rooms, other buildings, meeting spaces. Campus facts: 400+ beds,
  ~420 acres, 50-acre lake. Photo gallery (replaces the old Media page). Short
  "Coming soon" note for the lake houses, Frazier's chapel and the activities
  buildings, with no dates. "Schedule a tour" link.
- `/activities` — **Activities.** Every activity labeled **staff-run** (adventure
  course: high and low ropes, zipline, rock wall, vomit comet; team building and
  group games; laser tag; lifeguarded saltwater pool) or **group-supervised** (lake
  with canoes, kayaks and fishing; gymnasium; arcade; playground and field games).
  Timber Treats snack shop as a section.
- `/meals` — **Meals.** Three home-style meals a day, cooked on-site by Timberlake's
  cook team from their own menu. Fixed times: 8am / 12pm / 6pm. Special dietary needs
  welcome. Dining hall. Food is what repeat groups praise first (Q3), and meal times
  are the top phone confusion (Q13).

### Rates
- `/rates` — **Rates.** The primary CTA target. Starting rates for each of the three
  visit types, what's included in each, and the real-time quote calculator.

### Booked Groups
- `/group-leaders` — **Group Leader Guide.** Rules every group member needs: meal
  times, no swimming in the lake, no tape on walls, adult-to-child ratio and
  supervision, no ATVs or golf carts, Wi-Fi is leaders-only. Plus what to bring and
  arrival/departure. Ends with a **printable "Share this with your group" version**.
  Answers Q4 and Q13.
- `/forms` — **Forms.** Rental agreements (Overnight, Day Use, Field Trip), Ropes
  Course Release, Health History, Liability Release, Gym Use Agreement, Group Balance
  Payment.
- `/faq` — **FAQ.** The old FAQ, carried over and updated (Wi-Fi, vehicles, acreage,
  ice, meal times, weddings and reunions: "not yet, coming with the lake houses"),
  plus new entries from discovery.

### About
- `/about` — **Our Story.** Jeremy & Erin Burns, former youth leaders who bought the
  land in 2002. The small-church heart (Q14), the mission, faith framing
  (Ephesians 3:20–21), staff, board.
- `/thank-you` — **Request received.** Shown after a quote request. Not in nav, not indexed.
- `/contact` — **Contact & Tours.** Phone (primary), email, physical and mailing
  addresses, directions, contact form. Tours are booked here: request a day and time.

### Footer only
- `/work-with-us` — **Work With Us.** Seasonal and as-needed jobs (lifeguard,
  adventure course staff, kitchen).
- `/give` — **Give.** The donation form.

**Total: 15 pages** (home + 14). The quote allows up to 25.

## Navigation

Primary nav, in order:

1. **Bring Your Group** ▾ — Retreats & Camps `/retreats` · Day Events `/day-events` ·
   School Field Trips `/field-trips`
2. **The Campus** ▾ — Lodging & Meeting Spaces `/lodging` · Activities `/activities` ·
   Meals `/meals`
3. **Rates** — `/rates` (plain link, no dropdown)
4. **Booked Groups** ▾ — Group Leader Guide `/group-leaders` · Forms `/forms` ·
   FAQ `/faq`
5. **About** ▾ — Our Story `/about` · Contact & Tours `/contact`

Dropdown parents have **no landing pages**. They only open menus. On mobile, each one
expands in place.

**Primary CTA:** **Get a Quote** → `/rates`. A button, visually separate from the nav
items. Repeated in the hero and the final homepage section.

**Secondary CTA:** **Call (205) 662-8798** as a tappable `tel:` link. It's in the
header on mobile and in the hero on mobile. Bookers are pastors and teachers who phone
(Q15).

**Tertiary:** "Schedule a tour" → `/contact`. Used on `/lodging` and the homepage campus section,
not in the final homepage section (Alex, 2026-12-08) or the header.

**Intentionally not in the nav:**
- Work With Us, Give → footer only. They don't serve the booking visitor.
- News → dropped. The old page is empty, and there's no repeatable content to feed it.
- Timber Treats → a section of `/activities`.
- Media → folded into `/lodging` as a gallery.

**Growth slot:** when the lake houses open, add a 4th item under **Bring Your Group**
(e.g. "Lake Houses & Private Events" for weddings, reunions and birthdays). No
redesign needed.

## Footer

- **Column 1 — Bring Your Group:** Retreats & Camps, Day Events, School Field Trips,
  Rates
- **Column 2 — Booked Groups:** Group Leader Guide, Forms, FAQ
- **Column 3 — Timberlake:** Our Story, Lodging & Meeting Spaces, Activities, Meals,
  Contact & Tours, Work With Us, Give
- **NAP:** Timberlake Ministries · 596 Leonard Road, Millport, AL 35576 · Mailing:
  P.O. Box 466, Millport, AL 35576 · (205) 662-8798 (tap to call) · email (from the
  contact page)
- Social links (Instagram confirmed exists; others TBD) · © line · 501(c)(3)
  nonprofit note

## Homepage section order (reference; copy goes in `pages/home-copy.md`)

1. **Hero.** What Timberlake is and who it's for. Millport, AL. Groups of 10 to 400+.
   Primary CTA "Get a Quote", plus phone on mobile. Real campus photo or b-roll, not
   the logo over a photo (ANTI-REFERENCE).
2. **Choose your visit.** Three cards: Retreats & Camps / Day Events / School Field
   Trips, each with a one-line fit and a starting price once rates are known. The
   homepage door to each visit type, so nobody depends on the dropdown.
3. **What's included.** Lodging, a meeting space, 3 home-style meals a day cooked
   on-site, private rooms for leaders and speakers, campus access. Answers Q11's
   second question.
4. **How a stay works.** The venue model in three steps: you bring your people and
   your program, we cook, clean, and run the adventure course and team building, and
   your leaders handle the rest. Meal times stated here.
5. **Activities.** Staff-run highlights (zipline, ropes, rock wall, laser tag, team
   building) and on-your-own options (lake, pool, gym, arcade) → `/activities`.
6. **Make it more than free time.** Q7's belief: shared experiences, adults engaged
   with the youth. Points to team building and the Group Leader Guide. This is the
   differentiator section.
7. **Campus preview.** Strong images, 400+ beds, ~420 acres, 50-acre lake →
   `/lodging`.
8. **Built for the small church.** The founding story in brief (Q14), with
   Ephesians 3:20–21 as faith framing → `/about`.
9. **Testimonial.** Only if a real quote is sourced (see open items). Otherwise omit;
   never invent one.
10. **Final CTA.** Get a Quote, with "or call / schedule a tour" beside it.

## Repeatable content

**None.** No blog, news, events, or team collection is needed. News is dropped.
Staff are two named people, written as fixed copy on `/about`. Keep all copy in
`pages/*-copy.md` and plain Astro routes. Do not scaffold empty collections. Decap
stays limited to the boilerplate's announcements and settings.

## Assumptions (Alex's calls, no client follow-up possible)

- **[Assumption]** Q8 grid: Summer Camp, D-Now, Sports Camps, and Church / Adult /
  Marriage Retreats all go under **Retreats & Camps**. Field Trips → **School Field
  Trips**. Day Use Rentals and Corporate Meetings → **Day Events** (or Retreats &
  Camps if they stay overnight). Based on Q8, Q9, Q10, and the old Overnight page,
  which lists "summer camp, retreat, extended field trip, sports camp, D-now."
- **[Assumption]** Visit-type labels ("Retreats & Camps", "Day Events") use the
  visitor's words, not the contract names. Q12 gave no caller phrases. The choice is
  based on comparable regional sites and search terms.
- **[Assumption]** The primary CTA is "Get a Quote", not "Book a Tour." Cost is the
  first question (Q11). Tours exist (old contact page) but stay secondary.
- **[Assumption]** The Group Leader Guide and Meals pages are new. The client didn't
  ask for them, but they answer the client's stated #1 problem (Q13) and the #1
  praise point (Q3).

## Open items

- **Rates.** Prices live inside the old rental agreement forms. Needed for `/rates`,
  the calculator, and the homepage cards. Source: the client's current Overnight /
  Day Use / Field Trip agreements.
- **Calculator rate tiers.** The three visit types above are assumed to be the
  calculator's three types. Confirm against the agreements (closes the PRE-0 blocker).
- **Clean-up fee.** Under consideration (Q17). Until it's decided, copy says
  "all-inclusive" only where it's true and never "no hidden fees."
- **Capacity breakdown.** "Over 400" (Q14) is the headline number. The old facilities
  page lists Cabins 12 × 10 = 120, Retreat Center 80, Cedar Hill 4 rooms; the
  remaining buildings weren't captured. Pull the full facilities page before writing
  `/lodging`.
- ~~Founding year~~ — **2002**, decided by Alex 2026-11-21. Don't use "since 2007."
- **Testimonials.** None on file. Leave the section out until real quotes exist.
- **Laser tag.** In the discovery answers (Q2, Q8, Q9) but not on the old Activities
  page. Add it with no detail beyond "staff-run."
- **Email address.** On the old contact page (hidden by email protection). Copy it
  into the footer when building.
- **Coming-soon facilities** (lake houses, Frazier's chapel, activities buildings,
  public fishing and gym memberships). Mention only. No pages until they open.
- **Redirects.** Map the old URLs to new ones at launch: `/dates-and-rates` →
  `/retreats`, `/day-use-rental` → `/day-events`, `/field-trips` → `/field-trips`,
  `/facilities` → `/lodging`, `/activities` → `/activities`, `/learn/faqs-` → `/faq`,
  `/forms` → `/forms`, `/learn/history` + `/learn/who-we-are` → `/about`,
  `/learn/dairy-bar-and-snack-shop` → `/activities`, `/learn/media` → `/lodging`,
  `/learn/work-with-us` → `/work-with-us`, `/news` → `/`, `/contact` → `/contact`.
