// Spiel-Logik ohne Bildschirm, darum gut testbar (siehe tests/).
import { LEVELS } from './data.js';

export const ROUND = 10;     // Sätze pro Runde
export const MAX_TRIES = 2;  // Versuche pro Satz, danach wird die Lösung gezeigt

export function shuffle(a, rng){ rng = rng || Math.random; a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a; }
export function pointsFor(tries){ return tries === 1 ? 2 : tries === 2 ? 1 : 0; }
export function starsFor(points, max){ const r = points / max; return r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1; } // 18/20 → 3, 12/20 → 2
export function fill(text, syl){ return text.replace('{}', syl); }
export function spokenWithGap(text){ return text.replace('{}', ' … '); }
export function getLevel(n){ return LEVELS.find(l => l.n === n) || LEVELS[0]; }
export function newRound(n, rng){
  return shuffle(getLevel(n).items, rng).slice(0, ROUND)
    .map(item => ({ item, options: shuffle(item.options, rng), tries: 0, wrong: [], done: false, points: 0 }));
}
export function check(q, choice){
  if (q.done || q.wrong.indexOf(choice) >= 0) return null;
  q.tries++;
  if (choice === q.item.answer) { q.done = true; q.points = pointsFor(q.tries); return 'correct'; }
  q.wrong.push(choice);
  if (q.tries >= MAX_TRIES) { q.done = true; q.points = 0; return 'reveal'; }
  return 'retry';
}
export function total(round){ return round.reduce((s, q) => s + q.points, 0); }
export function nextLevelAllowed(n, stars){ return stars >= 2 && n < LEVELS.length; }
