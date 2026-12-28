import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/quote.js';

const good = { visit: 'retreats', fields: { name: 'Pat', email: 'pat@example.com', People: '30', 'Visit type': 'Retreats & Camps' } };
async function call(body, { env = true, fail = false, origin } = {}) {
  const sent = [];
  for (const key of ['RESEND_API_KEY', 'QUOTE_TO_EMAIL', 'QUOTE_FROM_EMAIL']) delete process.env[key];
  if (env) Object.assign(process.env, { RESEND_API_KEY: 'test', QUOTE_TO_EMAIL: 'office@example.test', QUOTE_FROM_EMAIL: 'site@example.test' });
  globalThis.fetch = async (_url, init) => { sent.push(JSON.parse(init.body)); return { ok: !fail }; };
  const res = { status(code) { this.code = code; return this; }, json(data) { this.data = data; return this; } };
  await handler({ method: 'POST', headers: { host: 'site.test', origin }, body }, res);
  return { code: res.code, data: res.data, sent };
}

test('sends the request to the office and a fixed thank-you to the guest', async () => {
  const { code, data, sent } = await call(good);
  assert.equal(code, 200);
  assert.equal(data.emailed, true);
  assert.deepEqual(sent.map(m => m.to), ['office@example.test', 'pat@example.com']);
  assert.match(sent[1].text, /25% due March 1/);
  assert.doesNotMatch(sent[1].text, /Pat/);
});

test('day visits get no overnight deposit schedule', async () => {
  const { sent } = await call({ ...good, visit: 'day-events' });
  assert.doesNotMatch(sent[1].text, /deposit/i);
});

test('refuses without settings, bad input, other sites and failed delivery', async () => {
  assert.equal((await call(good, { env: false })).code, 503);
  assert.equal((await call({ ...good, fields: { ...good.fields, email: 'a@b.co, c@d.co' } })).code, 400);
  assert.equal((await call({ ...good, visit: 'toString' })).code, 400);
  assert.equal((await call(good, { origin: 'https://other.test' })).code, 403);
  assert.equal((await call(good, { fail: true })).code, 502);
});
