import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate, nightsBetween, type QuoteInput } from '../src/lib/quote.ts';

const base: QuoteInput = { visit: 'retreats', people: 30, nights: 2, rooms: 0, elements: 0, teamBuilding: false };
const total = (over: Partial<QuoteInput>) => {
  const result = estimate({ ...base, ...over });
  return result.kind === 'total' ? result.total : result.kind;
};

test('nights come from arrival and departure', () => {
  assert.equal(nightsBetween('2027-06-04', '2027-06-06'), 2);
  assert.equal(nightsBetween('2027-03-13', '2027-03-15'), 2); // clocks change
  assert.equal(nightsBetween('2027-06-04', '2027-06-04'), null);
  assert.equal(nightsBetween('2027-06-06', '2027-06-04'), null);
  assert.equal(nightsBetween('', '2027-06-04'), null);
});

test('retreats bill at least 25 people and add hotel rooms per night', () => {
  assert.equal(total({}), 4500);
  assert.equal(total({ people: 10, nights: 1 }), 1875);
  assert.equal(total({ rooms: 3 }), 4500 + 360);
});

test('add-ons use the real head count', () => {
  assert.equal(total({ people: 10, nights: 1, elements: 4, teamBuilding: true }), 1875 + 350 + 100);
});

test('field trips are per person and day events go to the office', () => {
  assert.equal(total({ visit: 'field-trips', people: 40, nights: null, rooms: 5 }), 600);
  assert.equal(total({ visit: 'day-events', nights: null }), 'office');
});

test('bad quantities give no total', () => {
  for (const over of [{ people: 0 }, { people: -3 }, { people: 2.5 }, { people: NaN }, { nights: null },
    { rooms: 25 }, { rooms: -1 }, { rooms: 1.5 }, { elements: 5 }]) {
    assert.equal(total(over), 'invalid', JSON.stringify(over));
  }
});
