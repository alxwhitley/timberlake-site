# Quote Form Implementation Plan

**Goal:** The `/rates` estimator becomes a quote request that emails the office through Web3Forms.

**Spec:** `docs/superpowers/specs/2026-12-08-quote-form-design.md`

**Execution:** in this session (Alex: "Approve, build it"). No commits or pushes without Alex's say.

## Global constraints

- Overnight $75 per person per night, 25 minimum; hotel rooms $60 per room per night, 0 to 24; field trips $15; adventure course $0/10/20/30/35 per person; team building $10 per person; day events priced by the office.
- Key from `PUBLIC_WEB3FORMS_KEY`; endpoint `https://api.web3forms.com/submit`; honeypot `botcheck`.
- No new dependencies. Copy lives in `pages/*-copy.md`. Styles use `DESIGN.md` tokens.

## Review focus

- Departure on or before arrival: no total, nothing sendable.
- Dates across a daylight saving change: whole nights.
- Blank, zero, negative or fractional people; rooms above 24: no total.
- Send fails or the network drops: entries kept, phone and email offered.
- Double click on send: one request.

## Tasks

1. `src/lib/quote.ts` + `tests/quote.test.ts` (run `node --test tests/`).
   - `nightsBetween(arrive: string, depart: string): number | null`
   - `estimate(q: QuoteInput): Estimate` where `QuoteInput = {visit, people, nights, rooms, elements, teamBuilding}` and `Estimate = {kind: 'total', total} | {kind: 'office'} | {kind: 'invalid'}`
2. `src/lib/send.ts`: `sendForm(key: string, fields: Record<string, string>): Promise<boolean>`.
3. `src/components/Estimate.astro` and `pages/rates-copy.md`: the form in the spec's table.
4. `src/components/OfficeInquiry.astro` and `pages/contact-copy.md`: add visitor email, send through `sendForm`.
5. `npm run build`, then browser checks at desktop and phone width with `fetch` stubbed.
