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
