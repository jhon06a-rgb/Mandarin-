/* Escribir: orden de trazos con hanzi-writer (animación + modo práctica) sobre cuadrícula 米字格.
   app.js llama a Escribir.mount(contenedor, ayudas) al entrar en #/escribir y Escribir.unmount() al salir.
   La lista de caracteres está en CONTENT.escribir. La librería se carga desde el CDN solo al abrir la vista
   y el service worker la guarda (junto con los datos de trazos) para usarla sin conexión. */
window.Escribir = (() => {
'use strict';
const KEY = 'mandarinCanton.escribir';
const LIB = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
const DATA = ch => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${ch}.json`;

let H = null, root = null, writer = null, mode = 'anim', token = 0;
let P = load();

function load() {
  const d = { w: 0, c: 0, outline: true, done: {} }; // done[char] = { best: errores mínimos, n: veces }
  try { return { ...d, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { return d; }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }

let libP = null;
function loadLib() {
  if (window.HanziWriter) return Promise.resolve();
  if (libP) return libP;
  libP = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = LIB; s.async = true;
    s.onload = () => window.HanziWriter ? res() : rej(new Error('lib'));
    s.onerror = () => { libP = null; s.remove(); rej(new Error('lib')); };
    document.head.appendChild(s);
  });
  return libP;
}
const charCache = {};
function loadChar(ch, onLoad, onError) {
  if (charCache[ch]) return onLoad(charCache[ch]);
  fetch(DATA(ch)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => { charCache[ch] = d; onLoad(d); }).catch(onError);
}

const words = () => CONTENT.escribir || [];
const word = () => words()[P.w] || words()[0];
const chars = w => [...w.zh];
/* pinyin de cada carácter (si el número de sílabas coincide) */
function charPinyin(w) {
  const syl = (window.Tonos ? Tonos.split(w.pinyin) : []).filter(t => t.tone).map(t => t.text);
  return syl.length === chars(w).length ? syl : chars(w).map(() => '');
}
const cssVar = (n, f) => (getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f);

const GRID = `<svg class="mzg" viewBox="0 0 100 100" aria-hidden="true">
  <rect x="1" y="1" width="98" height="98" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <g stroke="currentColor" stroke-width=".6" stroke-dasharray="3 3">
  <line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/>
  <line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></g></svg>`;

function mount(el, helpers) {
  H = helpers; root = el;
  if (P.w >= words().length) P.w = 0;
  render();
}
function unmount() {
  token++;
  try { writer?.cancelQuiz?.(); } catch (e) {}
  writer = null; root = null;
}

function render() {
  const esc = H.esc, w = word(), cs = chars(w), pys = charPinyin(w);
  if (P.c >= cs.length) P.c = 0;
  const groups = [...new Set(words().map(x => x.g))];
  root.innerHTML = `
    <div class="row between wrap" style="gap:8px">
      <h1 style="margin:0">✍️ Escribir</h1>
      <a class="btn sm" href="#/pizarra">🖌️ Pizarra libre</a>
    </div>
    <p class="muted small" style="margin:6px 0 8px">Mira el orden de los trazos y luego escríbelo tú con el dedo. Si fallas un trazo dos veces, te muestra la pista.</p>
    <div class="card es-card">
      <div class="row between" style="align-items:flex-start">
        <div class="grow"><div class="zh xl">${cs.map((c, i) => `<span class="${i === P.c ? 'es-cur' : 'muted'}">${esc(c)}</span>`).join('')}</div>
          <div class="py">${H.pyIn(w.pinyin)}</div><div class="tr">${esc(w.es)}</div></div>
        <div class="row"><button class="icon-btn" data-eact="say">🔊</button><button class="icon-btn" data-eact="slow">🐢</button></div>
      </div>
      <div class="seg" style="margin-top:12px">
        <button class="${mode === 'anim' ? 'active' : ''}" data-eact="anim">▶️ Animar trazos</button>
        <button class="${mode === 'quiz' ? 'active' : ''}" data-eact="quiz">✍️ Practicar</button>
      </div>
      <div class="es-board-wrap">
        <div class="es-board" id="es-board">${GRID}<div id="es-target" class="es-target"></div></div>
      </div>
      <div class="es-status small" id="es-status"></div>
      <div class="row es-tools">
        <button class="btn sm" data-eact="prev" aria-label="Anterior">←</button>
        <button class="btn sm" data-eact="again">🔁 Repetir</button>
        <button class="btn sm ${P.outline ? 'on' : ''}" data-eact="outline">👁️ Contorno</button>
        <button class="btn sm" data-eact="next" aria-label="Siguiente">→</button>
      </div>
      <div class="small muted center" style="margin-top:6px">Carácter ${P.c + 1}/${cs.length}: <b>${esc(cs[P.c])}</b> ${pys[P.c] ? H.pyIn(pys[P.c]) : ''}
        ${P.done[cs[P.c]] ? ` · ✅ practicado ${P.done[cs[P.c]].n}× (mejor: ${P.done[cs[P.c]].best} errores)` : ''}</div>
    </div>
    <h3 style="margin-top:4px">Caracteres</h3><div class="es-chips">${groups.map(g => `<div class="es-group"><span class="small muted">${esc(g)}</span>
      <div class="es-row">${words().map((x, i) => x.g !== g ? '' : `<button class="es-chip ${i === P.w ? 'on' : ''} ${chars(x).every(c => P.done[c]) ? 'ok' : ''}" data-ew="${i}">${esc(x.zh)}</button>`).join('')}</div></div>`).join('')}</div>`;
  root.onclick = onClick;
  setup();
}

function status(html) { const s = root?.querySelector('#es-status'); if (s) s.innerHTML = html; }

async function setup() {
  const my = ++token;
  status('<span class="muted">Cargando…</span>');
  try { await loadLib(); } catch (e) {
    if (my !== token) return;
    status('⚠️ No se pudo cargar el módulo de trazos (hanzi-writer). Conéctate a internet una vez para que quede guardado sin conexión.');
    return;
  }
  if (my !== token || !root) return;
  const target = root.querySelector('#es-target');
  const size = Math.round(target.getBoundingClientRect().width) || 280;
  const ch = chars(word())[P.c];
  target.innerHTML = '';
  writer = HanziWriter.create(target, ch, {
    width: size, height: size, padding: Math.round(size * 0.06),
    showOutline: P.outline, showCharacter: false,
    strokeColor: cssVar('--text', '#111'), outlineColor: cssVar('--line', '#ccc'),
    radicalColor: null, highlightColor: cssVar('--gold', '#f6b93b'), drawingColor: cssVar('--red', '#e33'),
    drawingWidth: Math.max(14, size / 18), strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
    showHintAfterMisses: 2, highlightOnComplete: true,
    charDataLoader: (c, onLoad, onErr) => loadChar(c, onLoad, () => {
      if (my === token) status('⚠️ No se pudieron descargar los trazos de este carácter. Revisa tu conexión.');
      onErr?.();
    }),
    onLoadCharDataSuccess: () => { if (my === token) start(); }
  });
}

function start() {
  if (!writer) return;
  if (mode === 'anim') {
    status('Mira el orden de los trazos…');
    writer.showCharacter({ duration: 0 });
    writer.hideCharacter({ duration: 0 });
    writer.animateCharacter({ onComplete: () => status('✅ Toca <b>🔁 Repetir</b> para verlo otra vez o <b>✍️ Practicar</b> para escribirlo.') });
  } else quiz();
}

function quiz() {
  const ch = chars(word())[P.c];
  status('Escribe el carácter trazo por trazo en la cuadrícula.');
  writer.hideCharacter({ duration: 0 });
  if (P.outline) writer.showOutline(); else writer.hideOutline();
  writer.quiz({
    onMistake: d => status(`❌ Ese no es el trazo ${d.strokeNum + 1}. ${d.mistakesOnStroke >= 2 ? 'Mira la pista.' : 'Inténtalo otra vez.'}`),
    onCorrectStroke: d => status(`✅ Trazo ${d.strokeNum + 1} correcto · quedan ${d.strokesRemaining}`),
    onComplete: d => {
      const m = d.totalMistakes, stars = m === 0 ? 3 : m <= 2 ? 2 : 1;
      const prev = P.done[ch];
      P.done[ch] = { best: prev ? Math.min(prev.best, m) : m, n: (prev?.n || 0) + 1 };
      save();
      H.addXP?.(stars + (prev ? 0 : 3));
      if (stars === 3) H.confetti?.();
      const cs = chars(word()), last = P.c >= cs.length - 1;
      status(`<b>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</b> ${m === 0 ? '¡Perfecto, sin errores!' : `${m} ${m === 1 ? 'error' : 'errores'}.`}
        <div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" data-eact="again">🔁 Otra vez</button>
        <button class="btn sm primary" data-eact="next">${last ? 'Siguiente palabra →' : 'Siguiente carácter →'}</button></div>`);
    }
  });
}

function go(d) {
  const cs = chars(word()), n = words().length;
  P.c += d;
  if (P.c >= cs.length) { P.w = (P.w + 1) % n; P.c = 0; }
  else if (P.c < 0) { P.w = (P.w - 1 + n) % n; P.c = chars(word()).length - 1; }
  save(); render();
}

function onClick(e) {
  const chip = e.target.closest('[data-ew]');
  if (chip) { P.w = +chip.dataset.ew; P.c = 0; save(); render(); root?.querySelector('.es-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const b = e.target.closest('[data-eact]'); if (!b) return;
  const a = b.dataset.eact, w = word();
  if (a === 'say' || a === 'slow') H.speak(w.zh, a === 'slow', b);
  else if (a === 'anim' || a === 'quiz') { mode = a; render(); }
  else if (a === 'again') { try { writer?.cancelQuiz(); } catch (er) {} start(); }
  else if (a === 'outline') { P.outline = !P.outline; save(); b.classList.toggle('on', P.outline); if (writer) P.outline ? writer.showOutline() : writer.hideOutline(); }
  else if (a === 'next') go(1);
  else if (a === 'prev') go(-1);
}

return { mount, unmount, LIB, DATA };
})();
