import assert from 'node:assert/strict';
import test from 'node:test';
import { render, SNAKES } from '../src/snake.mjs';

const calendar = (count, end = '2026-12-26', days = 365) =>
  Array.from({ length: days }, (_, i) => ({ date: new Date(Date.parse(end) - (days - 1 - i) * 864e5).toISOString().slice(0, 10), count: count(i) }));

const clean = (svg) => {
  assert.match(svg, /^<svg [\s\S]*<\/svg>$/);
  assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
};

test('draws both themes and adds up the last 182 days', () => {
  const art = render(calendar(() => 2));
  clean(art.dark);
  clean(art.light);
  assert.equal(art.total, 364);
});

test('works for someone with no contributions', () => {
  const art = render(calendar(() => 0));
  clean(art.dark);
  assert.match(art.dark, /The first bite is still to come/);
});

test('works for one contribution and for very busy days', () => {
  clean(render(calendar((i) => (i === 300 ? 1 : 0))).dark);
  clean(render(calendar((i) => i * 7)).light);
});

test('finds a route on every date', () => {
  for (let d = 0; d < 40; d++) clean(render(calendar((i) => i % 5, new Date(Date.UTC(2027, 0, 1 + d * 9)).toISOString().slice(0, 10))).dark);
});

test('the same day always gives the same picture', () => {
  assert.equal(render(calendar((i) => i % 4)).dark, render(calendar((i) => i % 4)).dark);
});

test('has four snake colours and refuses others', () => {
  const art = Object.keys(SNAKES).map((snake) => render(calendar(() => 1), { snake }).dark);
  assert.equal(new Set(art).size, 4);
  assert.throws(() => render(calendar(() => 1), { snake: 'toString' }), /Unknown snake colour/);
});

test('escapes custom text', () => {
  const { dark } = render(calendar(() => 1), { title: '<b> & "me"' });
  assert.ok(!dark.includes('<b>'));
  clean(dark);
});
