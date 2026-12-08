# Quote form: short design

Status: waiting on Alex's approval (2026-12-08)

## Intent

A group leader gets a baseline price on `/rates` and sends the request to the Timberlake office without leaving the site. Cost is the first question callers ask, and this cuts phone back-and-forth.

## Goals, non-goals, anti-goals

- Goals: head count and dates give a baseline estimate; hotel rooms and activities are optional; the request arrives in the office inbox.
- Non-goals: availability checks, payment, booking, lake houses, choosing a cabin.
- Anti-goals: a request that looks sent but wasn't; an estimate that reads as a final price.

## Approaches

1. **Web3Forms (picked by Alex).** Posts from the browser, emails the office. Free to 250 a month, no server code, no DNS needed. Plain email.
2. Resend through a Vercel function. Full control of the email, but needs DNS records on the domain and more code.
3. Their Cognito forms. Needs access to their account and shows Cognito's form.

## The form on `/rates`

| Field | Retreats & Camps | Day Events | Field Trips |
|---|---|---|---|
| Dates | arrival and departure (nights worked out) | one date | one date |
| People | yes | yes | yes |
| Hotel rooms (0 to 24) | yes | no | no |
| Adventure course elements (0 to 4) | yes | yes | yes |
| Team building, swimming, laser tag | yes | yes | yes |

Then: name (required), email (required), phone, church or school, anything else.

## Estimate

- Retreats: $75 x people (25 minimum) x nights, plus $60 x hotel rooms x nights.
- Field trips: $15 x people.
- Day events: "Custom quote from the office", as now.
- Retreats and field trips add adventure course ($10, $20, $30 or $35 per person) and, if ticked, team building ($10 per person). Add-ons use the real head count, not the 25 minimum, as the current estimate does.
- Swimming and laser tag are listed as "priced by the office". Swimming is labeled Memorial Day to Labor Day.
- Under the total: Timberlake confirms availability and the final price. Want extra space to spread out? Call (205) 662-8798.

Sources: Erin's email of Dec 7 (rates, hotel rooms, extra space); the current overnight agreement (team building, pool season, 24 rooms, 25 minimum).

## Sending

- Success: the form is replaced by a short confirmation saying the office will be in touch.
- Failure: entries stay filled in, with the office phone and a link to email the same details.
- The email lists every choice and the estimate shown, and replies go to the visitor.
- Spam: Web3Forms' hidden bot field. Add a captcha only if spam shows up.
- The access key is read from `PUBLIC_WEB3FORMS_KEY`. Test with a key for Alex's email; swap to one for officetimberlake@gmail.com before launch. Alex creates both keys.
- With no key or no JavaScript, show the phone number and email link.
- The general form on `/contact` uses the same sending, replacing the email draft.

## Copy

New labels and messages go in `pages/rates-copy.md` and `pages/contact-copy.md`.

## Left to the builder

Layout inside the existing estimate box, following `DESIGN.md`.

## Open, not blocking

- Sleeping capacity: the agreement says 336, the site says 400+. Ask Erin before launch.
- Confirm the 25 minimum and the team building price with Erin; the agreement they come from still shows the old $65 rate.
