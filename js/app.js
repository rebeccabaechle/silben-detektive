// Bildschirm, Vorlesen und Töne. Wird von index.html geladen.
import { LEVELS, PRAISE_OK } from './data.js';
import { fill, spokenWithGap, getLevel, newRound, check, total, starsFor, nextLevelAllowed } from './game.js';

/* ===== Vorlesen (Sprachausgabe des Geräts, Hochdeutsch) ===== */
const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
let voice = null;
function pickVoice(){
  if (!synth) return;
  const vs = synth.getVoices() || [];
  voice = vs.find(v => v.lang === 'de-DE' && v.localService) || vs.find(v => v.lang === 'de-DE') ||
          vs.find(v => (v.lang || '').toLowerCase().indexOf('de') === 0) || null;
}
if (synth) { pickVoice(); try { synth.onvoiceschanged = pickVoice; } catch (e) {} }
function speak(text){
  if (!synth) return false;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE'; if (voice) u.voice = voice; u.rate = 0.85;
    synth.speak(u); return true;
  } catch (e) { return false; }
}

/* ===== Töne (im Browser erzeugt, keine Dateien) ===== */
let ac = null, soundOn = true;
function tone(kind){
  if (!soundOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = ac || new AC(); if (ac.state === 'suspended') ac.resume();
    const notes = kind === 'ok' ? [523, 659, 784] : [330, 277];
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.12;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.32);
    });
  } catch (e) {}
}

/* ===== Bildschirm ===== */
const $ = id => document.getElementById(id);
const state = { level: 1, round: [], i: 0 };

function show(id){ ['start','play','result'].forEach(s => { $(s).hidden = (s !== id); }); window.scrollTo(0, 0); }

function renderLevels(){
  const box = $('levels'); box.textContent = '';
  LEVELS.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lvl'; b.dataset.level = l.n;
    const i = document.createElement('div'); i.className = 'li'; i.textContent = l.icon; i.setAttribute('aria-hidden', 'true');
    const t = document.createElement('div');
    const s = document.createElement('strong'); s.textContent = l.title;
    const d = document.createElement('span'); d.textContent = l.desc;
    t.append(s, d); b.append(i, t);
    b.addEventListener('click', () => startRound(l.n));
    box.appendChild(b);
  });
}

function renderSentence(q){
  const el = $('sentence'); el.textContent = '';
  const parts = q.item.text.split('{}');
  el.appendChild(document.createTextNode(parts[0]));
  const gap = document.createElement('span');
  gap.className = 'gap'; gap.id = 'gap';
  if (q.done) { gap.textContent = q.item.answer; gap.className = 'gap filled' + (q.points > 0 ? ' ok' : '') + ' pop'; }
  else { gap.textContent = ' '; gap.setAttribute('aria-label', 'Lücke'); }
  el.appendChild(gap);
  el.appendChild(document.createTextNode(parts[1]));
}

function renderOptions(q){
  const box = $('opts'); box.textContent = '';
  box.className = 'opts n' + q.options.length;
  q.options.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'opt'; b.textContent = s; b.dataset.s = s;
    if (q.wrong.indexOf(s) >= 0) { b.classList.add('wrong'); b.disabled = true; }
    if (q.done) { b.disabled = true; b.classList.add('done'); if (s === q.item.answer) b.classList.add('right'); }
    b.addEventListener('click', () => choose(s));
    box.appendChild(b);
  });
}

function renderTop(){
  const l = getLevel(state.level);
  $('progress').textContent = l.icon + ' ' + l.title + ' · Satz ' + (state.i + 1) + ' von ' + state.round.length;
  $('points').textContent = 'Punkte: ' + total(state.round);
  $('dots').innerHTML = state.round.map((q, k) =>
    '<span class="dot' + (k === state.i && !q.done ? ' now' : '') + (q.done ? ' p' + q.points : '') + '"></span>').join('');
}

function renderQuestion(){
  const q = state.round[state.i];
  $('pic').textContent = q.item.emoji;
  renderSentence(q); renderOptions(q); renderTop();
  const fb = $('feedback'); fb.className = 'feedback'; fb.textContent = '';
  $('nextBtn').hidden = true;
}

function choose(s){
  const q = state.round[state.i];
  const res = check(q, s);
  if (!res) return;
  const fb = $('feedback');
  if (res === 'correct') {
    fb.className = 'feedback ok'; fb.textContent = PRAISE_OK[Math.floor(Math.random() * PRAISE_OK.length)]; tone('ok');
  } else if (res === 'retry') {
    fb.className = 'feedback try'; fb.textContent = 'Fast! Versuch es noch einmal.'; tone('no');
  } else {
    fb.className = 'feedback show'; fb.textContent = 'Die richtige Silbe ist «' + q.item.answer + '».'; tone('no');
  }
  renderSentence(q); renderOptions(q); renderTop();
  if (q.done) {
    const nb = $('nextBtn'); nb.hidden = false;
    nb.textContent = state.i === state.round.length - 1 ? 'Zum Resultat ➜' : 'Weiter ➜';
    nb.focus({ preventScroll: true });
  }
}

function next(){
  if (synth) synth.cancel();
  if (state.i < state.round.length - 1) { state.i++; renderQuestion(); }
  else renderResult();
}

function renderResult(){
  const l = getLevel(state.level);
  const pts = total(state.round), max = state.round.length * 2, st = starsFor(pts, max);
  $('stars').innerHTML = [1, 2, 3].map(n => '<span class="star' + (n <= st ? '' : ' off') + '">★</span>').join('');
  $('stars').setAttribute('aria-label', st + ' von 3 Sternen');
  $('lvlname').textContent = l.icon + ' ' + l.title;
  $('score').textContent = 'Du hast ' + pts + ' von ' + max + ' Punkten.';
  const canGo = nextLevelAllowed(state.level, st);
  $('praise').textContent =
    st === 3 ? (state.level === LEVELS.length ? 'Wow, du bist ein echter Silben-Profi! 🏆' : 'Wow, super! Du kannst zur nächsten Stufe. 🏆') :
    st === 2 ? (canGo ? 'Gut gemacht! Du kannst zur nächsten Stufe. 💪' : 'Gut gemacht! Weiter so! 💪') :
    'Du hast fleissig geübt. Probier diese Stufe nochmals! 🌱';
  const missed = state.round.filter(q => q.points < 2);
  const box = $('practice'); box.textContent = '';
  if (missed.length) {
    const h = document.createElement('h2'); h.textContent = 'Diese Sätze üben wir noch:'; box.appendChild(h);
    const ul = document.createElement('ul');
    missed.forEach(q => {
      const li = document.createElement('li');
      const e = document.createElement('span'); e.className = 'e'; e.textContent = q.item.emoji; e.setAttribute('aria-hidden', 'true');
      const t = document.createElement('span');
      const parts = q.item.text.split('{}');
      const b = document.createElement('b'); b.textContent = q.item.answer;
      t.append(parts[0], b, parts[1]);
      const sm = document.createElement('small'); sm.textContent = q.points === 1 ? 'Beim 2. Versuch richtig' : 'Lösung wurde gezeigt';
      t.appendChild(sm);
      li.append(e, t); ul.appendChild(li);
    });
    box.appendChild(ul);
  }
  $('nextLvlBtn').hidden = !canGo;
  if (canGo) $('nextLvlBtn').textContent = 'Weiter zu ' + getLevel(state.level + 1).title + ' ' + getLevel(state.level + 1).icon;
  // Wer die nächste Stufe freigeschaltet hat, bekommt sie als Hauptknopf; sonst ist "Nochmals" der Hauptknopf.
  $('againBtn').className = canGo ? 'big second' : 'big';
  show('result');
}

function startRound(n){ state.level = n; state.round = newRound(n); state.i = 0; show('play'); renderQuestion(); }

renderLevels();
$('againBtn').addEventListener('click', () => startRound(state.level));
$('nextLvlBtn').addEventListener('click', () => startRound(state.level + 1));
$('menuBtn').addEventListener('click', () => { if (synth) synth.cancel(); show('start'); });
$('nextBtn').addEventListener('click', next);
$('readIntro').addEventListener('click', () => speak($('introText').textContent));
$('readSentence').addEventListener('click', () => {
  const q = state.round[state.i];
  speak(q.done ? fill(q.item.text, q.item.answer) : spokenWithGap(q.item.text));
});
$('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  $('soundBtn').setAttribute('aria-pressed', String(soundOn));
  $('soundBtn').textContent = soundOn ? '🔔 Töne an' : '🔕 Töne aus';
});
if (!synth) document.querySelectorAll('.speak').forEach(b => { b.hidden = true; });
