/* Pizarra: práctica de escritura de caracteres en cuadrícula 米字格.
   app.js llama a Pizarra.mount(contenedor, ayudas) al entrar en #/pizarra
   y a Pizarra.unmount() al salir. El contenido está en CONTENT.writing. */
window.Pizarra = (() => {
'use strict';
const KEY = 'mandarinCanton.pizarra';
const MAX_ATTEMPTS = 80;

let H = null;          // ayudas de app.js: { esc, tr, speak, toast }
let P = load();        // estado guardado
let root, board, canvas, ctx, guideEl, ro;
let strokes = [];      // [{ pts:[{x,y,w}] }] en coordenadas 0..1
let drawing = null;    // pointerId activo
let penSeen = false;   // si se usa lápiz, se ignoran toques (rechazo de palma)
let size = 0, dpr = 1, lastClear = 0;

function load() {
  const d = { lesson: 0, w: 0, c: 0, guide: true, attempts: [] };
  try { return { ...d, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { return d; }
}
function save() {
  for (let i = 0; i < 4; i++) {
    try { localStorage.setItem(KEY, JSON.stringify(P)); return; }
    catch (e) { P.attempts = P.attempts.slice(0, Math.floor(P.attempts.length / 2)); }
  }
}

const lesson = () => CONTENT.writing[P.lesson] || CONTENT.writing[0];
const word = () => lesson().words[P.w] || lesson().words[0];
const char = () => word().chars[P.c] || word().chars[0];
function clampPos() {
  const ws = lesson().words;
  P.w = ((P.w % ws.length) + ws.length) % ws.length;
  if (P.c >= word().chars.length || P.c < 0) P.c = 0;
}

/* ---------------- Dibujo ---------------- */
const inkColor = () => getComputedStyle(board).getPropertyValue('--ink').trim() || '#111';

function drawStroke(c, s, S, color) {
  const p = s.pts;
  c.strokeStyle = c.fillStyle = color;
  c.lineCap = 'round'; c.lineJoin = 'round';
  if (p.length === 1) {
    c.beginPath(); c.arc(p[0].x * S, p[0].y * S, p[0].w * S / 2, 0, Math.PI * 2); c.fill(); return;
  }
  for (let i = 1; i < p.length; i++) drawSeg(c, p, i, S);
}
// Segmento suavizado entre puntos medios (curva cuadrática); el grosor sigue la presión.
function drawSeg(c, p, i, S) {
  const a = p[i - 2] || p[i - 1], b = p[i - 1], d = p[i];
  const m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const m2 = { x: (b.x + d.x) / 2, y: (b.y + d.y) / 2 };
  c.lineWidth = Math.max(0.6, ((b.w + d.w) / 2) * S);
  c.beginPath();
  c.moveTo((i === 1 ? b.x : m1.x) * S, (i === 1 ? b.y : m1.y) * S);
  c.quadraticCurveTo(b.x * S, b.y * S, m2.x * S, m2.y * S);
  c.stroke();
}
function redraw() {
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);
  const col = inkColor();
  strokes.forEach(s => drawStroke(ctx, s, size, col));
}
function resize() {
  const r = board.getBoundingClientRect();
  size = Math.round(r.width);
  if (!size) return;
  dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = size * dpr; canvas.height = size * dpr;
  guideEl.style.fontSize = Math.round(size * 0.78) + 'px';
  redraw();
}

function point(e) {
  const r = canvas.getBoundingClientRect();
  const base = 0.034; // grosor base (fracción del tablero)
  let w = base;
  if (e.pointerType === 'pen') {
    const pr = e.pressure || 0.5;
    w = base * (0.3 + 1.4 * pr);
  }
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, w };
}

function onDown(e) {
  if (e.pointerType === 'pen') penSeen = true;
  // Botones del lápiz / ratón: derecho (o borrador del lápiz) = borrar, medio = guía
  if (e.button === 2 || e.button === 5) { e.preventDefault(); clearBoard(); return; }
  if (e.button === 1) { e.preventDefault(); toggleGuide(); return; }
  if (e.button !== 0) return;
  if (e.pointerType === 'touch' && penSeen) return;
  if (drawing !== null) return; // un solo trazo a la vez (evita dos dedos)
  e.preventDefault();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  drawing = e.pointerId;
  const s = { pts: [point(e)] };
  strokes.push(s);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawStroke(ctx, s, size, inkColor());
}
function onMove(e) {
  if (drawing !== e.pointerId) return;
  e.preventDefault();
  const s = strokes[strokes.length - 1];
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  const col = inkColor();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.strokeStyle = col;
  for (const ev of (evs.length ? evs : [e])) {
    const pt = point(ev), prev = s.pts[s.pts.length - 1];
    if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 0.002) continue;
    pt.w = prev.w * 0.6 + pt.w * 0.4; // suaviza cambios bruscos de presión
    s.pts.push(pt);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    drawSeg(ctx, s.pts, s.pts.length - 1, size);
  }
}
function onUp(e) {
  if (drawing !== e.pointerId) return;
  drawing = null;
  redraw(); // repinta limpio con el trazo completo suavizado
}

/* ---------------- Intentos ---------------- */
function thumbnail() {
  const S = 140, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#fffaf0'; g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(220,40,50,.55)'; g.lineWidth = 2; g.strokeRect(1, 1, S - 2, S - 2);
  g.setLineDash([4, 4]); g.lineWidth = 1; g.strokeStyle = 'rgba(220,40,50,.4)';
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(S, S); g.moveTo(S, 0); g.lineTo(0, S);
  g.moveTo(S / 2, 0); g.lineTo(S / 2, S); g.moveTo(0, S / 2); g.lineTo(S, S / 2);
  g.stroke(); g.setLineDash([]);
  strokes.forEach(s => drawStroke(g, s, S, '#1b1b1b'));
  return c.toDataURL('image/png');
}
function saveAttempt() {
  if (!strokes.length) return false;
  P.attempts.unshift({ ch: char().c, word: word().zh, t: Date.now(), n: strokes.length, img: thumbnail() });
  P.attempts = P.attempts.slice(0, MAX_ATTEMPTS);
  save();
  return true;
}

/* ---------------- Acciones ---------------- */
function clearBoard() {
  const now = Date.now();
  if (now - lastClear < 350) return; // el lápiz puede disparar pointerdown + contextmenu
  lastClear = now;
  const saved = saveAttempt();
  strokes = []; drawing = null; redraw();
  if (saved) { renderAttempts(); H.toast('🖼️ Intento guardado en “Mis intentos”'); }
}
function undo() { strokes.pop(); redraw(); }
function toggleGuide() {
  P.guide = !P.guide; save();
  guideEl.classList.toggle('off', !P.guide);
  root.querySelector('[data-pz="guide"]')?.classList.toggle('on', P.guide);
}
function go(dw, dc = 0) {
  if (saveAttempt()) renderAttempts();
  strokes = []; drawing = null;
  if (dw) { P.w += dw; P.c = 0; }
  if (dc) {
    P.c += dc;
    if (P.c >= word().chars.length) { P.c = 0; P.w += 1; }
  }
  clampPos(); save();
  renderCard();
  guideEl.textContent = char().c;
  redraw();
}

/* ---------------- Render ---------------- */
function renderCard() {
  const w = word(), ch = char(), L = lesson();
  const { esc, tr } = H;
  root.querySelector('#pz-card').innerHTML = `
    <div class="row between small muted pz-top"><span>${esc(L.title)}</span><span>Palabra ${P.w + 1}/${L.words.length}</span></div>
    <div class="pz-head">
      <div class="pz-word" lang="zh-CN">${[...w.chars].map((c, i) => `<span class="${i === P.c ? 'cur' : ''}" data-pz="char" data-i="${i}" title="Practicar ${esc(c.c)}">${esc(c.c)}</span>`).join('')}</div>
      <div class="grow">
        <div class="py pz-py">${window.pyIn ? pyIn(w) : esc(w.pinyin ?? w.py)}</div>
        <div class="pz-mean">${esc(tr(w))}</div>
      </div>
      <div class="pz-say">
        <button class="icon-btn sm" data-pz="say" data-t="${esc(w.zh)}" title="Escuchar">🔊</button>
        <button class="icon-btn sm" data-pz="say" data-t="${esc(w.zh)}" data-slow="1" title="Más lento">🐢</button>
      </div>
    </div>
    <div class="pz-stroke" data-pz="more">
      <div class="row" style="gap:8px;margin-bottom:2px"><b class="pz-ch" lang="zh-CN">${esc(ch.c)}</b>
        <span class="py" style="margin:0">${window.pyIn ? pyIn(ch) : esc(ch.pinyin ?? ch.py)}</span><span class="tag">${ch.n} ${ch.n === 1 ? 'trazo' : 'trazos'}</span>
        ${w.chars.length > 1 ? `<span class="small muted">carácter ${P.c + 1}/${w.chars.length}</span>` : ''}</div>
      <div class="small pz-order">${esc(ch.o)}</div>
    </div>`;
}
function renderAttempts() {
  const box = root?.querySelector('#pz-attempts'); if (!box) return;
  const only = root.querySelector('#pz-only')?.checked;
  const list = only ? P.attempts.filter(a => a.ch === char().c) : P.attempts;
  const fmt = t => new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'short' });
  box.innerHTML = list.length
    ? `<div class="pz-thumbs">${list.map(a => `<figure><img src="${a.img}" alt="Intento de ${H.esc(a.ch)}"><figcaption><b lang="zh-CN">${H.esc(a.ch)}</b> · ${fmt(a.t)}</figcaption></figure>`).join('')}</div>`
    : '<p class="small muted">Aún no hay intentos. Se guardan solos al borrar o al cambiar de carácter o palabra.</p>';
  root.querySelector('#pz-count').textContent = P.attempts.length;
}

const GRID = `<svg class="pz-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <rect x="0.6" y="0.6" width="98.8" height="98.8" fill="none" stroke="var(--grid)" stroke-width="1.2" stroke-dasharray="2.2 1.6" vector-effect="non-scaling-stroke"/>
  <g stroke="var(--grid)" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" opacity=".85">
    <line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/>
    <line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/>
  </g></svg>`;

function mount(el, helpers) {
  H = helpers; root = el; P = load(); clampPos();
  strokes = []; drawing = null;
  el.innerHTML = `
    <div class="pz">
      <aside class="card pz-card" id="pz-card"></aside>
      <div class="pz-main">
        <div class="pz-board" id="pz-board">
          ${GRID}
          <div class="pz-guide ${P.guide ? '' : 'off'}" id="pz-guide" lang="zh-CN" aria-hidden="true">${H.esc(char().c)}</div>
          <canvas id="pz-canvas" aria-label="Área de escritura"></canvas>
        </div>
        <div class="pz-tools">
          <button class="btn" data-pz="prev" title="Palabra anterior (←)">◀<span>Anterior</span></button>
          <button class="btn" data-pz="clear" title="Borrar (B · clic derecho)">🧽<span>Borrar</span></button>
          <button class="btn" data-pz="undo" title="Deshacer último trazo">↩️<span>Deshacer</span></button>
          <button class="btn ${P.guide ? 'on' : ''}" data-pz="guide" title="Mostrar/ocultar guía (G · clic medio)">👁️<span>Guía</span></button>
          <button class="btn primary" data-pz="nextChar" title="Siguiente carácter (C)">✍️<span>Sig. carácter</span></button>
          <button class="btn" data-pz="next" title="Palabra siguiente (→)">▶<span>Siguiente</span></button>
        </div>
        <p class="small muted center pz-help">Lápiz: clic derecho = borrar · clic medio = guía. Teclado: ← → palabra · B borrar · G guía · C carácter</p>
      </div>
    </div>
    <div class="card">
      <div class="row between wrap"><h3 style="margin:0">🖼️ Mis intentos (<span id="pz-count">0</span>)</h3>
        <div class="row" style="gap:8px">
          <label class="row small muted">Solo este carácter <span class="switch"><input type="checkbox" id="pz-only"><span></span></span></label>
          <button class="btn sm" data-pz="wipe">🗑️</button></div></div>
      <div id="pz-attempts" style="margin-top:10px"></div>
    </div>`;
  board = el.querySelector('#pz-board');
  canvas = el.querySelector('#pz-canvas');
  guideEl = el.querySelector('#pz-guide');
  ctx = canvas.getContext('2d');
  renderCard(); renderAttempts();

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('contextmenu', e => { e.preventDefault(); clearBoard(); });
  canvas.addEventListener('auxclick', e => e.preventDefault());
  el.querySelector('#pz-only').onchange = renderAttempts;
  el.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  ro = new ResizeObserver(resize); ro.observe(board);
  resize();
  document.fonts?.ready.then(resize);
}
function unmount() {
  if (!root) return;
  saveAttempt();
  document.removeEventListener('keydown', onKey);
  ro?.disconnect();
  root = board = canvas = ctx = guideEl = null;
  strokes = [];
}
function onClick(e) {
  const b = e.target.closest('[data-pz]'); if (!b) return;
  const a = b.dataset.pz;
  if (a === 'prev') go(-1);
  else if (a === 'next') go(1);
  else if (a === 'clear') clearBoard();
  else if (a === 'undo') undo();
  else if (a === 'guide') toggleGuide();
  else if (a === 'nextChar') go(0, 1);
  else if (a === 'char') { const i = +b.dataset.i; if (i !== P.c) go(0, i - P.c); }
  else if (a === 'more') b.classList.toggle('open');
  else if (a === 'say') H.speak(b.dataset.t, !!b.dataset.slow);
  else if (a === 'wipe' && P.attempts.length && confirm('¿Borrar todos tus intentos guardados?')) { P.attempts = []; save(); renderAttempts(); }
}
function onKey(e) {
  if (!root || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  const k = e.key.toLowerCase();
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (k === 'b') clearBoard();
  else if (k === 'g') toggleGuide();
  else if (k === 'c') go(0, 1);
}

return { mount, unmount };
})();
