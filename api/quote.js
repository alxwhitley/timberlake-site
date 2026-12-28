// Emails a quote request to the office and a thank-you to the sender through Resend.
// The office inbox is one setting: QUOTE_TO_EMAIL. Until all three settings exist
// this answers 503 and the form falls back to Web3Forms.
import { AGREEMENTS, DEPOSITS, PHONE, PHONE_HOURS, REPLY_TIME } from '../src/lib/booking.js';

const FIELDS = ['Visit type', 'Arrive', 'Leave', 'Date', 'People', 'name', 'email', 'Phone',
  'Hotel rooms', 'Adventure course elements', 'Team building', 'Swimming', 'Laser tag', 'Estimate shown'];

async function send(message) {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(6_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

// The guest email carries only fixed text, so the form cannot be used to mail strangers a message.
export function thankYou(visit) {
  const agreement = AGREEMENTS[visit];
  return [
    'Thank you for your quote request.',
    `Our team will reach out to confirm your stay ${REPLY_TIME}.`,
    ...(visit === 'retreats' ? ['Deposit schedule for overnight stays:\n' + DEPOSITS.map(d => `- ${d.when}: ${d.terms}`).join('\n')] : []),
    `Want a head start? You can begin the ${agreement.label.toLowerCase()} now. It is optional, and your date is not held until we confirm it:\n${agreement.href}`,
    `Questions? Call ${PHONE}, ${PHONE_HOURS}.`,
    'Timberlake Ministries',
  ].join('\n\n');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const origin = req.headers.origin;
  if (origin && URL.parse(origin)?.host !== req.headers.host) return res.status(403).json({ ok: false });

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) return res.status(503).json({ ok: false });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (body.botcheck) return res.status(200).json({ ok: true, emailed: false });
  const value = key => String(body.fields?.[key] ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 200);
  const email = value('email');
  if (!Object.hasOwn(AGREEMENTS, body.visit) || !value('name') || !/^[^\s@,<>;]+@[^\s@,<>;]+\.[^\s@,<>;]+$/.test(email) || !(Number(value('People')) >= 1)) {
    return res.status(400).json({ ok: false });
  }

  const delivered = await send({
    from: QUOTE_FROM_EMAIL,
    to: QUOTE_TO_EMAIL,
    reply_to: email,
    subject: `Quote request: ${value('Visit type')}`,
    text: FIELDS.filter(value).map(key => `${key}: ${value(key)}`).join('\n'),
  });
  if (!delivered) return res.status(502).json({ ok: false });

  const emailed = await send({
    from: QUOTE_FROM_EMAIL,
    to: email,
    reply_to: QUOTE_TO_EMAIL,
    subject: 'We have your Timberlake quote request',
    text: thankYou(body.visit),
  });
  return res.status(200).json({ ok: true, emailed });
}
