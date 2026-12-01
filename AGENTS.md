# Timberlake Ministries — agent map

**Required first read:** `~/websites/astro/CLAUDE.md` — the Astro lane workflow
(Impeccable command spine). This repo is its own git root and does not inherit that file
automatically. See `./CLAUDE.md` for the thin pointer and project-specific notes.

## Content routing

| Task | Read first | Then inspect | Skip unless needed |
|---|---|---|---|
| Edit a fixed page | Matching `pages/*-copy.md` | Matching `src/pages/` route | Collections and unrelated routes |
| Edit repeatable content | `src/content/<type>/<slug>/index.md` | Matching `src/assets/<type>/<slug>/`, shared template | Other content records |
| Add raw material | `content-inbox/README.md` | Matching inbox room | Published routes |
| Change shared design | `DESIGN.md` | Global styles and shared components | Content inbox |
| Find missing content | `plan.md`, `assets.md` | Matching content record and inbox room | Design critique history |
| SEO (titles, meta, keyword pages, Search Console findings) | `./seo.md` | `~/websites/_system/seo/README.md` | Unrelated routes |

No repeatable content types are decided yet — that call happens at Gate S (PRE-1b).

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Astro 7 gotchas (from `~/websites/astro/CLAUDE.md` Appendix A)

- Content collections config lives at `src/content.config.ts`, not the legacy
  `src/content/config.ts`.
- The `settings` collection is a plain JSON import, not a `file()` content loader — the
  loader expects a hashmap of entries, not a singleton.
