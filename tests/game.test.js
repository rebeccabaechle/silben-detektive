import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS } from '../js/data.js';
import {
  ROUND, MAX_TRIES, shuffle, pointsFor, starsFor, fill, spokenWithGap,
  getLevel, newRound, check, total, nextLevelAllowed
} from '../js/game.js';

// Fester Zufall, damit Tests immer gleich laufen
function seeded(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

test('jede Stufe hat genug Sätze für eine Runde', () => {
  for (const l of LEVELS) assert.ok(l.items.length >= ROUND, `${l.title}: nur ${l.items.length} Sätze`);
});

test('jeder Satz hat genau eine Lücke und gültige Silben', () => {
  const ids = new Set();
  for (const l of LEVELS) {
    const n = l.items[0].options.length;
    for (const it of l.items) {
      assert.equal(it.text.split('{}').length, 2, `${it.id}: genau eine Lücke`);
      assert.equal(it.answer, it.options[0], `${it.id}: Lösung zuerst`);
      assert.equal(new Set(it.options).size, it.options.length, `${it.id}: keine doppelten Silben`);
      assert.equal(it.options.length, n, `${it.id}: gleich viele Silben wie die Stufe`);
      assert.ok(!ids.has(it.id), `${it.id}: id ist eindeutig`);
      ids.add(it.id);
    }
  }
});

test('shuffle verändert das Original nicht und behält alle Elemente', () => {
  const a = [1, 2, 3, 4, 5];
  const b = shuffle(a, seeded(1));
  assert.deepEqual(a, [1, 2, 3, 4, 5]);
  assert.deepEqual([...b].sort(), a);
});

test('Punkte und Sterne', () => {
  assert.equal(pointsFor(1), 2);
  assert.equal(pointsFor(2), 1);
  assert.equal(pointsFor(3), 0);
  assert.equal(starsFor(18, 20), 3);
  assert.equal(starsFor(17, 20), 2);
  assert.equal(starsFor(12, 20), 2);
  assert.equal(starsFor(11, 20), 1);
});

test('Lücke füllen und vorlesen', () => {
  assert.equal(fill('Ich {}kaufe.', 'ver'), 'Ich verkaufe.');
  assert.equal(spokenWithGap('Ich {}kaufe.'), 'Ich  … kaufe.');
});

test('getLevel fällt auf Stufe 1 zurück', () => {
  assert.equal(getLevel(3).n, 3);
  assert.equal(getLevel(99).n, 1);
});

test('newRound liefert 10 verschiedene Sätze mit allen Silben', () => {
  for (const l of LEVELS) {
    const r = newRound(l.n, seeded(42));
    assert.equal(r.length, ROUND);
    assert.equal(new Set(r.map(q => q.item.id)).size, ROUND);
    for (const q of r) assert.deepEqual([...q.options].sort(), [...q.item.options].sort());
  }
});

test('check: richtig beim ersten Versuch gibt 2 Punkte', () => {
  const q = newRound(1, seeded(7))[0];
  assert.equal(check(q, q.item.answer), 'correct');
  assert.equal(q.points, 2);
  assert.equal(check(q, q.item.answer), null, 'fertige Frage nimmt nichts mehr an');
});

test('check: falsch, dann richtig gibt 1 Punkt; dieselbe falsche Silbe zählt nicht doppelt', () => {
  const q = newRound(1, seeded(7))[0];
  const wrong = q.item.options[1];
  assert.equal(check(q, wrong), 'retry');
  assert.equal(check(q, wrong), null);
  assert.equal(check(q, q.item.answer), 'correct');
  assert.equal(q.points, 1);
});

test(`check: nach ${MAX_TRIES} falschen Versuchen wird die Lösung gezeigt`, () => {
  const q = newRound(1, seeded(7))[0];
  assert.equal(check(q, q.item.options[1]), 'retry');
  assert.equal(check(q, q.item.options[2]), 'reveal');
  assert.equal(q.done, true);
  assert.equal(q.points, 0);
});

test('total und nächste Stufe', () => {
  const r = newRound(1, seeded(3));
  r.forEach(q => check(q, q.item.answer));
  assert.equal(total(r), 20);
  assert.equal(nextLevelAllowed(1, 2), true);
  assert.equal(nextLevelAllowed(1, 1), false);
  assert.equal(nextLevelAllowed(LEVELS.length, 3), false);
});
