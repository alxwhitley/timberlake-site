---
target: homepage
total_score: 25
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 3
timestamp: 2026-12-01T16-43-41Z
slug: src-pages-index-astro
---
Method: dual-agent (A: design-director review · B: detector and live-page measurement), both on Fable, run in isolation.

# Homepage critique: Timberlake

## Design health score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | A clicked activity in the explorer shows no selected state |
| 2 | Match with the real world | 3 | Plain copy; "D-Now" and "Vomit comet" unexplained for a teacher |
| 3 | User control and freedom | 3 | Header isn't sticky, so the quote button scrolls away on a 6,000 px page |
| 4 | Consistency and standards | 2 | Four link styles, three arrow glyphs, mobile H2 larger than H1 |
| 5 | Error prevention | 3 | Card photos look clickable but aren't; "Laser tag" row looks broken |
| 6 | Recognition over recall | 3 | Meal times are buried in a sentence |
| 7 | Flexibility and efficiency | n/a | One-visit marketing page |
| 8 | Aesthetic and minimalist design | 2 | Uncluttered but repetitive: seven like cards, repeated photos, uniform rhythm |
| 9 | Error recovery | 3 | Nothing on the page can fail |
| 10 | Help and documentation | 3 | Phone, guide and FAQ reachable |
| **Total** | | **25/36** | **Acceptable, one point short of Good** |

## Design specificity verdict

The words and the hero are Timberlake's; the layout system is not. Swap the photos and copy and this could be any camp, wedding barn or conference center. The page repeats one recipe: left-aligned heading, a row of rounded photos, caption, link, hairline.

Tells that read as generated:
- Seven identical cards in a row: three visit cards (`.visits`), then four "What's included" tiles (`.include-grid`) directly below with the same shape and radius.
- Uniform rhythm: every `.slab` has 64.8 px padding top and bottom at 1440 (global.css:349), each closed by the same 1 px rule.
- One radius on everything: 16 px on all 17 photos.
- Pasted-on marks: the "pen" underline is a CSS ellipse border (home.css:101-112) and the closing arrow is a 3.1rem two-segment bezier (index.astro:91).
- Repeated photos: `group-gathering.webp` is used three times; the same wood-panelled hall appears four times.
- Timid type scale: H1 56.2 px against 48 px H2 on desktop.

Detector: 3 CLI findings, 6 in-page; only line-length is real.
- Real: body paragraphs run 86 to 94 characters per line (`.intro p` 93, `.campus p` 94, `.story p` 90, `.last p` 91, `#how` steps 88). Global `p` max-width resolves to about 775 px; `.intro p` 74ch resolves to 983 px.
- False positives: 3 `broken-image` flags (InteriorHero.astro:9, PhotoBand.astro:13, SiteHeader.astro:23; src comes from `campusPhoto()` spread), 2 low-contrast flags on `.free-time` (text sits on a photo, measured 6.07:1 minimum), 1 glow flag on the `.dropdown.photo-menu` shadow (global.css:285).
- Real residue: desktop `.free-time` has no fallback background, so white text is on white if `free-time-canoes.webp` fails.

## Overall impression

Honest and uncluttered, with a strong hero and copy well above template grade. It reads less than premium because the photography is uneven and often soft, and the layout never changes shape. Biggest opportunity: fewer, better photos used larger, with practical sections designed as something other than cards.

## What's working

1. The hero: real lake, readable headline (contrast 7.09:1 minimum desktop, 5.32 mobile), quote button in the first screen on desktop.
2. The copy: "Those times don't move", "Run by our staff / On your own", "Don't plan a weekend of free time". No invented stats, no eyebrow on every section.
3. The engineering: `<details>` menus with Escape handling, mobile accordion for the explorer, strong button focus rings, no horizontal overflow at 375, no console errors.

## Priority issues

**[P1] Photography is inconsistent, repeated and under-resolved**
- Why: a youth pastor decides on "can I picture my kids here, and is this place looked after?"
- Evidence: `climbing-wall.webp` 320x480 rendered 401x243 (2.5x upscale at DPR 2; Field Trips card, menu, explorer). `lake-pavilion-mobile.webp` 900x601 landscape covering 384x766 portrait (2.55x). `group-gathering.webp` 640 px at 401. Desktop hero 1800 px for 2880 device px. Dutton set muted and consistent; older images ungraded. Bunk room, dining hall, arcade, gym show no people. No `srcset`/`sizes`; raw `/@fs/` imports, not `astro:assets`.
- Fix: re-export at 2x largest rendered box (hero 2880 wide, mobile hero at least 1125x2240 portrait, cards 900+, explorer stage 1400+). Replace climbing-wall. Each photo once per page. One grade for non-Dutton images (saturation down 10-15%, neutralise fluorescent cast). Prefer frames with people.
- Suggested command: /impeccable optimize, plus photo selection from the Dutton set.

**[P1] Seven identical cards and a uniform section rhythm**
- Why: sameness makes people skim; School Field Trips becomes "card three of seven".
- Fix: make "What's included" a different shape (ruled four-row list with 96-120 px square thumbs, or 3:4 portrait tiles). Add the fine rules DESIGN.md asks for on the visit cards (1 px rgba(255,255,255,.25) top rule). Vary section padding: about 3.5rem practical, clamp(4rem,9vw,8rem) place and story. Drop `.slab` border-bottom on half the sections.
- Suggested command: /impeccable layout

**[P1] Type hierarchy is timid, and inverted on mobile**
- Why: the headline is the promise. At 375 the H1 is 31.2 px under 32 px H2s (global.css:562 vs :72).
- Evidence: 16 distinct sizes on desktop, nine between 16 and 22.4 px. Explorer arrows render in system-ui (ActivityExplorer.astro:45, 78). `letter-spacing: -.025em` on all Windsor sizes (global.css:63).
- Fix: H1 clamp(2.6rem, 6.2vw, 5.5rem) desktop, clamp(2.4rem, 10.5vw, 3.2rem) mobile. H2 clamp(1.75rem, 3vw, 2.75rem). H3 1.5-1.75rem. Tracking -.03em at 48 px and up, -.015em H2, 0 at 24 px and below. Cap `.intro p` at 58ch, `.story p` / `.campus p` at 62ch. Body on green in SemiBold or 1.19rem / 1.55.
- Suggested command: /impeccable typeset

**[P2] The ending and footer have no weight**
- Why: whoever scrolls 6,000 px is the warmest lead and gets a 311 px white section, then a white footer with no wordmark.
- Fix: closing section on Army Green or over a photo, H2 about 3.5rem, 6-8rem padding, quote button min-height 56 px here only, phone number set in type. Green or navy footer with the wordmark at 2rem. Redraw the arrow as a real pen stroke at about 6rem or remove it.
- Suggested command: /impeccable bolder

**[P2] Action styles are inconsistent and the primary is diluted**
- Why: "Get a Quote" and "See rates" are both orange and both go to /rates.
- Evidence: mobile targets under 44 px: Group Leader Guide 231x17, See all activities 123x17, Our story 73x17, Add team building 232x24, See lodging 229x24, footer phone and email 333x24. Orange button on green 2.52:1 edge contrast. Button label navy on orange 4.90:1.
- Fix: orange for "Get a Quote" only. All in-section text links use `.arrow-link` at 44 px min-height with one arrow glyph. Wrap visit card photo and H3 in the link. Explorer: visible pinned state (3 px green left rule plus navy text), 200 ms crossfade, photo or deliberate treatment for Laser tag. `loading="eager"` on the six mega-menu images.
- Suggested command: /impeccable polish

## Persona red flags

**Youth pastor on a phone, 15 students:** first screen is all soft photo; "Groups of 10 to 400+" is below the fold; "Started for the youth group of fifteen" is about 6,000 px down an 8,007 px page; meal times in prose, no screenshot-able schedule; header not sticky.

**Teacher looking for a field trip:** H1 says "weekend", next heading says "overnight stay"; her card is third with the blurriest image; nothing after it speaks to a school day; "Vomit comet" unexplained.

**Administrator approving the spend:** "400+ beds" and "420 acres" at 22 px body size after a gallery; empty rooms and a gmail address in the footer undercut the scale; no strong closing image.

## Minor observations

- Stat row wraps on mobile and leaves a dangling "·".
- Story column block-centred with left-aligned text; aligns to nothing.
- "How a stay works" leaves about 250 px of empty space under its H2 on desktop.
- "Laser tag" has no photo and reads as disabled.
- First mega-menu photo blank on first open (lazy-load inside `<details>`); panel left edge misaligned with the wrap.
- Mobile free-time block uses off-palette rgb(8,27,19) (home.css:217).
- Explorer default photo (ropes course on white sky) is its weakest. Active pill uses a 6 px radius, off the token scale. Focus ring on explorer rows is currentColor.
- Desktop shows no phone number until the bottom (`.hero-call` hidden).
- Header and intro "Get a Quote" both visible in the first desktop view, same size.
- Fonts ship as TTF/OTF; only Windsor is preloaded.
- Scripture set at caption weight; ellipsis ends the verse mid-sentence.

## Questions to consider

1. The fixed meal clock (8, noon, 6) is what every leader plans around. Why is it a sentence and not the most designed object on the page?
2. The best photos of kids (zipline, Vomit Comet) are hidden behind a hover in the explorer. Would they do more as two large images?
3. Would eight excellent photos used large beat twenty mixed ones?
4. What on this page could only be Timberlake's if the photos were removed?

## Locked decisions the review pushes back on

Approved in DESIGN.md, so excluded from the fixes above:
- 16 px radius on every photo: strongest "generated site" signature; suggests square or 2-4 px corners.
- Photo tiles for "What's included" (2026-12-01 change): created the seven-in-a-row problem.
- White-only light surfaces: the middle 2,500 px has no warmth.
- Three small hand-drawn marks: read as decoration; one real, larger mark or none.
- Provisional H1 leads with "weekend", against the field-trip and day-event audiences.
