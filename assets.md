# Timberlake — Brand & Visual Assets

Status: **evolving reference**, not locked tokens. Final palette/type get locked
in `DESIGN.md` at Phase 5 (client-mockup), after copy is approved. This doc
captures raw brand signal as it comes in so nothing gets re-derived later.

## Sources logged

| Date | Source | What it covers |
|---|---|---|
| 2026-08-14 | Timberlake Instagram grid (screenshot, Alex-provided) | Palette, type, photo style, voice — see below |
| 2026-08-18 | Official brand spec (Alex-provided, chat) | Authoritative fonts + full color palette (primary + secondary) — see below, supersedes sampled palette |
| 2026-08-18 | Font files (Alex-provided, dropped in `assets/fonts/`) | Actual Windsor Pro and Solomon Sans family files — resolves the font-link open item below |
| 2026-11-21 | Alex, chat | Font licensing confirmed, build weights chosen, white light background — see "Brand decisions" |

Raw screenshot not yet on disk — Filesystem write here is text-only, can't
transfer the binary. Alex: drop the actual grid screenshot into
`intake/` (e.g. `intake/instagram-grid-2026-08.png`) so it's preserved as
raw evidence per `intake-spec.md`.

## Official brand spec (client-provided, 2026-08-18) — AUTHORITATIVE

This supersedes the sampled Instagram palette below as source of truth for
DESIGN.md. Sampled entries stay for photo-style/motif reference only.

**Fonts:**
- Main: **Windsor Pro Bold** — majority of elements. Files staged raw at
  `assets/fonts/windsor-pro/` (gitignored, not yet promoted into the build):
  `WindsorProRg.TTF`, `WindsorProBold.TTF`, `WindsorProElongated.TTF`,
  `WindsorProUltHv.TTF`, `WindsorProXBoldCn.TTF`. Five weights/styles
  landed, not just Bold — open item for DESIGN.md: pick which weights
  actually enter the type scale (display vs. body vs. accent use).
- Subheading: **Solomon Sans** — allows slight variation; Windsor Pro Bold
  remains primary for most elements. Alex is open to swapping in a
  different sans if one matches Windsor better, since the subheading font
  will see more use on socials than Windsor. Files staged raw at
  `assets/fonts/Solomon_Sans/` (gitignored): Thin, Light, Book, Normal,
  SemiBold, Bold, Black — each with an Italic — 14 files total, full
  weight range available.

**Main colors:**
- Burnt Orange — `#E56925`
- Army Green — `#385628`
- Navy Blue — `#0B2043`
- White — `#FFFFFF`
- Black — `#000000`

**Secondary colors:**
- Light Orange — `#F4874C`
- Light Yellow — `#FFD483`
- Light Blue — `#8AB4F2`

Note: no cream/tan main color in this spec, unlike the sampled palette
below (`#FFF1D0`). Light Yellow (`#FFD483`) is the closest secondary but
reads more gold than the sampled cream — flag for DESIGN.md if a
light/warm background tone is still needed for the cream-tile look
observed on Instagram.

## Brand decisions (Alex, 2026-11-21) — resolves the three open flags below

- **Licensing:** Alex confirmed webfont embedding is allowed for both Windsor Pro
  and Solomon Sans. Self-host in production.
- **Weights entering the build (4 files total):**
  - Windsor Pro **Bold** — all headings (H1–H3, display). Matches the spec's
    "majority of elements." Regular, Elongated, Ultra Heavy, and XBold Condensed
    stay out of the build.
  - Solomon Sans **Book** — body text.
  - Solomon Sans **Book Italic** — emphasis inside body text.
  - Solomon Sans **SemiBold** — subheadings, eyebrow labels, nav, buttons.
  - Everything else (Thin, Light, Normal, Bold, Black, other italics) stays out.
    Add a weight only if a real surface needs it.
- **Light background:** **White `#FFFFFF`** for now. No cream. The sampled
  `#FFF1D0` and Light Yellow `#FFD483` are not background colors unless this is
  revisited.

## Palette (sampled, Instagram — Alex, 2026-08-14) — reference only, superseded above

- **`#E86A28`** — burnt terracotta/orange, primary accent, carries most text-overlay tiles
- **`#3A5627`** — forest/olive green, secondary, dark-background tiles
- **`#FFF1D0`** — mustard-cream/warm tan, tertiary, light-background tiles
- **`#0C2044`** — navy/denim blue, subset of cards (business-retreat pitch, wordmark tile)
- **Espresso-brown** — text color on cream backgrounds, not yet sampled

Note: the terracotta reads close to Proudly's own Burnt Terracotta
(`#E7551C`) — coincidence worth flagging, not a reason to reuse the same
hex. The official spec above (`#E56925`) is the exact value to build with.

## Typography (observed)

- Bold display serif for headline punch lines ("SIGNS IT'S TIME FOR A FALL WEEKEND")
- Loose script/handwritten for warmth ("Visit Timberlake!", "we can't wait to host you")
- Clean bold sans, all-caps, for short hits ("SUMMER AT TIMBERLAKE", "YES YES YES")

Three-way mix, not one system — will need discipline to translate to a
2-font web system without losing the personality. The official spec above
(Windsor Pro Bold as primary, Solomon Sans for subheadings, sans
substitution allowed) is the resolution of this open question.

## Photography & motif

- Real, unstaged photos: cabins, lake, ropes course, actual guests — not stock
- Solid-color quote/text tiles interspersed with photos
- Occasional polaroid/scrapbook framing (washi-tape edges) for a handmade feel
- Recurring single-line hand-drawn icon motif: pine trees, dock outline, compass/map lines

## Voice (observed, caption text)

Short, second-person, invitational. Plain, warm, not corporate.

Examples of the pattern (not to be reused verbatim — client's own copyrighted captions):
- Direct address to the reader's decision ("your spot," "we can't wait to host you")
- Contrast lines pitching camp against ordinary life (church pews vs. cabin views; desk vs. away)
- Playful, one-liner humor tiles alongside the straight invitational ones

## Open flags

- ~~Font licensing, weight selection, light background~~ — resolved 2026-11-21,
  see "Brand decisions" above.
- Only three sources so far (Instagram sampling + official spec + font files).
  Old site is ANTI-REFERENCE per plan.md — do not let it leak back in as a
  style authority once that doc exists.
- This doc will get refined as more material lands (brand deck, photos, etc. per Alex)

## Homepage layout review placeholders (2026-11-21)

The desktop and mobile shape drawings use labeled, ruled frames for the hero campus scene and three campus preview slots (cabins, Retreat Center and dining hall). These frames indicate size and crop only. Replace them with verified Timberlake media before publication. The hero subject and crops depend on the material received.

### Revised shape with real campus photographs

Local homepage preview selections from the [Timberlake homepage](https://www.timberlakeministries.org/). Eight optimized WebP photographs are in `src/assets/home/`, with a smaller lake image for phones. Final publication awaits the release review.

| Placement | Photo source |
| --- | --- |
| Homepage hero (back 2026-12-01; the phone version is a portrait crop that keeps the whole pavilion), Our Story, social share image, lake and pavilion | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/18100_img_6832-copy_huge.jpg) |
| Retreats & Camps, wooded cabin walk | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/8005208_img_0293_huge.JPG) |
| Day Events, gathering in the hall | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best/v1/caboose/media/17509_chf_2819_large.jpg?_a=BACAGSBn) |
| School Field Trips, climbing wall | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best/v1/caboose/media/17573_chf_3948_large.JPG?_a=BACAGSBn) |
| Activities, canoes on the lake | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best/v1/caboose/media/16104_13701108_1236066276418224_9154042296870953399_o_large.jpg?_a=BACAGSBn) |
| Campus preview, cabin at dusk | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/15401690_img_4245_huge.JPEG?_a=BACCg+Bn) |
| Campus preview, bunk room | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/17991_img_7075-copy_0_huge.jpg?_a=BACCg+Bn) |
| Campus preview, dining hall | [Original](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/5805406_3f994c59-9a0e-45c2-aedc-12c4aabdbae0_huge.jpeg?_a=BACCg+Bn) |

### Activity explorer

The ropes course photo comes from the ministry homepage. Timberlake’s activities page identifies the other six new matches. The rock wall and canoe rows reuse the previously logged climbing and lake photos.

- `ropes-course.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/474801_ropes2_huge.jpg?_a=BACCg+Bn)
- `group-games.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/17539_chf_3325_huge.JPG)
- `pool.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/17548_chf_3459_huge.JPG)
- `gym.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/5412617_img_0004_huge.JPG)
- `arcade.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/15042698_img_0366_huge.JPG)
- `playground.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/4995926_img_9492-2_huge.JPG)
- `timber-treats.webp` · [Ministry photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/15042653_img_0339_huge.JPG)

No verified photo match for Zipline, Vomit comet or Laser tag. Keep these rows text-only until identified photos arrive.

### Retreats & Camps

The local overnight page reuses the logged wooded cabin walk for the opening, the bunk room, dining hall and lake canoes for the included amenities, and the ropes course for the program section.

### Secondary pages

The Lodging gallery adds six identified photographs from the ministry’s [facilities inventory](https://www.timberlakeministries.org/facilities). Their optimized local copies live in `src/assets/lodging/`.

- `cedar-hill.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/5412573_img_0026_huge.JPG)
- `retreat-center.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/8004855_img_0312_huge.JPG?_a=BACAGSBn)
- `tree-house.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/6703255_aef0496d-e101-4f11-9656-f1e179fd6b56_huge.jpeg)
- `speaker-cabins.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/8004858_img_0306_huge.JPG?_a=BACCg+Bn)
- `elliots-ridge.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/15401699_img_2157_huge.jpeg?_a=BACCg+Bn)
- `craft-barn.webp` · [Facilities gallery photograph](https://res.cloudinary.com/caboose/image/upload/c_scale,f_auto,q_auto:best,w_1800/v1/caboose/media/4996896_img_9495_huge.JPG?_a=BACCg+Bn)

Day Events uses the group gathering, hall and group games. School Field Trips uses the rock wall, field games, course, lake and Timber Treats. Meals uses the dining hall. Activities and Work With Us reuse the corresponding campus activity images. Our Story uses the lake panorama, Give uses the dusk cabin and Contact uses the cabin walk.

## Where originals live

Permanent home: the Proudly Google Drive (alex@proudlysites.com), `Proudly Sites/Clients/Timberlake/Photos/`,
one folder per source ("<Who> <YYYY-MM>"). Uploaded 2026-12-01 (148 files). On this Mac it appears at
`~/Library/CloudStorage/GoogleDrive-alex@proudlysites.com/My Drive/Proudly Sites/Clients/Timberlake/Photos/`.
The repo only holds optimized web copies in `src/assets/`.

## Dutton Film + Photo set (placed locally 2026-12-01)

Source: Pic-Time gallery "Timberlake Ministries" by Dutton Film + Photo (dated 2026-11-30), web-size download. Full catalog and open questions: `content-inbox/dutton-photos-2026-11-catalog.md`. Originals: the Drive `Photos/Dutton Film + Photo 2026-11 (web size)/`. Optimized copies (WebP, 1400px long edge) live in `src/assets/dutton/`.

**Before launch:** confirm web-use license and credit with Dutton Film + Photo, and photo releases for the students shown (school shirts visible in `field-trip-group`).

| File | Original | Placement |
|---|---|---|
| `field-trip-group.webp` | fall DSCF0283 | Field Trips hero |
| `tower-harnesses.webp` | fall DSCF0271 | Field Trips → Try the adventure course |
| `canoes-red.webp` | summer DSCF0197 | Field Trips → Explore the campus. Tried as the homepage hero 2026-12-01 and dropped: the canoe is too wide to stay whole in a full-height phone frame. |
| `canoes-lifejackets.webp` | summer DSCF0202 (landscape crop of a portrait) | Activities → Lake |
| `adventure-course.webp` | fall DSCF0487 | Activities → Adventure course |
| `field-games.webp` | summer DSCF0193 | Activities → Team building and group games |
| `gym-game.webp` | fall DSCF0534 | Activities → Gymnasium; Homepage "What an overnight stay includes" → The run of the campus |
| `dining-hall-full.webp` | fall DSCF0511 | Meals hero |
| `dining-hall-supper.webp` | summer DSCF0164 (cropped to landscape) | Lodging → Dining Hall |
| `cabins-row.webp` | summer DSCF0172 | Lodging hero (building not identified; alt text stays generic) |
| `bunk-room-large.webp` | summer DSCF0177 | Lodging → Cabins (building not identified; alt text stays generic) |
| `rock-wall.webp` | fall DSCF0273 (cropped to landscape) | Homepage activity list → Rock wall (replaced the 320px `climbing-wall` there 2026-12-08; inner pages still use the old file) |
| `zipline.webp` | fall DSCF0278 (cropped to landscape) | Homepage activity list → Zipline. Single sloped cable with a pulley trolley, so the ID is solid. |
| `vomit-comet.webp` | fall DSCF0287 (cropped to landscape) | Homepage activity list → Vomit comet. A giant swing: two cables meet overhead, staff haul the pull rope in DSCF0289, and the Activities copy calls the Vomit Comet a swing. |
| `free-time-ropes.webp` | fall DSCF0495 | Homepage → "Don't plan a weekend of free time" full-width background (replaced the canoes 2026-12-01). Web-size original is 1600px wide; swap in the High-Res file before launch. |

Not placed yet: F0285 and F0294 (no matching field-trip slot), none of the rock wall shots (F0273 is now placed).

**Laser tag:** still no photo. Not in the Dutton set and not on the old site. Ask the client for one; the row stays text-only until then. The homepage, Retreats, Day Events and the photo menu still use the earlier ministry photos.

## Pitstop Creative social Drive (placed locally 2026-12-01)

Source: Pitstop Creative's public "Timberlake" Drive folder. Full review, links and
skipped duplicates: `content-inbox/pitstop-drive-2026-12-catalog.md`. Originals are
in the Drive `Photos/Pitstop Creative 2026-12/`, named by review number. Optimized, pre-cropped WebP copies live
in `src/assets/pitstop/`.

**Before launch:** confirm who shot these (Pitstop or staff) and that web use is fine,
plus releases for the students in `field-trip-tower-stairs` and the kids in `canoes-green`.

| File | Drive # | Placement |
|---|---|---|
| `field-trip-tower-stairs.webp` | 146 (cropped to 1.65) | Homepage Field Trips card; Field Trips photo in the nav menu (replaces the 320px `climbing-wall`) |
| `cabin-porch-gathering.webp` | 15 (cropped to 1.65) | Day Events hero; homepage Day Events card; Day Events in the nav menu (replaces the 640px `group-gathering`) |
| `meeting-hall.webp` | 121 (cropped to 3:4) | Homepage "What an overnight stay includes" → A meeting space. Building not identified; alt text stays generic |
| `entrance-drive.webp` | 117 (cropped to 1.8) | Contact hero (focal point on the sign) |
| `canoes-green.webp` | 62 (social-size 1080px, cropped) | Homepage activity list → Canoes (2026-12-08); Activities hero; Retreats → "The run of the campus"; Activities in the nav menu (replaces the 640px `lake-canoes`). Ask Pitstop for the original before launch; 1080px is soft on wide screens |

Considered and left out: #99–101 Tree House (confirmed by the "Treehouse Upper Deck" sign
in #100, but portrait shots lose too much in the wide Lodging frame; the current photo
stays), #68 hotel-style room (could be Cedar Hill or Elliot's Ridge, ask the client),
#122 brick building (not identified), #116 lake road, the campfire shots #66 and #104–108
(no campfire slot on the site yet), and #158, the clean social-size version of the cabin
in the Pitstop request.

