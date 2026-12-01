# Timberlake Ministries design

Alex locked the homepage on 2026-11-21 (Gate B). The shared layout and styles extracted at Gate C carry its palette, type, navigation and action hierarchy into subsequent approved pages.

## Color

| Color | Value | Commitment |
| --- | --- | --- |
| Burnt Orange | `#E56925` | Action and accent |
| Army Green | `#385628` | Primary brand color |
| Navy | `#0B2043` | Primary brand color |
| White | `#FFFFFF` | Light background |
| Black | `#000000` | Primary brand color |
| Light Orange | `#F4874C` | Secondary |
| Light Yellow | `#FFD483` | Secondary accent only |
| Light Blue | `#8AB4F2` | Secondary |

Use the official values. The Instagram samples are historical observations. Keep light surfaces white. Check label contrast on orange actions at their actual text size.

## Type

Use the four licensed files in the raw, gitignored font staging folders. Self-host the selected files when building.

| Role | Source under `assets/fonts/` |
| --- | --- |
| Headings and display | `windsor-pro/WindsorProBold.TTF` |
| Body | `Solomon_Sans/Solomon Sans Book.otf` |
| Emphasis in running text | `Solomon_Sans/Solomon Sans Book Italic.otf` |
| Supporting subheads, eyebrows, navigation and buttons | `Solomon_Sans/Solomon Sans SemiBold.otf` |

## Media and legibility

The hero, visit choices and campus preview call for actual Timberlake footage or photography. Candidate review images from the existing ministry site are logged in assets.md. Final production selections are open. A preview placeholder requires an entry in [the asset log](assets.md). Keep the approved headline and action understandable while imagery is pending.

The [old-site review](ANTI-REFERENCE.md) identifies specific failures to avoid at shape review. Readers should be able to identify the venue and the primary action in the hero, read paragraphs in mixed case, and identify the phone link by its label. Exclude the old centered logo over a busy photo, equal-weight ghost buttons, generic services grid and oversized map screenshot.

## Approved direction

Alex chose [Forest Home](https://www.foresthome.org/) for its uncluttered opening. At Timberlake, the place leads. A first-time visitor should immediately be able to picture bringing a group here.

Give one real campus scene the most space in the opening view on desktop and mobile. Look for an image that shows a group in its surroundings: canoes on Timberlake’s lake, for example, with enough shoreline in the frame to see where the outing takes place. Cabins under the pines could work equally well if that is the stronger photograph. Choose the final scene and crop from the material that arrives.

Keep the approved headline, location and “Get a Quote” easy to find in the same hero. Use Windsor for a quieter headline and reserve the strongest orange action treatment for the quote. On mobile, keep the phone link in the expanded navigation and in the homepage hero actions. The closed header shows the wordmark, Get a Quote and the menu icon. At shape review, check that the reader can take in the scene and find the welcome without scrolling past a full screen of photography.

At “What are you planning?”, make the three approved visit names easy to compare at a glance. Use spacing, shared alignment and fine rules to group the cards. Keep their descriptions and links visible. A teacher should be able to spot School Field Trips immediately after the overnight-focused welcome.

Use simple lists and consistent alignment for inclusions, meal times and supervision. Use the campus preview to show where the group sleeps, eats and spends time together through the approved set of cabin, lake, Retreat Center and dining hall photos, then slow the pace for the founders' account of the youth group of fifteen. Army green can give that passage a quieter setting. Let the contrast between practical detail, place and story supply the variety across the approved section order.

Use the locked homepage as the reference for composition, crops and responsive spacing. Only placeholders recorded in the asset log may appear in a preview.

## Hand-drawn emphasis

Use the occasional pen or brush mark as a host might mark up a retreat schedule for a visiting leader. Choose the action or phrase that deserves attention first, then draw one mark for it. Leave the hero photography clear.

- An arrow has one destination. Give it a loose bend, an open tip and a little air before the button or link. Use Army Green on white or Light Yellow on Army Green.
- A Light Yellow brush highlight sits behind a short phrase in navy. Let the ends feather slightly and keep the letters readable across the swipe.
- An underline follows a few words with a shallow rise and a tapered return stroke. On green, use Light Yellow below white lettering. Keep ordinary link underlines and keyboard focus indicators distinct.

Anchor each mark to the words or action as the layout wraps. Keep decorative strokes out of the accessibility tree and pointer interactions. The approved text and labels carry the full meaning.

## Locked homepage

Alex wants each visit choice to have its own photograph and more of the page to use Army Green. The second layout places the approved headline over the lake photograph and carries a continuous Army Green surface through the introduction and three visit choices. On mobile, each photo stays with its heading, description and link. The activities section pairs nine verified photos with the activity list. On phones, each matching image opens beneath its label. Practical lists return to white. Alex approved this shape for the local homepage build.

Inset photography uses a 4 px corner radius across the site and buttons use 8 px, at both screen sizes. The lake hero runs to the edges. Alex approved the tighter photo corners on 2026-12-01 after the homepage critique. They replace the earlier 16 px.

Alex approved a layout pass on the homepage the same day. Each visit choice hangs from a fine white rule with its name above its photograph, and the three share lines for photo, description and link. The welcome paragraph and "Get a Quote" stack on the left. "What an overnight stay includes" shows four tall 3:4 photographs across the full width, two per row on phones, with its heading and "See rates" on one row. Keep these photographs large. Alex rejected small thumbnails in a ruled list as too hard to see. Practical sections use tighter vertical spacing and place sections (activities, campus, story) use more. The story text starts on the page's left edge.

Keep the three homepage marks small and separate. The photographs, headings and calls to action take visual priority.

Use the solid burnt-orange button for “Get a Quote.” The Call action uses the same 8 px corners and a transparent fill, outlined in white on green and navy on white. Tour links and the three visit-card links end in a small directional arrow.

## Building another approved page

Wrap the route content in `src/layouts/Layout.astro` and provide its approved title and description. The layout supplies the document head, skip link, header, main landmark and footer. The header owns the mobile menu and dropdown interactions. Shared destinations and navigation order live in `src/data/navigation.ts`. Replace each temporary destination there when its local route ships.

Use `src/components/ActionLink.astro` with an `href` and a label in its slot. The default variant is the orange primary action. Use `variant="outline"` for a secondary call and `variant="arrow"` for a directional link.

`src/styles/global.css` owns the font declarations, color and radius tokens, shared page width (`.wrap`), section spacing (`.slab`), split sections (`.split`), action groups (`.actions`) and navigation styles. The homepage imports `src/styles/home.css` for its hero, photo grids and story treatment. Each secondary page needs its approved copy in `pages/` before layout work begins.
