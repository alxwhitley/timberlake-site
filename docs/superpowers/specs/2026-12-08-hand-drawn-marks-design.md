# Hand-drawn marks: short design

Status: approved and built (2026-12-08)

## Intent

More personality across the site. Alex wants the underline from "What are you planning?" and a circle used on every page, one or two per page.

## Goals and non-goals

- Goals: every page has one or two marks; they feel drawn, not stamped; no layout shift or overflow on phones.
- Non-goals: copy changes, new colors, animation.
- Anti-goal: marks on so many headings that they stop drawing the eye.

## Approaches

1. **Hand-drawn SVG strokes (recommended).** A few underline and circle shapes, reused. Looks like a pen; circles work.
2. Stretch today's CSS line. Cheap, but it is a thin ellipse edge (the Dec 1 critique called it pasted-on) and cannot make a convincing circle.

## Placement

| Page | Mark 1 (page title) | Mark 2 |
|---|---|---|
| Home | keep: underline "planning?" | circle "fifteen" in "Started for the youth group of fifteen." (the closing arrow stays) |
| Retreats & Camps | underline "a week" | circle "shares" in "Build a day your group shares." |
| Day Events | underline "your people" | circle "day" in "What day do you have in mind?" |
| School Field Trips | underline "outside" | circle "bus" in "Before the bus leaves" |
| Lodging | underline "your group" | circle "soon" in "Coming soon" |
| Activities | underline "the lake" | circle "Staff-run" in "Staff-run activities" |
| Meals | underline "dining hall" | circle "Meal times" |
| Rates | underline "cost" | none: keep the form calm |
| Group Leader Guide | circle "Before" | underline "Share this" |
| Forms | underline "forms" | none: a working page |
| FAQ | underline "before you come" | circle "your group" in "Ask about your group" |
| Our Story | underline "small church" | circle "gather" in "Why we gather here" |
| Contact & Tours | underline "campus" | circle "Write" in "Write to the office" |
| Work With Us | underline "a season" | circle "serve" in "Where you can serve" |
| Give | underline "Timberlake" | none |

## Rules

- On green: Light Yellow stroke. On white: Army Green stroke.
- A marked phrase is one or two words and does not wrap ("before you come" is the one exception to check on phones; fall back to "you come").
- Strokes are decorative: hidden from screen readers and clicks.
- The homepage hero photo stays clear.
- `DESIGN.md` "Hand-drawn emphasis" is updated from "occasional" to one or two per page, and gains the circle.

## Left to the builder

Stroke shapes and how the marked words are written in `pages/*-copy.md`.
