/* Mandarín Cantón — lógica de la app (sin dependencias). El contenido está en content.js */
(() => {
'use strict';
const C = window.CONTENT;
const app = document.getElementById('app');
const KEY = 'mandarinCanton.v1';
const DAY = 86400000;

/* ================= Utilidades ================= */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const todayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / DAY);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LANGS = { es: 'Español', en: 'English', fr: 'Français' };

/* ================= Estado / progreso ================= */
const defaults = () => ({
  settings: { lang: 'es', showPinyin: true, rate: 0.9, slowRate: 0.6, audioV: 2, voiceURI: '', hint: 'zh', autoplay: true, trip: '', newPerDay: 10, theme: 'dark', toneColors: true },
  xp: 0,
  streak: { count: 0, best: 0, last: null },
  days: {},          // 'YYYY-MM-DD': { xp, daily }
  scen: {},          // id: { heard:[], quiz:0, speak:{}, role:0 }
  cards: {},         // cardId: { iv, ef, due, reps, lapses }
  newSeen: {},       // 'YYYY-MM-DD': n
  saved: [],         // frases guardadas (zh)
  haggle: { best: 0, games: 0 },
  calc: { price: 80, qty: 500, cl: '件', disc: 10, dtype: 'pct', rate: 550 },
  imit: {},          // zh: { n, eval, last }  (tus imitaciones)
  clases: []         // clases creadas en la app
});
let S = load();
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw) {
      const d = defaults();
      const st = { ...d, ...raw, settings: { ...d.settings, ...raw.settings }, streak: { ...d.streak, ...raw.streak }, haggle: { ...d.haggle, ...raw.haggle }, calc: { ...d.calc, ...raw.calc } };
      if (!raw.settings?.audioV) { st.settings.rate = 0.9; st.settings.slowRate = 0.6; st.settings.audioV = 2; } // nuevas velocidades por defecto
      return st;
    }
  } catch (e) {}
  return defaults();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} updateTop(); }
const tr = o => (o && (o[S.settings.lang] || o.es)) || '';
const scenState = id => (S.scen[id] ||= { heard: [], quiz: 0, speak: {}, role: 0 });

function addXP(n, msg) {
  if (!n) return;
  const before = levelInfo().idx;
  S.xp += n;
  const d = (S.days[todayStr()] ||= { xp: 0, daily: false });
  d.xp += n;
  save();
  const after = levelInfo().idx;
  if (after > before) { confetti(); toast(`🎉 ¡Subiste a nivel ${after + 1}: ${C.levels[after].name}!`, 3200); }
  else if (msg) toast(msg);
}
function levelInfo(xp = S.xp) {
  let idx = 0;
  C.levels.forEach((l, i) => { if (xp >= l.xp) idx = i; });
  const cur = C.levels[idx], next = C.levels[idx + 1];
  const pct = next ? Math.round((xp - cur.xp) / (next.xp - cur.xp) * 100) : 100;
  return { idx, level: idx + 1, cur, next, pct };
}
function streakAlive() {
  if (!S.streak.last) return 0;
  const diff = dayDiff(S.streak.last, todayStr());
  return diff <= 1 ? S.streak.count : 0;
}
function completeDaily() {
  const t = todayStr();
  const d = (S.days[t] ||= { xp: 0, daily: false });
  if (d.daily) return false;
  d.daily = true;
  if (S.streak.last && dayDiff(S.streak.last, t) === 1) S.streak.count += 1;
  else if (S.streak.last !== t) S.streak.count = 1;
  S.streak.last = t;
  S.streak.best = Math.max(S.streak.best, S.streak.count);
  save();
  return true;
}
function updateTop() {
  try { const n = pendingToday().total, el = document.querySelector('[data-nav="tarjetas"]'); if (el) { let b = el.querySelector('.nav-badge'); if (!b) { b = document.createElement('b'); b.className = 'nav-badge'; el.appendChild(b); } b.textContent = n > 99 ? '99+' : n; b.hidden = !n; } } catch (e) {}
  document.getElementById('top-streak').textContent = `🔥 ${streakAlive()}`;
  document.getElementById('top-xp').textContent = `⭐ ${S.xp}`;
}

/* ================= Tema claro / oscuro ================= */
const mqLight = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
function applyTheme() {
  const t = S.settings.theme === 'auto' ? (mqLight?.matches ? 'light' : 'dark') : S.settings.theme;
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f6f3ee' : '#0e1014');
}
mqLight?.addEventListener?.('change', () => { if (S.settings.theme === 'auto') applyTheme(); });
applyTheme();

/* ================= UI helpers ================= */
let toastT;
function toast(msg, ms = 2000) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const colors = ['#ef4a52', '#f6b93b', '#2fd18b', '#5aa9ff', '#fff'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * .5 + 's';
    p.style.animationDuration = 1.2 + Math.random() * 1.2 + 's';
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3000);
}
/* Pinyin coloreado por tono (js/tonos.js) */
const pyIn = p => { const t = typeof p === 'string' ? p : (p.pinyin ?? p.py); return S.settings.toneColors && window.Tonos ? Tonos.html(t) : esc(t); };
window.pyIn = pyIn;
const pyHTML = p => S.settings.showPinyin ? `<div class="py">${pyIn(p)}</div>` : '';
const starsHTML = n => '★'.repeat(n) + '<span class="muted">' + '★'.repeat(3 - n) + '</span>';
const bar = (pct, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;

/* ================= Voz (TTS) ================= */
const TTS = {
  ok: 'speechSynthesis' in window,
  voices: [],
  loaded: false,
  init() {
    if (!this.ok) { setTimeout(voiceWarn, 300); return; }
    const load = () => { this.voices = speechSynthesis.getVoices(); if (this.voices.length) this.loaded = true; voiceWarn(); };
    load();
    speechSynthesis.addEventListener?.('voiceschanged', load);
    setTimeout(() => { this.loaded = true; load(); }, 1500); // algunos navegadores tardan en listar las voces
  },
  zhVoices() {
    return this.voices.filter(v => /^(zh|cmn)/i.test(v.lang) && !/(HK|yue|TW)/i.test(v.lang + v.name))
      .concat(this.voices.filter(v => /^(zh|cmn)/i.test(v.lang) && /(HK|yue|TW)/i.test(v.lang + v.name)));
  },
  hasZh() { return this.ok && this.zhVoices().length > 0; },
  /* Solo es seguro avisar si el dispositivo lista voces y ninguna es china (algunos Android no listan nada y aun así hablan chino). */
  noZh() { return this.ok && this.loaded && this.voices.length > 0 && !this.hasZh(); },
  voice() {
    const zh = this.zhVoices();
    return zh.find(v => v.voiceURI === S.settings.voiceURI) || zh.find(v => /zh[-_]CN/i.test(v.lang)) || zh[0] || null;
  },
  /* slow=false → velocidad normal (0.9 por defecto) · slow=true → lenta (0.6) */
  speak(text, slow = false, btn) {
    if (!this.ok) { toast('Tu navegador no tiene voz (síntesis de habla).'); return Promise.resolve(); }
    if (this.noZh() && !localGet('voiceToast')) { localSet('voiceToast', 1); toast('⚠️ Sin voz china: puede sonar raro (Ajustes → Voz)', 3000); }
    document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    btn?.classList.add('speaking');
    return new Promise(res => {
      const done = () => { btn?.classList.remove('speaking'); res(); };
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = this.voice();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'zh-CN';
      u.rate = slow ? S.settings.slowRate : S.settings.rate;
      u.onend = u.onerror = done;
      setTimeout(() => speechSynthesis.speak(u), 40);
      setTimeout(done, 15000);
    });
  }
};
const VOICE_HELP = 'Android: Ajustes → Sistema → Idioma → Texto a voz → Google → instala “Chino (China continental)”. iPhone/iPad: Ajustes → Accesibilidad → Contenido leído → Voces → Chino (China continental). Windows: Configuración → Hora e idioma → Voz → Agregar voces → Chino (simplificado). Después recarga la app.';
function voiceWarn() {
  const el = document.getElementById('voice-warn'); if (!el) return;
  const hidden = (() => { try { return sessionStorage.getItem('mc.voiceWarn') === '0'; } catch (e) { return false; } })();
  const show = !hidden && (!TTS.ok || TTS.noZh());
  el.hidden = !show;
  if (show) el.innerHTML = `<div class="grow"><b>🔇 ${TTS.ok ? 'No hay voz china (zh-CN) en este dispositivo' : 'Este navegador no puede leer en voz alta'}.</b>
    <div class="small">${TTS.ok ? `El audio puede sonar con acento o no sonar. <details><summary>Cómo instalarla</summary>${VOICE_HELP}</details>` : 'Prueba con Chrome, Edge o Safari.'}</div></div>
    <button class="icon-btn" data-act="hideVoiceWarn" aria-label="Cerrar aviso">✕</button>`;
}
TTS.init();

/* ================= Reconocimiento de voz ================= */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let currentRec = null;
function recognize() {
  return new Promise((resolve, reject) => {
    if (!SR) return reject('unsupported');
    try { speechSynthesis.cancel(); } catch (e) {}
    const r = new SR();
    r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    let done = false;
    r.onresult = e => { done = true; resolve([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => { done = true; reject(e.error || 'error'); };
    r.onend = () => { if (!done) reject('no-speech'); currentRec = null; };
    currentRec = r;
    r.start();
  });
}
const SR_ERR = {
  'not-allowed': 'Permiso de micrófono denegado. Actívalo en los ajustes del navegador.',
  'service-not-allowed': 'El reconocimiento de voz no está permitido en este navegador.',
  'no-speech': 'No te escuché. Toca el micrófono y habla cerca del teléfono.',
  'audio-capture': 'No se encontró micrófono.',
  'network': 'El reconocimiento de voz necesita internet.',
  'unsupported': 'Tu navegador no tiene reconocimiento de voz. Usa Chrome (Android) o Safari (iPhone).'
};

/* --- Comparación de pronunciación --- */
const DIG = '零一二三四五六七八九';
function num2cn(n) {
  n = parseInt(n, 10);
  if (isNaN(n)) return '';
  if (n === 0) return '零';
  if (n >= 100000000) return String(n);
  const part = x => { // 0..9999
    const units = ['', '十', '百', '千']; let s = '', zero = false;
    const ds = String(x).padStart(4, '0').split('').map(Number);
    ds.forEach((d, i) => {
      const u = units[3 - i];
      if (d === 0) { zero = s.length > 0; } else { if (zero) s += '零'; zero = false; s += DIG[d] + u; }
    });
    return s;
  };
  let out = '';
  const wan = Math.floor(n / 10000), rest = n % 10000;
  if (wan) out += part(wan) + '万';
  if (rest) out += (wan && rest < 1000 ? '零' : '') + part(rest);
  if (out.startsWith('一十')) out = out.slice(1);
  return out;
}
function normZh(s) {
  return String(s)
    .replace(/\d+/g, m => num2cn(m))
    .replace(/[\s\p{P}\p{S}]/gu, '')
    .toLowerCase();
}
const eqChar = (a, b) => a === b || ((a === '两' || a === '二') && (b === '两' || b === '二'));
function lcsMatch(t, r) {
  const n = t.length, m = r.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    dp[i][j] = eqChar(t[i - 1], r[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const matched = new Array(n).fill(false);
  let i = n, j = m;
  while (i > 0 && j > 0) {
    if (eqChar(t[i - 1], r[j - 1])) { matched[i - 1] = true; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
  }
  return { len: dp[n][m], matched };
}
function scoreSpeech(target, alts) {
  const t = [...normZh(target)];
  let best = { score: 0, heard: alts[0] || '', matched: new Array(t.length).fill(false) };
  for (const a of alts) {
    const r = [...normZh(a)];
    if (!r.length) continue;
    const { len, matched } = lcsMatch(t, r);
    const score = (2 * len) / (t.length + r.length);
    if (score > best.score) best = { score, heard: a, matched };
  }
  best.stars = best.score >= 0.9 ? 3 : best.score >= 0.7 ? 2 : best.score >= 0.45 ? 1 : 0;
  best.chars = [...normZh(target)].map((c, i) => `<span class="${best.matched[i] ? 'ok' : 'miss'}">${esc(c)}</span>`).join('');
  return best;
}
const VERDICT = ['Inténtalo de nuevo 💪', 'Se entiende, ¡sigue practicando!', '¡Muy bien!', '¡Excelente pronunciación! 🎯'];

/* Widget de micrófono reutilizable.
   Botón: data-act="mic" data-zh="..." data-out="idDelResultado" [data-key="scen|idx"] */
async function runMic(btn) {
  const target = btn.dataset.zh;
  const out = document.getElementById(btn.dataset.out);
  if (currentRec) { try { currentRec.stop(); } catch (e) {} return; }
  if (!SR) { out.innerHTML = selfEvalHTML(btn); return; }
  btn.classList.add('listening'); const ico = btn.querySelector('span') || btn, old = ico.textContent; ico.textContent = '👂';
  out.innerHTML = '<div class="score-box muted small">Escuchando… di la frase en chino</div>';
  try {
    const alts = await recognize();
    const r = scoreSpeech(target, alts);
    out.innerHTML = `<div class="score-box">
      <div class="row between"><span class="stars">${starsHTML(r.stars)}</span><b>${Math.round(r.score * 100)}%</b></div>
      <div>${VERDICT[r.stars]}</div>
      <div class="chars">${r.chars}</div>
      <div class="small muted">Escuché: <span style="font-family:var(--zh)">${esc(r.heard) || '—'}</span></div></div>`;
    onSpeechScore(btn, r.stars);
  } catch (err) {
    out.innerHTML = `<div class="score-box small">${esc(SR_ERR[err] || 'Error: ' + err)}</div>` + (err === 'unsupported' || err === 'service-not-allowed' ? selfEvalHTML(btn) : '');
  } finally {
    btn.classList.remove('listening'); ico.textContent = old; currentRec = null;
  }
}
function selfEvalHTML(btn) {
  return `<div class="score-box small"><div class="muted">Sin reconocimiento de voz: escucha, repite en voz alta y autoevalúate.</div>
    <div class="row wrap" style="margin-top:8px">
      <button class="btn sm" data-act="selfEval" data-stars="3" data-key="${esc(btn.dataset.key || '')}">😀 Bien</button>
      <button class="btn sm" data-act="selfEval" data-stars="2" data-key="${esc(btn.dataset.key || '')}">😐 Regular</button>
      <button class="btn sm" data-act="selfEval" data-stars="0" data-key="${esc(btn.dataset.key || '')}">😕 Mal</button>
    </div></div>`;
}
function onSpeechScore(btn, stars) {
  const key = btn.dataset.key;
  if (key) {
    const [sid, idx] = key.split('|');
    const st = scenState(sid);
    const prev = st.speak[idx] || 0;
    if (stars > prev) { st.speak[idx] = stars; save(); if (stars >= 2 && prev < 2) addXP(5, '+5 ⭐ pronunciación'); }
  }
  if (btn.dataset.hook && hooks[btn.dataset.hook]) hooks[btn.dataset.hook](stars);
}
const hooks = {};

/* ================= Mostrar al vendedor (pantalla completa) ================= */
const showAttrs = p => `data-act="show" data-zh="${esc(p.zh)}" data-py="${esc(p.pinyin ?? p.py ?? '')}" data-es="${esc(p.es ?? tr(p))}"`;
/* Barra de acciones con etiqueta: [['say', '🔊', 'Oír', attrs], …] */
const actBar = items => `<div class="acts" style="--n:${items.length}">${items.map(([icon, label, attrs, cls = '']) => `<button class="act ${cls}" ${attrs} aria-label="${label}"><span>${icon}</span>${label}</button>`).join('')}</div>`;
const showBtn = (p, cls = 'icon-btn') => `<button class="${cls}" ${showAttrs(p)} title="Mostrar al vendedor">📢</button>`;
function showToSeller({ zh, py, es: sp }) {
  closeShow();
  const ov = document.createElement('div');
  ov.className = 'overlay show-seller';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Mostrar al vendedor');
  ov.innerHTML = `
    <div class="ss-top"><button class="ss-btn" data-act="showClose" aria-label="Cerrar">✕</button>
      <span class="ss-hint">Muestra esta pantalla al vendedor</span>
      <button class="ss-btn" data-act="showRotate" aria-label="Girar">⟳</button></div>
    <div class="ss-body" data-act="showClose">
      <div class="ss-zh" lang="zh-CN">${esc(zh)}</div>
      ${py ? `<div class="ss-py">${pyIn(py)}</div>` : ''}
      ${sp ? `<div class="ss-es">${esc(sp)}</div>` : ''}
    </div>
    <div class="ss-bottom"><button class="btn primary" data-act="say" data-zh="${esc(zh)}">🔊 Reproducir</button>
      <button class="btn" data-act="say" data-slow="1" data-zh="${esc(zh)}">🐢 Lento</button></div>`;
  document.body.appendChild(ov);
  document.body.classList.add('noscroll');
  fitShow();
  try { navigator.wakeLock?.request('screen').then(l => { ov._lock = l; }).catch(() => {}); } catch (e) {}
}
function fitShow() {
  const ov = document.querySelector('.show-seller'); if (!ov) return;
  const el = ov.querySelector('.ss-zh'), body = ov.querySelector('.ss-body');
  const W = body.clientWidth * 0.94, H = body.clientHeight * (ov.querySelector('.ss-py') ? 0.58 : 0.8);
  const n = Math.max(1, [...el.textContent.replace(/[，。！？、,.!?\s]/g, '')].length + 0.6);
  let best = 16;
  for (let lines = 1; lines <= 5; lines++) best = Math.max(best, Math.min(W / Math.ceil(n / lines), H / lines / 1.15));
  el.style.fontSize = Math.floor(best) + 'px';
}
function closeShow() {
  const ov = document.querySelector('.show-seller'); if (!ov) return;
  try { ov._lock?.release(); } catch (e) {}
  ov.remove(); document.body.classList.remove('noscroll');
}
window.addEventListener('resize', fitShow);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeShow(); });

/* ================= Tarjetas: repaso espaciado ================= */
function allDecks() {
  const decks = C.decks.slice();
  const savedCards = [];
  C.scenarios.forEach(s => s.phrases.forEach(p => { if (S.saved.includes(p.zh)) savedCards.push(p); }));
  decks.push({ id: 'mis-frases', icon: '⭐', title: 'Mis frases guardadas', cards: savedCards, custom: true });
  allClases().forEach(c => c.items.length && decks.push({ id: 'clase-' + c.id, icon: '📚', title: c.titulo, cards: c.items }));
  return decks;
}
const cardId = (deck, c) => deck.id + ':' + c.zh;
/* SM-2 simplificado. Estado por tarjeta: { iv (días), ef (facilidad), reps, lapses, due (ms) }.
   Notas: 0 Otra vez · 1 Difícil · 2 Bien · 3 Fácil. Se repasa todo lo que vence HOY. */
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
function deckStats(deck) {
  const eod = endOfToday(); let nw = 0, due = 0, learned = 0;
  deck.cards.forEach(c => {
    const st = S.cards[cardId(deck, c)];
    if (!st) nw++; else { if (st.due <= eod) due++; if (st.iv >= 7) learned++; }
  });
  return { nw, due, learned, total: deck.cards.length };
}
function newLeftToday() { return Math.max(0, S.settings.newPerDay - (S.newSeen[todayStr()] || 0)); }
function buildQueue(decks, maxNew = newLeftToday(), maxTotal = 999) {
  const eod = endOfToday(), due = [], fresh = [], seen = new Set();
  decks.forEach(d => d.cards.forEach(c => {
    const id = cardId(d, c), st = S.cards[id];
    if (seen.has(id)) return; seen.add(id);
    if (!st) fresh.push({ id, c }); else if (st.due <= eod) due.push({ id, c, due: st.due });
  }));
  due.sort((a, b) => a.due - b.due);
  return due.concat(fresh.slice(0, maxNew)).slice(0, maxTotal);
}
/* Pendientes hoy = repasos que vencen hoy + nuevas que aún tocan hoy */
function pendingToday() {
  const decks = allDecks();
  const rev = buildQueue(decks, 0).length;
  const nw = Math.min(newLeftToday(), decks.reduce((n, d) => n + deckStats(d).nw, 0));
  return { rev, nw, total: rev + nw };
}
function previewIv(id, g) { const st = S.cards[id] || { iv: 0, ef: 2.5, reps: 0 }; return nextIv(st, g); }
function nextIv(st, g) {
  if (g === 0) return 0;                                                       // Otra vez: vuelve en la sesión
  if (g === 1) return st.reps === 0 ? 1 : Math.max(1, Math.round(st.iv * 1.2)); // Difícil
  if (g === 2) return st.reps === 0 ? 1 : st.reps === 1 ? 3 : Math.max(st.iv + 1, Math.round(st.iv * st.ef)); // Bien
  return st.reps === 0 ? 4 : Math.max(st.iv + 2, Math.round(st.iv * st.ef * 1.3)); // Fácil
}
const ivLabel = d => d === 0 ? '<1 min' : d === 1 ? '1 día' : d < 30 ? d + ' días' : d < 365 ? Math.round(d / 30) + ' mes' : Math.round(d / 365) + ' año';
function gradeCard(id, g) {
  const isNew = !S.cards[id];
  const st = S.cards[id] || { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: 0 };
  const iv = nextIv(st, g);
  st.ef = Math.min(3, Math.max(1.3, st.ef + [-0.2, -0.15, 0, 0.15][g]));
  if (g === 0) { if (st.reps) st.lapses++; st.reps = 0; st.iv = 0; st.due = Date.now() + 60000; }
  else { st.reps++; st.iv = iv; const d = new Date(); d.setHours(4, 0, 0, 0); st.due = d.getTime() + iv * DAY; }
  st.last = Date.now();
  S.cards[id] = st;
  if (isNew) S.newSeen[todayStr()] = (S.newSeen[todayStr()] || 0) + 1;
  save();
  addXP(2);
}

/* ================= Escenarios ================= */
const scenById = id => C.scenarios.find(s => s.id === id);
function scenProgress(s) {
  const st = S.scen[s.id] || { heard: [], quiz: 0, speak: {}, role: 0 };
  const n = s.phrases.length;
  const parts = [
    Math.min(1, st.heard.length / n),
    Math.min(1, st.quiz / 100),
    Math.min(1, Object.values(st.speak).filter(v => v >= 2).length / n)
  ];
  if (dlgOf(s)) parts.push(st.role ? 1 : 0);
  return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100);
}
const isLocked = s => levelInfo().level < s.minLevel;

/* ================= Router ================= */
let routeState = {};
function route() {
  const parts = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
  const [view, a, b] = parts;
  try { speechSynthesis.cancel(); } catch (e) {}
  closeShow();
  if (currentRec) { try { currentRec.abort(); } catch (e) {} currentRec = null; }
  routeState = {};
  window.Pizarra?.unmount();
  window.Escribir?.unmount();
  try { window.Grabador?.stop(); document.querySelectorAll('audio').forEach(a => a.pause()); } catch (e) {}
  app.classList.toggle('wide', view === 'pizarra');
  const NAV = { escenario: 'escenarios', reto: 'inicio', tonos: 'inicio', pizarra: 'escribir', imitar: 'clases', regateo: 'mercado', calculadora: 'mercado' };
  document.querySelectorAll('.bottomnav a').forEach(el => el.classList.toggle('active', el.dataset.nav === (NAV[view] || view)));
  const views = { inicio: viewHome, escenarios: viewScenarios, escenario: () => viewScenario(a, b || 'frases'), tarjetas: () => viewCards(a), regateo: viewHaggle, reto: viewDaily, ajustes: viewSettings, pizarra: viewPizarra, escribir: viewEscribir, tonos: viewTones, calculadora: viewCalc, imitar: () => viewImitar(a), clases: () => viewClases(a, b), mercado: viewMercado };
  (views[view] || viewHome)();
  window.scrollTo(0, 0);
  updateTop();
}
const render = html => { app.innerHTML = `<div class="view">${html}</div>`; };
window.addEventListener('hashchange', route);

/* ================= Vista: Inicio ================= */
function viewHome() {
  const L = levelInfo();
  const streak = streakAlive();
  const t = todayStr();
  const doneToday = S.days[t]?.daily;
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * DAY), ds = todayStr(d);
    week.push(`<div><b class="${S.days[ds]?.daily ? 'done' : ''} ${i === 0 ? 'today' : ''}">${S.days[ds]?.daily ? '🔥' : ''}</b>${'DLMXJVS'[d.getDay()]}</div>`);
  }
  const pend = pendingToday();
  const next = C.scenarios.find(s => !isLocked(s) && scenProgress(s) < 100) || C.scenarios[0];
  const all = C.scenarios.flatMap(s => s.phrases);
  const seed = [...t].reduce((a, c) => a + c.charCodeAt(0), 0);
  const pod = all[seed % all.length];
  let trip = '';
  if (S.settings.trip) {
    const dd = dayDiff(t, S.settings.trip);
    trip = dd > 0 ? `<span class="tag gold">✈️ Faltan ${dd} días para Cantón</span>` : dd === 0 ? `<span class="tag gold">✈️ ¡Hoy viajas a Cantón! 一路顺风！</span>` : '';
  }
  const lc = allClases()[0];
  const imitToday = Object.values(S.imit).filter(x => x.last === t).length;
  const claseHoy = lc && lc.fecha === t;
  const step = (done, icon, title, sub, href, cta) => `<a class="plan-row ${done ? 'done' : ''}" href="${href}">
      <span class="plan-check">${done ? '✓' : icon}</span>
      <span class="grow"><b>${title}</b><span class="small muted">${sub}</span></span>
      <span class="plan-cta">${done ? 'Hecho' : cta} ›</span></a>`;
  render(`
    <div class="card card-hero">
      <div class="row between wrap">
        <span class="level-badge">Nivel ${L.level} · ${esc(L.cur.hsk)}</span>${trip || `<span class="small muted">🔥 ${streak} ${streak === 1 ? 'día' : 'días'} · récord ${S.streak.best}</span>`}
      </div>
      <h1 style="margin-top:10px">${esc(L.cur.name)}</h1>
      ${bar(L.pct)}
      <p class="small muted" style="margin:6px 0 0">${S.xp} XP ${L.next ? `· faltan ${L.next.xp - S.xp} para “${esc(L.next.name)}”` : '· ¡nivel máximo!'}</p>
      <div class="week">${week.join('')}</div>
    </div>

    <h3 class="sec">Tu plan de hoy</h3>
    <div class="card plan">
      ${step(doneToday, '⚡', 'Reto diario', doneToday ? `Racha: 🔥 ${streak}` : 'Unos 7 minutos · mantiene la racha', '#/reto', 'Empezar')}
      ${step(!pend.total, '🃏', pend.total ? `${pend.total} tarjetas pendientes` : 'Tarjetas al día', pend.total ? `${pend.rev} de repaso · ${pend.nw} nuevas` : 'Vuelve mañana para el siguiente repaso', '#/tarjetas/todo', 'Repasar')}
      ${lc ? step(imitToday >= Math.min(5, lc.items.length), '🎙️', `Imitar: ${esc(lc.titulo)}`, imitToday ? `Hoy llevas ${imitToday} ${imitToday === 1 ? 'palabra imitada' : 'palabras imitadas'}` : `${fmtDate(lc.fecha)} · ${lc.items.length} palabras · graba tu voz y compárala`, '#/imitar/clase-' + esc(lc.id), 'Imitar')
        : step(false, '🎙️', 'Imita y escucha tu voz', 'La app lo dice, tú lo repites y comparas', '#/imitar', 'Probar')}
      ${step(claseHoy, '📚', claseHoy ? 'Clase de hoy guardada' : 'Añade tu clase de hoy', claseHoy ? `${lc.items.length} palabras` : 'Pega las palabras nuevas de tu clase', claseHoy ? '#/clases/' + esc(lc.id) : '#/clases/nueva', 'Añadir')}
    </div>

    <h3 class="sec">Sigue aprendiendo</h3>
    <a class="card row src-row" href="#/escenario/${next.id}"><div class="big">${next.icon}</div>
      <div class="grow"><h3 style="margin:0">${esc(next.title)}</h3><div class="small muted">${scenProgress(next)}% completado · HSK ${next.hsk}</div>
        <div style="margin-top:6px">${bar(scenProgress(next), 'green')}</div></div><span>›</span></a>

    <div class="quick">
      ${[['#/imitar', '🎙️', 'Imitar'], ['#/tonos', '🎵', 'Tonos'], ['#/escribir', '✍️', 'Escribir'], ['#/escenarios', '🗺️', 'Escenarios'],
         ['#/mercado', '🛍️', 'Mercado'], ['#/calculadora', '🧮', 'Calculadora'], ['#/regateo', '🏷️', 'Regateo'], ['#/clases', '📚', 'Clases']]
        .map(([h, i, l]) => `<a href="${h}"><span>${i}</span>${l}</a>`).join('')}
    </div>

    <div class="card">
      <div class="row between"><h3>💬 Frase del día</h3>
        <div class="row"><button class="icon-btn" data-act="say" data-zh="${esc(pod.zh)}" aria-label="Escuchar">🔊</button><button class="icon-btn" data-act="say" data-slow="1" data-zh="${esc(pod.zh)}" aria-label="Escuchar lento">🐢</button>${showBtn(pod)}</div></div>
      <div class="zh xl">${esc(pod.zh)}</div>${pyHTML(pod)}<div class="tr">${esc(tr(pod))}</div>
    </div>
  `);
}

/* ================= Vista: lista de escenarios ================= */
function viewScenarios() {
  const L = levelInfo();
  render(`
    <h1>Escenarios</h1>
    <p class="muted">Del saludo al cierre del trato. Tu nivel: <b>${L.level}</b>. Los módulos se desbloquean al subir de nivel (puedes abrirlos antes si quieres).</p>
    <div class="scen-list">
    ${C.scenarios.map((s, i) => {
      const p = scenProgress(s), locked = isLocked(s);
      return `<div class="card scen-card ${locked ? 'locked' : ''}" data-act="openScen" data-id="${s.id}">
        <div class="row">
          <div class="ico">${locked ? '🔒' : s.icon}</div>
          <div class="grow">
            <div><span class="tag">${i + 1}</span><span class="tag gold">HSK ${s.hsk}</span>${dlgOf(s) ? '<span class="tag green">Completo</span>' : '<span class="tag">Vista previa</span>'}${locked ? `<span class="tag red">Nivel ${s.minLevel}</span>` : ''}</div>
            <h3 style="margin-top:6px">${esc(s.title)}</h3>
            <div class="small muted">${esc(s.desc)}</div>
          </div>
          <div class="ring" style="--p:${p}" data-label="${p}%"></div>
        </div>
      </div>`;
    }).join('')}
    </div>`);
}

/* ================= Vista: escenario ================= */
const TABS = [['frases', '📖 Frases'], ['escuchar', '👂 Escuchar'], ['hablar', '🎤 Hablar'], ['rol', '🎭 Rol']];
function viewScenario(id, tab) {
  const s = scenById(id);
  if (!s) return viewScenarios();
  const p = scenProgress(s);
  const head = `
    <button class="back" data-act="go" data-href="#/escenarios">← Escenarios</button>
    <div class="row" style="margin-bottom:10px"><div class="zh xl" style="font-family:inherit">${s.icon}</div>
      <div class="grow"><h1 style="margin:0">${esc(s.title)}</h1><div class="small muted">HSK ${s.hsk} · ${s.phrases.length} frases · ${p}% completado</div></div></div>
    <div class="seg tabs">${TABS.map(([k, l]) => `<button class="${k === tab ? 'active' : ''}" data-act="go" data-href="#/escenario/${s.id}/${k}">${l}</button>`).join('')}</div>`;
  const body = { frases: tabPhrases, escuchar: tabListen, hablar: tabSpeak, rol: tabRole }[tab] || tabPhrases;
  render(head + '<div id="tab"></div>');
  body(s, document.getElementById('tab'));
}

/* --- Pestaña Frases (escuchar + leer + repetir) --- */
function tabPhrases(s, el) {
  const st = scenState(s.id);
  routeState.hideTr = routeState.hideTr || false;
  el.innerHTML = `
    <div class="card flat"><h3>💡 Consejos de Cantón</h3><ul class="tips small">${s.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="row between wrap" style="margin-bottom:12px">
      <button class="btn sm" data-act="playAll" data-id="${s.id}">▶️ Escuchar todas</button>
      <label class="row small muted">Modo lectura (ocultar traducción)
        <span class="switch"><input type="checkbox" id="hideTr"><span></span></span></label>
    </div>
    ${s.phrases.map((p, i) => `
      <div class="card phrase" id="ph-${i}">
        <div class="row between" style="align-items:flex-start">
          <div class="grow"><div class="zh">${esc(p.zh)}</div>${pyHTML(p)}<div class="tr trline">${esc(tr(p))}</div></div>
          <button class="icon-btn ${S.saved.includes(p.zh) ? 'on' : ''}" data-act="saveCard" data-zh="${esc(p.zh)}" title="Guardar en mis tarjetas" aria-label="Guardar en mis tarjetas">${S.saved.includes(p.zh) ? '★' : '☆'}</button>
        </div>
        ${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}
        ${actBar([
          ['🔊', 'Oír', `data-act="say" data-zh="${esc(p.zh)}" data-heard="${s.id}|${i}"`],
          ['🐢', 'Lento', `data-act="say" data-slow="1" data-zh="${esc(p.zh)}" data-heard="${s.id}|${i}"`],
          ['🎙️', 'Grabarme', `data-act="imitInline" data-zh="${esc(p.zh)}" data-py="${esc(p.pinyin ?? p.py ?? '')}" data-es="${esc(tr(p))}" data-out="res-${i}"`, 'hot'],
          ['🎯', 'Puntuar', `data-act="mic" data-zh="${esc(p.zh)}" data-out="res-${i}" data-key="${s.id}|${i}"`],
          ['📢', 'Mostrar', showAttrs(p)]
        ])}
        <div class="small muted ph-status">${st.heard.includes(i) ? '✓ escuchada' : ''} ${st.speak[i] ? '· pronunciación ' + '★'.repeat(st.speak[i]) : ''} ${S.imit[p.zh] ? '· 🎙️ ' + S.imit[p.zh].n + '×' : ''}</div>
        <div class="result" id="res-${i}"></div>
      </div>`).join('')}`;
  const cb = el.querySelector('#hideTr');
  cb.onchange = () => el.querySelectorAll('.trline').forEach(t => t.classList.toggle('blur', cb.checked));
}

/* --- Pestaña Escuchar (quiz) --- */
function makeListenQ(phrase, pool) {
  const type = Math.random() < 0.5 ? 'meaning' : 'hanzi';
  const others = pick(pool.filter(p => p.zh !== phrase.zh && tr(p) !== tr(phrase)), 3);
  const opts = shuffle([phrase, ...others]);
  return { phrase, type, opts, answer: opts.indexOf(phrase) };
}
function listenQHTML(q, idx, total) {
  return `
    <div class="card">
      <div class="row between"><span class="small muted">Pregunta ${idx + 1} de ${total}</span>${bar((idx) / total * 100, 'green').replace('class="bar', 'style="width:50%" class="bar')}</div>
      <h2 style="margin-top:10px">${q.type === 'meaning' ? '¿Qué significa lo que oyes?' : '¿Qué frase oíste?'}</h2>
      <div class="row" style="justify-content:center;gap:16px;margin:14px 0">
        <button class="icon-btn mic big" data-act="say" data-zh="${esc(q.phrase.zh)}">🔊</button>
        <button class="icon-btn big" style="width:56px;height:56px" data-act="say" data-slow="1" data-zh="${esc(q.phrase.zh)}">🐢</button>
      </div>
      <div class="options">${q.opts.map((o, i) => `<button class="opt" data-act="listenAns" data-i="${i}">
        ${q.type === 'meaning' ? esc(tr(o)) : `<div class="zh">${esc(o.zh)}</div>${pyHTML(o)}`}</button>`).join('')}</div>
      <div id="qfb"></div>
    </div>`;
}
function tabListen(s, el) {
  const pool = C.scenarios.flatMap(x => x.phrases);
  const qs = shuffle(s.phrases).slice(0, 8).map(p => makeListenQ(p, s.phrases.length >= 4 ? s.phrases : pool));
  routeState.quiz = { s, qs, i: 0, correct: 0, answered: false, el };
  showListenQ();
}
function showListenQ() {
  const q = routeState.quiz;
  if (q.i >= q.qs.length) {
    const pct = Math.round(q.correct / q.qs.length * 100);
    const st = scenState(q.s.id);
    const improved = pct > st.quiz;
    if (improved) { st.quiz = pct; save(); }
    q.el.innerHTML = `<div class="card center"><div class="zh xxl">${pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪'}</div>
      <h2>${q.correct} / ${q.qs.length} correctas (${pct}%)</h2>
      <p class="muted">${improved ? '¡Nuevo récord en este escenario!' : `Tu mejor resultado: ${st.quiz}%`}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" data-act="go" data-href="#/escenario/${q.s.id}/escuchar" data-reload="1">🔁 Otra vez</button>
      <button class="btn" data-act="go" data-href="#/escenario/${q.s.id}/hablar">🎤 A hablar</button></div></div>`;
    return;
  }
  q.answered = false;
  q.el.innerHTML = listenQHTML(q.qs[q.i], q.i, q.qs.length);
  if (S.settings.autoplay) TTS.speak(q.qs[q.i].phrase.zh);
}
function answerListen(i) {
  const q = routeState.quiz; if (q.answered) return;
  q.answered = true;
  const cur = q.qs[q.i];
  const btns = q.el.querySelectorAll('.opt');
  btns[cur.answer].classList.add('correct');
  const ok = i === cur.answer;
  if (ok) { q.correct++; addXP(5); } else btns[i].classList.add('wrong');
  q.el.querySelector('#qfb').innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}">
    <b>${ok ? '✅ ¡Correcto!' : '❌ Casi…'}</b>
    <div class="zh" style="font-size:1.2rem;margin-top:4px">${esc(cur.phrase.zh)}</div><div class="py">${pyIn(cur.phrase)}</div><div class="tr">${esc(tr(cur.phrase))}</div>
    <button class="btn primary block" style="margin-top:10px" data-act="listenNext">Siguiente →</button></div>`;
}

/* --- Pestaña Hablar --- */
function tabSpeak(s, el) {
  routeState.speak = { s, i: 0, el };
  showSpeak();
}
function showSpeak() {
  const r = routeState.speak, s = r.s, p = s.phrases[r.i], st = scenState(s.id);
  const done = Object.values(st.speak).filter(v => v >= 2).length;
  r.el.innerHTML = `
    <div class="card">
      <div class="row between small muted"><span>Frase ${r.i + 1} de ${s.phrases.length}</span><span>${done}/${s.phrases.length} con ★★ o más</span></div>
      ${bar(done / s.phrases.length * 100, 'green')}
      ${SR ? '' : '<div class="note">Tu navegador no tiene reconocimiento de voz; podrás autoevaluarte. Funciona mejor en Chrome (Android) o Safari (iPhone).</div>'}
      <div class="center" style="margin:22px 0 10px">
        <div class="zh xl">${esc(p.zh)}</div>${pyHTML(p)}<div class="tr">${esc(tr(p))}</div>
        <div class="small muted" style="margin-top:6px">Mejor: ${st.speak[r.i] ? starsHTML(st.speak[r.i]) : '—'}</div>
      </div>
      <div class="row" style="justify-content:center;gap:16px">
        <button class="icon-btn" data-act="say" data-zh="${esc(p.zh)}">🔊</button>
        <button class="icon-btn mic big" data-act="mic" data-zh="${esc(p.zh)}" data-out="spk-res" data-key="${s.id}|${r.i}">🎤</button>
        <button class="icon-btn" data-act="say" data-slow="1" data-zh="${esc(p.zh)}">🐢</button>
      </div>
      <p class="center small muted" style="margin-top:8px">1) Escucha · 2) Toca 🎤 y repite · 3) Mira qué caracteres salieron bien</p>
      <div class="result" id="spk-res"></div>
      <div class="row" style="margin-top:14px">
        <button class="btn grow" data-act="speakNav" data-d="-1" ${r.i === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn primary grow" data-act="speakNav" data-d="1">${r.i === s.phrases.length - 1 ? 'Terminar ✓' : 'Siguiente →'}</button>
      </div>
    </div>`;
}

/* --- Pestaña Rol (diálogo ramificado, estilo chat; datos en js/dialogos.js) --- */
const dlgOf = s => (C.dialogos || {})[s.id] || null;
function tabRole(s, el) {
  const dlg = dlgOf(s);
  if (!dlg) {
    el.innerHTML = `<div class="card center"><div class="zh xxl">🚧</div><h2>Diálogo próximamente</h2>
      <p class="muted">Este módulo es una vista previa: ya puedes practicar sus frases en las pestañas Frases, Escuchar y Hablar.</p>
      <p class="small muted">Para añadir un diálogo, edita <code>js/dialogos.js</code>.</p></div>`;
    return;
  }
  routeState.role = { s, dlg, cur: dlg.inicio, turns: 0, points: 0, max: 0, el, busy: false };
  el.innerHTML = `
    <div class="card flat small">
      <div class="row between wrap"><span>🎭 Eres el comprador. Cada respuesta cambia cómo sigue la conversación.</span>
      <div class="seg hint-seg" style="width:100%;margin-top:6px">
        ${[['full', 'Con ayuda'], ['zh', 'Sin traducción'], ['tr', 'Reto: solo idea']].map(([k, l]) => `<button class="${S.settings.hint === k ? 'active' : ''}" data-act="hint" data-h="${k}">${l}</button>`).join('')}
      </div></div>
    </div>
    <div class="chat" id="chat"></div>
    <div id="answer"></div>`;
  advanceRole();
}
function sayLine(line, slow) {
  if (line.audio) { try { const a = new Audio(line.audio); a.playbackRate = slow ? 0.75 : 1; return a.play().then(() => new Promise(r => { a.onended = r; a.onerror = r; })).catch(() => TTS.speak(line.zh, slow)); } catch (e) {} }
  return TTS.speak(line.zh, slow);
}
function bubbleHTML(line, who) {
  const showTr = who === 'v' ? S.settings.hint === 'full' : true;
  return `<div class="msg ${who === 'me' ? 'me' : ''}"><div class="avatar">${who === 'me' ? '🧑' : '🧔🏻'}</div>
    <div class="bubble"><div class="zh">${esc(line.zh)}</div>${pyHTML(line)}
      <div class="tr ${showTr ? '' : 'blur'}" data-act="unblur">${esc(tr(line))}</div>
      <div class="bubble-tools"><button data-act="say" data-zh="${esc(line.zh)}">🔊</button><button data-act="say" data-slow="1" data-zh="${esc(line.zh)}">🐢</button><button ${showAttrs(line)} title="Mostrar al vendedor">📢</button></div>
    </div></div>`;
}
async function advanceRole() {
  const R = routeState.role; if (!R) return;
  const chat = document.getElementById('chat'), ans = document.getElementById('answer');
  if (!chat) return;
  const line = R.dlg.pasos[R.cur];
  if (!line) return finishRole();
  chat.insertAdjacentHTML('beforeend', `<div class="msg" id="typing"><div class="avatar">🧔🏻</div><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
  ans.innerHTML = '';
  scrollBottom();
  await sleep(700);
  if (routeState.role !== R) return;
  document.getElementById('typing')?.remove();
  chat.insertAdjacentHTML('beforeend', bubbleHTML(line, 'v'));
  scrollBottom();
  if (S.settings.autoplay) await sayLine(line);
  if (routeState.role !== R) return;
  if (line.fin || !line.opciones?.length) return finishRole(line);
  showRoleOptions();
}
function showRoleOptions() {
  const R = routeState.role, step = R.dlg.pasos[R.cur];
  const opts = R.opts = shuffle(step.opciones);
  const h = S.settings.hint;
  document.getElementById('answer').innerHTML = `<div class="answer-panel">
    <div class="row between"><b>Tu respuesta</b>
      <div class="row"><span class="small muted">o dila:</span><button class="icon-btn mic" data-act="roleMic">🎤</button></div></div>
    <div class="options">${opts.map((o, i) => `<button class="opt" data-act="roleAns" data-i="${i}">
      ${h === 'tr' ? `<div>${esc(tr(o))}</div><div class="small muted">Dilo en chino 🎤 o toca para elegir</div>`
        : `<div class="zh">${esc(o.zh)}</div>${pyHTML(o)}${h === 'full' ? `<div class="tr small">${esc(tr(o))}</div>` : ''}`}
    </button>`).join('')}</div>
    <div id="rolefb"></div></div>`;
  scrollBottom();
}
function scrollBottom() { setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 30); }
async function chooseRole(i, heard) {
  const R = routeState.role; if (!R || R.busy) return;
  const o = R.opts[i];
  const fbEl = document.getElementById('rolefb');
  const btn = document.querySelectorAll('#answer .opt')[i];
  R.busy = true;
  const q = o.q || 'ok';
  btn?.classList.add(q === 'best' ? 'correct' : q === 'ok' ? 'ok' : 'wrong');
  R.max += 3; R.turns++;
  R.points += q === 'best' ? 3 : q === 'ok' ? 2 : 0;
  fbEl.innerHTML = `<div class="feedback ${q === 'best' ? 'good' : q === 'ok' ? 'mid' : 'bad'}"><b>${q === 'best' ? '✅ ¡Muy bien!' : q === 'ok' ? '🟠 Aceptable.' : '❌ Mala idea…'}</b> ${esc(o.fb || '')}${heard ? `<div class="small muted">Escuché: ${esc(heard)}</div>` : ''}</div>`;
  await sleep(q === 'best' ? 900 : 1800);
  if (routeState.role !== R) return;
  document.getElementById('chat').insertAdjacentHTML('beforeend', bubbleHTML(o, 'me'));
  document.getElementById('answer').innerHTML = '';
  if (S.settings.autoplay && !heard) await sayLine(o);
  if (routeState.role !== R) return;
  R.cur = o.siguiente; R.busy = false;
  advanceRole();
}
async function roleMic(btn) {
  const R = routeState.role; if (!R) return;
  const fbEl = document.getElementById('rolefb');
  if (!SR) { fbEl.innerHTML = `<div class="feedback">${esc(SR_ERR.unsupported)} Toca una opción.</div>`; return; }
  if (currentRec) { try { currentRec.stop(); } catch (e) {} return; }
  btn.classList.add('listening');
  fbEl.innerHTML = '<div class="feedback small muted">Escuchando… di tu respuesta en chino</div>';
  try {
    const alts = await recognize();
    let best = { i: -1, score: 0, heard: alts[0] };
    R.opts.forEach((o, i) => { const r = scoreSpeech(o.zh, alts); if (r.score > best.score) best = { i, score: r.score, heard: r.heard, stars: r.stars }; });
    if (best.i >= 0 && best.score >= 0.5) {
      if (R.opts[best.i].q !== 'bad') toast(`🎤 ${'★'.repeat(best.stars) || '☆'} pronunciación ${Math.round(best.score * 100)}%`);
      chooseRole(best.i, best.heard);
    } else fbEl.innerHTML = `<div class="feedback mid">No reconocí ninguna opción. Escuché: <span style="font-family:var(--zh)">${esc(best.heard || '—')}</span>. Inténtalo otra vez o toca una opción.</div>`;
  } catch (err) {
    fbEl.innerHTML = `<div class="feedback">${esc(SR_ERR[err] || 'Error: ' + err)}</div>`;
  } finally { btn.classList.remove('listening'); currentRec = null; }
}
function finishRole(line) {
  const R = routeState.role;
  const fin = line?.fin || 'ok';
  const pct = R.max ? Math.round(R.points / R.max * 100) : 0;
  const score = fin === 'bad' ? Math.min(pct, 40) : fin === 'ok' ? Math.min(pct, 80) : pct;
  const st = scenState(R.s.id);
  const first = !st.role && fin !== 'bad';
  st.role = Math.max(st.role, score); save();
  addXP(fin === 'bad' ? 3 : first ? 20 : 8);
  if (fin === 'good') confetti();
  document.getElementById('answer').innerHTML = `<div class="card center" style="margin-top:14px">
    <div class="zh xxl">${fin === 'good' ? '🏆' : fin === 'ok' ? '👏' : '💪'}</div>
    <h2>${fin === 'good' ? '¡Final excelente!' : fin === 'ok' ? 'Final aceptable' : 'Final flojo'} · ${score}%</h2>
    <p class="muted">${esc(line?.res || '')}</p>
    <p class="small muted">Hay varios finales: prueba otras respuestas para descubrirlos.</p>
    <div class="row" style="justify-content:center;flex-wrap:wrap">
      <button class="btn primary" data-act="go" data-href="#/escenario/${R.s.id}/rol" data-reload="1">🔁 Repetir</button>
      <button class="btn" data-act="hint" data-h="tr" data-restart="1">🔥 Modo reto</button>
      <button class="btn" data-act="go" data-href="#/escenarios">🗺️ Escenarios</button>
    </div></div>`;
  scrollBottom();
}

/* ================= Vista: Tarjetas ================= */
function viewCards(deckId) {
  if (deckId) return startCards(deckId);
  const decks = allDecks();
  const totalDue = buildQueue(decks, 0).length;
  render(`
    <h1>Tarjetas de vocabulario</h1>
    <p class="muted">Repaso espaciado: lo que te cuesta vuelve pronto, lo que dominas aparece cada vez menos. ${newLeftToday()} tarjetas nuevas disponibles hoy.</p>
    <button class="btn primary block" data-act="go" data-href="#/tarjetas/todo" style="margin-bottom:14px">🧠 Repasar todo (${totalDue} pendientes + nuevas)</button>
    <div class="row" style="margin-bottom:14px">
      <label class="row small muted grow">Modo inverso (ver traducción → recordar chino)
        <span class="switch"><input type="checkbox" id="rev" ${routeState.rev ? 'checked' : ''}><span></span></span></label>
    </div>
    <div class="grid2">
      ${decks.map(d => {
        const st = deckStats(d);
        return `<div class="card tile" data-act="go" data-href="#/tarjetas/${d.id}">
          <div class="big">${d.icon}</div><h3>${esc(d.title)}</h3>
          <div class="small muted">${st.total} tarjetas · ${st.due} pendientes · ${st.nw} nuevas</div>
          <div style="margin-top:8px">${bar(st.total ? st.learned / st.total * 100 : 0, 'green')}</div>
          ${d.custom && !st.total ? '<div class="small muted" style="margin-top:6px">Toca ⭐ en cualquier frase para añadirla aquí.</div>' : ''}
        </div>`;
      }).join('')}
    </div>`);
  const rev = document.getElementById('rev');
  rev.checked = !!localGet('rev'); rev.onchange = () => localSet('rev', rev.checked);
}
const localGet = k => { try { return JSON.parse(sessionStorage.getItem('mc.' + k)); } catch (e) { return null; } };
const localSet = (k, v) => { try { sessionStorage.setItem('mc.' + k, JSON.stringify(v)); } catch (e) {} };

function startCards(deckId) {
  const decks = deckId === 'todo' ? allDecks() : allDecks().filter(d => d.id === deckId);
  if (!decks.length) return viewCards();
  const queue = buildQueue(decks);
  routeState.cards = { queue, done: 0, title: deckId === 'todo' ? 'Repaso general' : decks[0].title, rev: !!localGet('rev'), embedded: false };
  render(`<button class="back" data-act="go" data-href="#/tarjetas">← Tarjetas</button><h2 id="cards-title"></h2><div id="cardbox"></div>`);
  document.getElementById('cards-title').textContent = routeState.cards.title;
  showCard();
}
function cardHTML(item, rev) {
  const c = item.c;
  if (!tr(c)) rev = false; // sin traducción no hay modo inverso
  const front = rev ? `<div class="zh" style="font-family:inherit;font-size:1.6rem">${esc(tr(c))}</div><div class="small muted" style="margin-top:10px">¿Cómo se dice en chino?</div>`
    : `<div class="zh xxl">${esc(c.zh)}</div>${S.settings.showPinyin && localGet('pyFront') ? `<div class="py">${pyIn(c)}</div>` : ''}<div class="small muted" style="margin-top:10px">Toca para ver la respuesta</div>`;
  const back = `<div class="zh xxl">${esc(c.zh)}</div><div class="py" style="font-size:1.2rem">${pyIn(c)}</div><div class="tr" style="font-size:1.15rem">${esc(tr(c))}</div>`;
  return `<div class="flash" id="flash"><div class="flash-inner" data-act="flip">
      <div class="flash-face">${front}</div><div class="flash-face flash-back">${back}</div></div></div>
    <div class="row" style="justify-content:center;margin-bottom:12px">
      <button class="icon-btn" data-act="say" data-zh="${esc(c.zh)}">🔊</button>
      <button class="icon-btn" data-act="say" data-slow="1" data-zh="${esc(c.zh)}">🐢</button>
      <button class="icon-btn mic" data-act="mic" data-zh="${esc(c.zh)}" data-out="card-res">🎤</button>
      <button class="icon-btn" data-act="imitInline" data-zh="${esc(c.zh)}" data-py="${esc(c.pinyin ?? c.py ?? '')}" data-es="${esc(tr(c))}" data-out="card-res" title="Imitar y escuchar tu grabación">🎙️</button>
      ${showBtn(c)}
    </div>
    <div class="result" id="card-res"></div>
    <div id="gradebox"><button class="btn primary block" data-act="flip">Mostrar respuesta</button></div>`;
}
function showCard(container = document.getElementById('cardbox')) {
  const R = routeState.cards;
  if (!R.queue.length) {
    if (R.onDone) return R.onDone();
    container.innerHTML = `<div class="card center"><div class="zh xxl">✅</div><h2>¡Repaso terminado!</h2>
      <p class="muted">${R.done} tarjetas repasadas. Vuelve mañana para el siguiente repaso.</p>
      <a class="btn primary" href="#/tarjetas">Volver a los mazos</a></div>`;
    return;
  }
  const item = R.queue[0];
  container.innerHTML = `<div class="small muted" style="margin-bottom:6px">${R.queue.length} en la cola · ${R.done} hechas</div>` + cardHTML(item, R.rev);
  R.container = container;
  if (!R.rev && S.settings.autoplay) TTS.speak(item.c.zh);
}
function flipCard() {
  const R = routeState.cards; if (!R) return;
  const f = document.getElementById('flash'); if (!f) return;
  if (f.classList.contains('flipped')) { f.classList.remove('flipped'); return; }
  f.classList.add('flipped');
  const item = R.queue[0];
  if (R.rev && S.settings.autoplay) TTS.speak(item.c.zh);
  document.getElementById('gradebox').innerHTML = `<div class="grades">
    ${[['Otra vez', 'g-again'], ['Difícil', 'g-hard'], ['Bien', 'g-good'], ['Fácil', 'g-easy']].map(([l, c], g) =>
      `<button class="btn ${c}" data-act="grade" data-g="${g}">${l}<small>${ivLabel(previewIv(item.id, g))}</small></button>`).join('')}</div>`;
}
function grade(g) {
  const R = routeState.cards; const item = R.queue.shift();
  gradeCard(item.id, g);
  if (g === 0) R.queue.splice(Math.min(R.queue.length, 3), 0, item);
  else R.done++;
  showCard(R.container);
}

/* ================= Imitar: escucha → repite (se graba) → compara ================= */
const G = window.Grabador;
const imitItems = {}, imitBlobs = {};
let imitSeq = 0;
const EVALS = [['0', '😕', 'Repetir'], ['2', '🙂', 'Bien'], ['3', '😄', '¡Igualito!']];
function imitBoxHTML(uid) {
  return `<div class="imit" id="im-${uid}">
    <div class="imit-steps"><span data-step="1">🔊 Escucha</span><span data-step="2">🎙️ Repite</span><span data-step="3">🔁 Compara</span></div>
    <div class="imit-meter"><i></i></div>
    <div class="imit-msg small">${G.supported ? 'La app lo dice en chino, suena un pitido y lo repites tú: se graba solo y se detiene cuando terminas.' : '⚠️ Este navegador no permite grabar audio. Prueba con Chrome o Safari actualizados (y la versión https publicada).'}</div>
    <div class="imit-btns"><button class="btn primary" data-act="imitGo" data-uid="${uid}" ${G.supported ? '' : 'disabled'}>▶️ Empezar</button>
      <button class="btn sm" data-act="imitModel" data-uid="${uid}">🔊 Modelo</button><button class="btn sm" data-act="imitModel" data-slow="1" data-uid="${uid}">🐢</button>
      <span class="imit-prev" hidden><button class="btn sm" data-act="imitMine" data-uid="${uid}">▶️ Mi última grabación</button></span></div>
  </div>`;
}
function imitMount(uid, item) {
  imitItems[uid] = item;
  G.get('rec:' + item.zh).then(b => { if (b && !imitBlobs[uid]) { imitBlobs[uid] = b; const el = document.querySelector(`#im-${uid} .imit-prev`); if (el) el.hidden = false; } }).catch(() => {});
}
function imitUI(uid, step, msg, btns) {
  const box = document.getElementById('im-' + uid); if (!box) return null;
  box.querySelectorAll('[data-step]').forEach(e => e.classList.toggle('on', +e.dataset.step === step));
  if (msg != null) box.querySelector('.imit-msg').innerHTML = msg;
  if (btns != null) box.querySelector('.imit-btns').innerHTML = btns;
  return box;
}
const imitResultBtns = (uid, extra = '') => `<button class="btn sm" data-act="imitModel" data-uid="${uid}">🔊 Modelo</button>
  <button class="btn sm primary" data-act="imitMine" data-uid="${uid}">▶️ Mi voz</button>
  <button class="btn sm" data-act="imitCompare" data-uid="${uid}">🔁 Comparar</button>
  <button class="btn sm" data-act="imitGo" data-uid="${uid}">🎙️ Otra vez</button>
  <div class="imit-eval"><span class="small muted">¿Cómo te salió?</span>${EVALS.map(([v, e, l]) => `<button class="btn sm" data-act="imitEval" data-uid="${uid}" data-v="${v}">${e} ${l}</button>`).join('')}</div>${extra}`;
async function imitGo(uid) {
  const item = imitItems[uid]; if (!item || G.recording()) return;
  G.unlock();
  const token = routeState;
  imitUI(uid, 1, '🔊 Escucha cómo se dice…', `<button class="btn sm" disabled>🔊 Escuchando…</button>`);
  await sayLine(item);
  if (routeState !== token || !document.getElementById('im-' + uid)) return;
  await sleep(250);
  const box = imitUI(uid, 2, '🎙️ <b>¡Ahora tú!</b> Dilo en voz alta. Se detiene solo cuando terminas.', `<button class="btn sm red-btn" data-act="imitStop">⏹️ Ya terminé</button>`);
  const meter = box?.querySelector('.imit-meter i');
  await G.beep();
  let r;
  try {
    r = await G.record({ onLevel: v => { if (meter) meter.style.width = Math.round(v * 100) + '%'; } });
  } catch (err) {
    const name = err?.name || err?.message;
    imitUI(uid, 0, name === 'NotAllowedError' ? '🔒 Permite el uso del micrófono (candado de la barra de direcciones → Micrófono → Permitir) y vuelve a intentarlo.'
      : name === 'unsupported' ? '⚠️ Este navegador no permite grabar audio.' : '⚠️ No se pudo usar el micrófono: ' + esc(name || err),
      `<button class="btn sm" data-act="imitGo" data-uid="${uid}">🎙️ Reintentar</button>`);
    return;
  }
  if (meter) meter.style.width = '0';
  if (routeState !== token) return;
  if (!r.spoke || r.blob.size < 1500) {
    imitUI(uid, 2, '🤔 No te escuché. Habla más cerca del micrófono y un poco más fuerte.', `<button class="btn primary sm" data-act="imitGo" data-uid="${uid}">🎙️ Otra vez</button>`);
    return;
  }
  imitBlobs[uid] = r.blob;
  G.put('rec:' + item.zh, r.blob).catch(() => {});
  imitUI(uid, 3, '▶️ Escucha tu grabación y compárala con el modelo.', imitResultBtns(uid));
  await G.play(r.blob);
}
async function imitCompare(uid) {
  const item = imitItems[uid], b = imitBlobs[uid]; if (!item || !b) return;
  imitUI(uid, 3, '🔊 Modelo…');
  await sayLine(item);
  await sleep(400);
  imitUI(uid, 3, '🎙️ Tú…');
  await G.play(b);
  imitUI(uid, 3, '¿Suena parecido? Fíjate sobre todo en los tonos.');
}
function imitEval(uid, v) {
  const item = imitItems[uid]; if (!item) return;
  const st = S.imit[item.zh] || { n: 0 };
  st.n++; st.eval = v; st.last = todayStr();
  S.imit[item.zh] = st; save();
  addXP(v === 3 ? 3 : v === 2 ? 2 : 1);
  if (routeState.im && routeState.im.uid === uid) {
    if (v === 0) { toast('🔁 Otra vez: escucha bien el tono'); return imitGo(uid); }
    toast(v === 3 ? '😄 ¡Muy bien!' : '🙂 Bien'); return imitNext(1);
  }
  imitUI(uid, 3, v === 0 ? 'Repite cuantas veces quieras. 💪' : '✅ Guardado. ¡Sigue así!');
}

/* --- Vista 🎙️ Imitar --- */
function imitSources() {
  const out = [];
  allClases().forEach(c => out.push({ id: 'clase-' + c.id, icon: '📚', title: c.titulo, sub: `${fmtDate(c.fecha)} · ${c.items.length} palabras`, items: c.items }));
  C.scenarios.forEach(s => out.push({ id: 'esc-' + s.id, icon: s.icon, title: s.title, sub: `${s.phrases.length} frases`, items: s.phrases }));
  allDecks().filter(d => !d.id.startsWith('clase-')).forEach(d => out.push({ id: 'deck-' + d.id, icon: d.icon, title: d.title, sub: `${d.cards.length} tarjetas`, items: d.cards }));
  return out.filter(x => x.items.length);
}
function viewImitar(src) {
  const srcs = imitSources();
  const cur = srcs.find(x => x.id === src);
  if (!cur) {
    render(`<h1>🎙️ Imitar</h1>
      <p class="muted">La app dice la palabra en chino, tú la repites y se graba tu voz. Luego escuchas tu grabación al lado del modelo para corregir la pronunciación y los tonos.</p>
      ${G.supported ? '' : '<p class="note">Este navegador no permite grabar audio: usa Chrome (Android) o Safari (iPhone) en la versión publicada.</p>'}
      ${srcs.map(x => `<a class="card row src-row" href="#/imitar/${x.id}"><div class="big">${x.icon}</div><div class="grow"><h3 style="margin:0">${esc(x.title)}</h3><div class="small muted">${esc(x.sub)}</div></div><span>›</span></a>`).join('')}`);
    return;
  }
  const order = localGet('imitShuffle') ? shuffle(cur.items) : cur.items.slice();
  routeState.im = { src: cur, items: order, i: 0, uid: null };
  render(`<button class="back" data-act="go" data-href="#/imitar">← Imitar</button>
    <h2>${cur.icon} ${esc(cur.title)}</h2>
    <div id="imbox"></div>`);
  imitShow();
}
function imitShow() {
  const R = routeState.im, box = document.getElementById('imbox'); if (!R || !box) return;
  if (R.i >= R.items.length) {
    confetti();
    box.innerHTML = `<div class="card center"><div class="zh xxl">🎉</div><h2>¡Terminaste!</h2><p class="muted">Imitaste ${R.items.length} ${R.items.length === 1 ? 'palabra' : 'palabras'}. Repetir a diario es lo que más mejora el acento.</p>
      <div class="row" style="justify-content:center"><button class="btn primary" data-act="imitRestart">🔁 Otra vuelta</button><a class="btn" href="#/imitar">Elegir otra lista</a></div></div>`;
    return;
  }
  const it = R.items[R.i], uid = 'm' + (++imitSeq), st = S.imit[it.zh];
  R.uid = uid;
  box.innerHTML = `<div class="small muted" style="margin-bottom:6px">${R.i + 1} de ${R.items.length}${st ? ` · ya la imitaste ${st.n}× ${EVALS.find(e => +e[0] === st.eval)?.[1] || ''}` : ''}</div>${bar(R.i / R.items.length * 100)}
    <div class="card center imit-card">
      <div class="zh xxl">${esc(it.zh)}</div>${pyHTML(it)}<div class="tr">${esc(tr(it))}</div>
      <div class="row" style="justify-content:center;margin-top:8px">${showBtn(it)}</div>
    </div>
    ${imitBoxHTML(uid)}
    <div class="row between" style="margin-top:12px"><button class="btn sm" data-act="imitPrev">← Anterior</button>
      <label class="row small muted">Orden aleatorio <span class="switch"><input type="checkbox" id="imShuf" ${localGet('imitShuffle') ? 'checked' : ''}><span></span></span></label>
      <button class="btn sm" data-act="imitSkip">Saltar →</button></div>`;
  imitMount(uid, it);
  document.getElementById('imShuf').onchange = e => { localSet('imitShuffle', e.target.checked); toast(e.target.checked ? 'Orden aleatorio (desde la próxima vuelta)' : 'Orden de la lista'); };
}
function imitNext(d) {
  const R = routeState.im; if (!R) return;
  G.stop(); try { speechSynthesis.cancel(); } catch (e) {}
  R.i = Math.max(0, R.i + d); imitShow();
}

/* ================= 📚 Mis clases ================= */
const fmtDate = d => { try { return new Date(d + 'T12:00').toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
function allClases() {
  return (C.clases || []).map(c => ({ ...c, fixed: true })).concat(S.clases || [])
    .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '') || String(b.id).localeCompare(String(a.id)));
}
const HAS_CJK = /[㐀-鿿]/, HAS_TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i;
/* Una línea por palabra: 汉字 | pinyin | español (también sirve tabulador, " - " o " = "). */
function parseClase(text) {
  const items = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.replace(/^\s*(\d+[.)]|[-•*])\s*/, '').trim();
    if (!line || !HAS_CJK.test(line)) return;
    let parts = line.split(/\s*[|\t;]\s*|\s+[-–—=:]\s+/).map(x => x.trim()).filter(Boolean);
    if (parts.length === 1) { // "你好 nǐ hǎo hola" sin separadores
      const m = line.match(/^([㐀-鿿，。！？、,.!?…\s]+?)\s+(.*)$/);
      if (m) {
        const words = m[2].split(/\s+/), need = (m[1].match(/[\u3400-\u9fff]/g) || []).length;
        const syl = w => (window.Tonos ? Tonos.split(w).filter(t => t.tone).length : 1);
        let k = 0, n = 0;
        // toma palabras con tono y, si faltan sílabas para cubrir los caracteres, también las de tono neutro (le, de, ma…)
        while (k < words.length && (HAS_TONE.test(words[k]) || (n && n < need && /^[a-zü]+[,.?!]?$/i.test(words[k])))) { n += syl(words[k]); k++; }
        parts = [m[1], words.slice(0, k).join(' '), words.slice(k).join(' ')];
      }
    }
    const zh = parts.find(x => HAS_CJK.test(x)) || '';
    const rest = parts.filter(x => x !== zh);
    const pinyin = rest.find(x => HAS_TONE.test(x)) || (rest.length >= 2 && /^[a-zü' ]+$/i.test(rest[0]) ? rest[0] : '');
    const es = rest.filter(x => x !== pinyin).join(' / ');
    if (zh) items.push({ zh, pinyin, es });
  });
  return items;
}
async function claseAudioURL(c) {
  if (c.audio) return c.audio;
  if (!c.hasAudio) return null;
  try { const b = await G.get('clase:' + c.id); return b ? URL.createObjectURL(b) : null; } catch (e) { return null; }
}
function viewClases(a, b) {
  if (a === 'nueva' || a === 'editar') return viewClaseForm(a === 'editar' ? allClases().find(c => String(c.id) === b) : null);
  if (a) return viewClase(allClases().find(c => String(c.id) === a));
  const list = allClases();
  render(`<h1>📚 Mis clases</h1>
    <p class="muted">Después de cada clase (por ejemplo con Práctica AI) añade aquí las palabras nuevas y, si quieres, el audio de la clase. Pasan a tus tarjetas de repaso y al modo 🎙️ Imitar.</p>
    <div class="grid2" style="margin-bottom:14px">
      <a class="btn primary" href="#/clases/nueva">➕ Nueva clase</a>
      <a class="btn" href="#/imitar">🎙️ Imitar</a>
    </div>
    ${list.length ? list.map(c => `<a class="card row src-row" href="#/clases/${esc(c.id)}"><div class="big">📚</div>
      <div class="grow"><h3 style="margin:0">${esc(c.titulo)}</h3><div class="small muted">${fmtDate(c.fecha)} · ${c.items.length} palabras${c.hasAudio || c.audio ? ' · 🎧 audio' : ''}</div></div><span>›</span></a>`).join('')
      : '<div class="card center muted">Aún no tienes clases. Toca ➕ Nueva clase.</div>'}`);
}
function viewClaseForm(c) {
  const ed = !!c && !c.fixed;
  render(`<button class="back" data-act="go" data-href="${ed ? '#/clases/' + esc(c.id) : '#/clases'}">← ${ed ? 'Clase' : 'Mis clases'}</button>
    <h1>${ed ? '✏️ Editar clase' : '➕ Nueva clase'}</h1>
    <div class="card calc">
      <div><label>Fecha<input type="date" id="cl-fecha" value="${esc(c?.fecha || todayStr())}"></label>
        <label>Título<input type="text" id="cl-tit" placeholder="Clase 1: saludos" value="${esc(c?.titulo || '')}"></label></div>
      <label>Palabras y frases (una por línea)
        <textarea id="cl-txt" rows="9" placeholder="你好 | nǐ hǎo | hola&#10;多少钱 | duōshao qián | ¿cuánto cuesta?&#10;太贵了 | tài guì le | muy caro">${esc((c?.items || []).map(i => [i.zh, i.pinyin, i.es].filter(Boolean).join(' | ')).join('\n'))}</textarea></label>
      <div class="small muted" style="margin:-4px 0 10px">Formato: <b>汉字 | pinyin | español</b>. El pinyin y el español son opcionales. Puedes copiar y pegar la lista desde Práctica AI o tus notas.</div>
      <label>Audio de la clase (opcional)<input type="file" id="cl-audio" accept="audio/*,video/*"></label>
      <div class="small muted" style="margin:-4px 0 10px">${c?.hasAudio ? 'Ya tiene audio; elige otro archivo solo si quieres reemplazarlo. ' : ''}Se guarda solo en este teléfono.</div>
      <div id="cl-prev" class="small"></div>
      <button class="btn primary block" data-act="claseSave" data-id="${ed ? esc(c.id) : ''}" style="margin-top:10px">💾 Guardar clase</button>
    </div>`);
  const txt = document.getElementById('cl-txt'), prev = document.getElementById('cl-prev');
  const upd = () => { const it = parseClase(txt.value); prev.innerHTML = it.length ? `✅ ${it.length} ${it.length === 1 ? 'palabra reconocida' : 'palabras reconocidas'}: ${it.slice(0, 6).map(i => `<span class="tag">${esc(i.zh)}</span>`).join(' ')}${it.length > 6 ? '…' : ''}` : '<span class="muted">Escribe al menos una línea con caracteres chinos.</span>'; };
  txt.addEventListener('input', upd); upd();
}
async function claseSave(id) {
  const items = parseClase(document.getElementById('cl-txt').value);
  if (!items.length) return toast('Añade al menos una palabra en chino');
  const file = document.getElementById('cl-audio').files[0];
  let c = id ? S.clases.find(x => String(x.id) === id) : null;
  if (!c) { c = { id: 'c' + Date.now().toString(36) }; S.clases.push(c); }
  c.fecha = document.getElementById('cl-fecha').value || todayStr();
  c.titulo = document.getElementById('cl-tit').value.trim() || 'Clase del ' + fmtDate(c.fecha);
  c.items = items;
  if (file) {
    try { await G.put('clase:' + c.id, file); c.hasAudio = true; }
    catch (e) { toast('⚠️ No se pudo guardar el audio (¿falta espacio?)'); }
  }
  save(); addXP(5, '✅ Clase guardada');
  location.hash = '#/clases/' + c.id;
}
async function viewClase(c) {
  if (!c) return viewClases();
  const token = routeState;
  render(`<button class="back" data-act="go" data-href="#/clases">← Mis clases</button>
    <h1 style="margin-bottom:2px">📚 ${esc(c.titulo)}</h1><div class="small muted" style="margin-bottom:12px">${fmtDate(c.fecha)} · ${c.items.length} palabras</div>
    ${c.notas ? `<div class="card flat small">${esc(c.notas)}</div>` : ''}
    <div id="cl-audio-box"></div>
    <div class="grid2" style="margin-bottom:14px">
      <a class="btn primary" href="#/imitar/clase-${esc(c.id)}">🎙️ Imitar</a>
      <a class="btn" href="#/tarjetas/clase-${esc(c.id)}">🃏 Tarjetas</a>
    </div>
    ${c.items.map((p, i) => `<div class="card phrase">
      <div class="zh">${esc(p.zh)}</div>${p.pinyin ? pyHTML(p) : ''}<div class="tr">${esc(p.es || '')}</div>
      ${actBar([
        ['🔊', 'Oír', `data-act="say" data-zh="${esc(p.zh)}"`],
        ['🐢', 'Lento', `data-act="say" data-slow="1" data-zh="${esc(p.zh)}"`],
        ['🎙️', 'Grabarme', `data-act="imitInline" data-zh="${esc(p.zh)}" data-py="${esc(p.pinyin || '')}" data-es="${esc(p.es || '')}" data-out="clr-${i}"`, 'hot'],
        ['🎯', 'Puntuar', `data-act="mic" data-zh="${esc(p.zh)}" data-out="clr-${i}"`],
        ['📢', 'Mostrar', showAttrs(p)]
      ])}
      <div class="result" id="clr-${i}"></div></div>`).join('')}
    ${c.fixed ? '' : `<div class="row" style="justify-content:center;margin-top:10px"><a class="btn sm" href="#/clases/editar/${esc(c.id)}">✏️ Editar</a><button class="btn sm" data-act="claseDel" data-id="${esc(c.id)}">🗑️ Borrar</button></div>`}`);
  const url = await claseAudioURL(c);
  if (routeState !== token || !url) return;
  document.getElementById('cl-audio-box').innerHTML = `<div class="card"><h3>🎧 Audio de la clase</h3>
    <audio id="cl-player" controls preload="metadata" src="${esc(url)}" style="width:100%"></audio>
    <div class="seg" style="margin-top:8px">${[0.75, 1, 1.25].map(r => `<button class="${r === 1 ? 'active' : ''}" data-act="clRate" data-r="${r}">${r}×</button>`).join('')}</div></div>`;
}

/* ================= Vista: Tonos ================= */
const TONE_NAMES = ['', '1.º alto y plano ¯', '2.º sube ˊ', '3.º baja y sube ˇ', '4.º cae fuerte ˋ', 'neutro (corto)'];
const toneLegend = () => [1, 2, 3, 4, 5].map(t => `<span class="t${t}">${['', 'mā', 'má', 'mǎ', 'mà', 'ma'][t]}</span>`).join(' · ');
/* Pares mínimos: palabras que solo cambian por el tono. Los tres primeros son clave en el mercado. */
const TONE_PAIRS = [
  { key: true, a: { zh: '买', pinyin: 'mǎi', es: 'comprar' }, b: { zh: '卖', pinyin: 'mài', es: 'vender' }, tip: '买 mǎi (3.º, baja y sube) = comprar · 卖 mài (4.º, cae) = vender. ¡Confundirlos cambia todo el trato!' },
  { key: true, a: { zh: '四', pinyin: 'sì', es: 'cuatro' }, b: { zh: '十', pinyin: 'shí', es: 'diez' }, tip: '四 sì (4.º, sin “h”) = 4 · 十 shí (2.º, con “sh”) = 10. En los precios, pide que lo escriban si dudas.' },
  { key: true, a: { zh: '钱', pinyin: 'qián', es: 'dinero' }, b: { zh: '欠', pinyin: 'qiàn', es: 'deber (dinero)' }, tip: '钱 qián (2.º, sube) = dinero · 欠 qiàn (4.º, cae) = deber.' },
  { key: true, a: { zh: '我要买', pinyin: 'wǒ yào mǎi', es: 'quiero comprar' }, b: { zh: '我要卖', pinyin: 'wǒ yào mài', es: 'quiero vender' }, tip: 'Misma frase, solo cambia el último tono.' },
  { key: true, a: { zh: '四十', pinyin: 'sìshí', es: 'cuarenta (40)' }, b: { zh: '十四', pinyin: 'shísì', es: 'catorce (14)' }, tip: '四十 = 4×10 = 40 · 十四 = 10+4 = 14.' },
  { a: { zh: '四块', pinyin: 'sì kuài', es: '4 yuanes' }, b: { zh: '十块', pinyin: 'shí kuài', es: '10 yuanes' }, tip: 'Escucha la “sh” y el tono: sì cae, shí sube.' },
  { a: { zh: '汤', pinyin: 'tāng', es: 'sopa' }, b: { zh: '糖', pinyin: 'táng', es: 'azúcar' }, tip: '1.º plano vs 2.º que sube.' },
  { a: { zh: '九', pinyin: 'jiǔ', es: 'nueve' }, b: { zh: '旧', pinyin: 'jiù', es: 'viejo / usado' }, tip: '九 jiǔ baja y sube · 旧 jiù cae.' },
  { a: { zh: '水', pinyin: 'shuǐ', es: 'agua' }, b: { zh: '税', pinyin: 'shuì', es: 'impuesto' }, tip: '水 shuǐ (3.º) · 税 shuì (4.º): útil en la aduana.' },
  { a: { zh: '妈', pinyin: 'mā', es: 'mamá' }, b: { zh: '马', pinyin: 'mǎ', es: 'caballo' }, tip: 'El clásico: mā plano, mǎ baja y sube.' }
];
function viewTones() {
  render(`
    <h1>🎵 Tonos</h1>
    <p class="muted">En mandarín el tono cambia el significado. Cada color del pinyin es un tono:</p>
    <div class="card"><div class="tone-legend">${[1, 2, 3, 4, 5].map(t => `<button class="tone-chip" data-act="say" data-zh="${['', '妈', '麻', '马', '骂', '吗'][t]}"><b class="t${t}">${['', 'mā', 'má', 'mǎ', 'mà', 'ma'][t]}</b><small>${TONE_NAMES[t]}</small></button>`).join('')}</div>
      <p class="small muted" style="margin:10px 0 0">Toca cada uno para escucharlo. El color aparece en todo el pinyin de la app (puedes desactivarlo en Ajustes).</p></div>
    <div class="card">
      <h3>Pares mínimos del mercado</h3>
      <p class="small muted">Escucha y elige qué palabra oíste. ${TTS.ok ? '' : 'Sin voz disponible: el quiz será de lectura.'}</p>
      <button class="btn primary block" data-act="toneStart">▶️ Empezar quiz (10 preguntas)</button>
    </div>
    <div class="card">
      <h3>Practica los pares</h3>
      ${TONE_PAIRS.map(pr => `<div class="pair-row">${[pr.a, pr.b].map(w => `<button class="pair-word" data-act="say" data-zh="${esc(w.zh)}">
          <span class="zh">${esc(w.zh)}</span><span class="py">${pyIn(w.pinyin)}</span><span class="small muted">${esc(w.es)}</span></button>`).join('<span class="vs">vs</span>')}</div>`).join('')}
    </div>`);
}
function toneStart() {
  const listen = TTS.ok;
  const base = TONE_PAIRS.filter(p => p.key);
  const pairs = shuffle(base.concat(base, pick(TONE_PAIRS.filter(p => !p.key), 4))).slice(0, 10);
  routeState.tone = { qs: pairs.map(pr => ({ pr, ans: Math.random() < 0.5 ? 0 : 1, type: listen && Math.random() < 0.75 ? 'listen' : 'read' })), i: 0, ok: 0, answered: false };
  render(`<button class="back" data-act="go" data-href="#/tonos">← Tonos</button><h2>Quiz de tonos</h2><div id="tonebox"></div>`);
  showToneQ();
}
function showToneQ() {
  const T = routeState.tone, box = document.getElementById('tonebox'); if (!box) return;
  if (T.i >= T.qs.length) {
    const pct = Math.round(T.ok / T.qs.length * 100);
    addXP(T.ok * 2);
    if (pct >= 80) confetti();
    box.innerHTML = `<div class="card center"><div class="zh xxl">${pct >= 80 ? '🎯' : pct >= 50 ? '👂' : '💪'}</div>
      <h2>${T.ok}/${T.qs.length} correctas</h2><p class="muted">${pct >= 80 ? '¡Tienes buen oído para los tonos!' : 'Los tonos se entrenan escuchando: repite el quiz unos días seguidos.'} (+${T.ok * 2} XP)</p>
      <div class="row" style="justify-content:center"><button class="btn primary" data-act="toneStart">🔁 Otra vez</button><a class="btn" href="#/tonos">Volver</a></div></div>`;
    return;
  }
  const q = T.qs[T.i], words = [q.pr.a, q.pr.b], target = words[q.ans];
  T.answered = false;
  box.innerHTML = `<div class="small muted" style="margin-bottom:6px">Pregunta ${T.i + 1} de ${T.qs.length} · ✅ ${T.ok}</div>${bar(T.i / T.qs.length * 100)}
    <div class="card center" style="margin-top:12px">
      ${q.type === 'listen' ? `<p class="muted">¿Qué palabra oíste?</p>
        <div class="row" style="justify-content:center"><button class="btn primary" data-act="say" data-zh="${esc(target.zh)}">🔊 Escuchar</button>
        <button class="btn" data-act="say" data-slow="1" data-zh="${esc(target.zh)}">🐢 Lento</button></div>`
      : `<p class="muted">¿Cómo se pronuncia?</p><div class="zh xxl">${esc(target.zh)}</div><div class="tr">${esc(target.es)}</div>`}
    </div>
    <div class="options">${words.map((w, i) => `<button class="opt" data-act="toneAns" data-i="${i}">
      ${q.type === 'listen' ? `<div class="zh">${esc(w.zh)}</div><div class="py">${pyIn(w.pinyin)}</div><div class="tr small">${esc(w.es)}</div>`
        : `<div class="py" style="font-size:1.5rem">${pyIn(w.pinyin)}</div>`}</button>`).join('')}</div>
    <div id="tonefb"></div>`;
  if (q.type === 'listen') TTS.speak(target.zh, false, box.querySelector('.btn.primary'));
}
function toneAns(i) {
  const T = routeState.tone; if (!T || T.answered) return;
  T.answered = true;
  const q = T.qs[T.i], good = i === q.ans, btns = document.querySelectorAll('#tonebox .opt');
  btns[q.ans].classList.add('correct'); if (!good) btns[i].classList.add('wrong');
  if (good) T.ok++;
  const w = [q.pr.a, q.pr.b];
  document.getElementById('tonefb').innerHTML = `<div class="feedback ${good ? 'good' : 'bad'}"><b>${good ? '✅ ¡Correcto!' : '❌ Era ' + esc(w[q.ans].zh) + ' ' + w[q.ans].pinyin}</b><div class="small" style="margin-top:4px">${esc(q.pr.tip)}</div>
    <div class="row" style="margin-top:8px;flex-wrap:wrap">${w.map(x => `<button class="btn sm" data-act="say" data-zh="${esc(x.zh)}">🔊 ${esc(x.zh)} <span class="py" style="margin:0">${pyIn(x.pinyin)}</span></button>`).join('')}</div></div>
    <button class="btn primary block" style="margin-top:10px" data-act="toneNext">Siguiente →</button>`;
}

/* ================= Vista: Calculadora de regateo ================= */
const NUM_PY = { 零: 'líng', 一: 'yī', 二: 'èr', 两: 'liǎng', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān', 万: 'wàn', 块: 'kuài', 毛: 'máo' };
const CLS = [
  { zh: '件', py: 'jiàn', es: 'piezas (ropa)' }, { zh: '条', py: 'tiáo', es: 'pantalones, faldas…' }, { zh: '双', py: 'shuāng', es: 'pares' },
  { zh: '个', py: 'gè', es: 'unidades' }, { zh: '套', py: 'tào', es: 'conjuntos' }, { zh: '箱', py: 'xiāng', es: 'cajas' }, { zh: '米', py: 'mǐ', es: 'metros' }
];
const yiBefore = py => (window.Tonos && Tonos.tone(py) === 4 ? 'yí' : 'yì'); // sandhi de 一
/* número chino coloquial: 2 → 两 delante de clasificador; 200 → 两百 */
function qtyCn(n) {
  let c = num2cn(n);
  if (c === '二') return '两';
  return c.replace(/^二(?=[百千万])/, '两');
}
function cnToPy(c) {
  const ch = [...c];
  const syl = ch.map((x, i) => {
    if (x !== '一') return NUM_PY[x] || x;
    const nx = ch[i + 1], pv = ch[i - 1];
    if (!nx || nx === '十' || pv === '十' || pv === '零' || DIG.includes(nx)) return 'yī';
    return yiBefore(NUM_PY[nx] || '');
  });
  // apóstrofo antes de sílaba que empieza por vocal (shí'èr) y espacio tras 万
  return syl.map((p, i) => (i && /^[aeoāáǎàēéěèōóǒò]/.test(p) && ch[i - 1] !== '万' ? "'" : '') + p + (ch[i] === '万' && i < syl.length - 1 ? ' ' : '')).join('');
}
/* dinero: 8.5 → 八块五 · 29.75 → 二十九块七毛五 · 3.05 → 三块零五分 · 0.5 → 五毛 · 2 → 两块 */
function moneyCn(x) {
  const t = Math.round(x * 100), y = Math.floor(t / 100), j = Math.floor((t % 100) / 10), f = t % 10;
  const D = d => DIG[d], Dp = d => NUM_PY[DIG[d]];
  if (!t) return { zh: '零块', py: 'líng kuài' };
  let zh = '', py = [];
  if (y) { const yc = qtyCn(y); zh += yc + '块'; py.push(cnToPy(yc), 'kuài'); }
  if (y && j && !f) { zh += D(j); py.push(Dp(j)); }
  else if (j && f) { zh += D(j) + '毛' + D(f); py.push(Dp(j), 'máo', Dp(f)); }
  else if (j) { zh += D(j) + '毛'; py.push(Dp(j), 'máo'); }
  else if (f) { zh += (y ? '零' : '') + D(f) + '分'; py.push(...(y ? ['líng'] : []), Dp(f), 'fēn'); }
  return { zh, py: py.join(' ') };
}
function zheCn(pct) { // 10 % de descuento → 九折; 15 % → 八五折
  const paid = Math.round(100 - pct);
  if (paid <= 0 || paid >= 100) return null;
  const a = Math.floor(paid / 10), b = paid % 10;
  if (!a) return null;
  const zh = DIG[a] + (b ? DIG[b] : '');
  return { zh: zh + '折', py: [...zh].map(c => NUM_PY[c]).join('') + ' zhé' };
}
const cop = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
const yuan = n => '¥' + (Math.round(n * 100) / 100).toLocaleString('es-CO', { maximumFractionDigits: 2 });

function viewCalc() {
  const c = S.calc;
  render(`
    <button class="back" data-act="go" data-href="#/mercado">← Mercado</button>
    <h1>🧮 Calculadora de regateo</h1>
    <p class="muted small">Precio × cantidad − descuento. Te da la frase en chino para decírsela (o mostrársela) al vendedor.</p>
    <div class="card calc">
      <div class="calc-grid">
        <label>Precio por unidad (¥)<input type="number" inputmode="decimal" min="0" step="0.1" data-calc="price" value="${c.price}"></label>
        <label>Cantidad<input type="number" inputmode="numeric" min="1" step="1" data-calc="qty" value="${c.qty}"></label>
      </div>
      <label>Clasificador
        <select data-calc="cl">${CLS.map(k => `<option value="${k.zh}" ${k.zh === c.cl ? 'selected' : ''}>${k.zh} ${k.py} — ${k.es}</option>`).join('')}</select></label>
      <div class="calc-grid">
        <label>Descuento<input type="number" inputmode="decimal" min="0" step="0.5" data-calc="disc" value="${c.disc}"></label>
        <label>Tipo<div class="seg" id="dtype">
          <button class="${c.dtype === 'pct' ? 'active' : ''}" data-act="calcType" data-t="pct">%</button>
          <button class="${c.dtype === 'unit' ? 'active' : ''}" data-act="calcType" data-t="unit">¥/unidad</button>
          <button class="${c.dtype === 'total' ? 'active' : ''}" data-act="calcType" data-t="total">¥ total</button></div></label>
      </div>
      <label>Tasa de cambio (edítala con la del día)
        <span class="calc-rate"><span>1 ¥ =</span><input type="number" inputmode="decimal" min="0" step="1" data-calc="rate" value="${c.rate}"><span>COP</span></span></label>
    </div>
    <div id="calc-out"></div>`);
  app.querySelectorAll('[data-calc]').forEach(inp => inp.addEventListener('input', () => {
    const k = inp.dataset.calc;
    S.calc[k] = k === 'cl' ? inp.value : Math.max(0, parseFloat(inp.value) || 0);
    save(); calcOut();
  }));
  calcOut();
}
function calcOut() {
  const c = S.calc, out = document.getElementById('calc-out'); if (!out) return;
  const cl = CLS.find(k => k.zh === c.cl) || CLS[0];
  const qty = Math.max(0, Math.round(c.qty)), price = c.price;
  const sub = price * qty;
  let unitDisc = c.dtype === 'pct' ? price * Math.min(c.disc, 100) / 100 : c.dtype === 'unit' ? Math.min(c.disc, price) : qty ? Math.min(c.disc, sub) / qty : 0;
  const discTotal = c.dtype === 'total' ? Math.min(c.disc, sub) : unitDisc * qty;
  const total = Math.max(0, sub - discTotal), newUnit = qty ? total / qty : price;
  const pct = sub ? discTotal / sub * 100 : 0;
  if (!qty || !price) { out.innerHTML = '<div class="card center muted">Escribe un precio y una cantidad.</div>'; return; }
  const Q = qtyCn(qty), Qp = cnToPy(Q), yi = yiBefore(cl.py);
  const P0 = moneyCn(price), P1 = moneyCn(newUnit), T0 = moneyCn(sub), T1 = moneyCn(total), D = moneyCn(c.dtype === 'total' ? discTotal : unitDisc);
  const ph = [];
  ph.push({ t: 'Confirmar el precio', zh: `${Q}${cl.zh}，${P0.zh}一${cl.zh}，一共${T0.zh}，对吗？`,
    pinyin: `${Qp} ${cl.py}, ${P0.py} ${yi} ${cl.py}, yígòng ${T0.py}, duì ma?`, es: `${qty} ${cl.es}, a ${yuan(price)} cada una: en total ${yuan(sub)}, ¿correcto?` });
  if (discTotal > 0) {
    const z = c.dtype === 'pct' ? zheCn(pct) : null;
    if (z) ph.push({ t: 'Pedir el descuento', zh: `能不能打${z.zh}？`, pinyin: `Néng bu néng dǎ ${z.py}?`, es: `¿Me puede hacer un ${Math.round(pct * 10) / 10} % de descuento? (${z.zh} = pagar el ${100 - Math.round(pct)} %)` });
    else ph.push({ t: 'Pedir el descuento', zh: c.dtype === 'total' ? `能不能便宜${D.zh}？` : `一${cl.zh}能不能便宜${D.zh}？`,
      pinyin: c.dtype === 'total' ? `Néng bu néng piányi ${D.py}?` : `${yi === 'yí' ? 'Yí' : 'Yì'} ${cl.py} néng bu néng piányi ${D.py}?`,
      es: c.dtype === 'total' ? `¿Puede rebajar ${yuan(discTotal)} del total?` : `¿Puede rebajar ${yuan(unitDisc)} por unidad?` });
    ph.push({ t: 'Tu oferta', best: true, zh: `我要${Q}${cl.zh}，${P1.zh}一${cl.zh}，一共${T1.zh}，可以吗？`,
      pinyin: `Wǒ yào ${Qp} ${cl.py}, ${P1.py} ${yi} ${cl.py}, yígòng ${T1.py}, kěyǐ ma?`, es: `Quiero ${qty} ${cl.es} a ${yuan(newUnit)} cada una, ${yuan(total)} en total. ¿Puede ser?` });
  } else {
    ph.push({ t: 'Cerrar el trato', best: true, zh: `好，我要${Q}${cl.zh}，一共${T0.zh}。`, pinyin: `Hǎo, wǒ yào ${Qp} ${cl.py}, yígòng ${T0.py}.`, es: `Bien, quiero ${qty} ${cl.es}, ${yuan(sub)} en total.` });
  }
  out.innerHTML = `
    <div class="card calc-res">
      <div class="calc-line"><span>Subtotal</span><b>${yuan(sub)}</b><small>${cop(sub * c.rate)}</small></div>
      <div class="calc-line"><span>Descuento ${discTotal ? `(${Math.round(pct * 10) / 10} %)` : ''}</span><b>− ${yuan(discTotal)}</b><small>− ${cop(discTotal * c.rate)}</small></div>
      <div class="calc-line total"><span>Total</span><b>${yuan(total)}</b><small>${cop(total * c.rate)}</small></div>
      <div class="calc-line"><span>Por ${cl.zh} (${esc(cl.es)})</span><b>${yuan(newUnit)}</b><small>${cop(newUnit * c.rate)}</small></div>
    </div>
    ${ph.map(p => `<div class="card phrase ${p.best ? 'calc-best' : ''}">
      <div class="small muted">${esc(p.t)}</div>
      <div class="zh" style="font-size:1.35rem">${esc(p.zh)}</div>${pyHTML(p)}<div class="tr">${esc(p.es)}</div>
      <div class="phrase-actions"><button class="icon-btn" data-act="say" data-zh="${esc(p.zh)}">🔊</button><button class="icon-btn" data-act="say" data-slow="1" data-zh="${esc(p.zh)}">🐢</button>
        <button class="btn sm primary" ${showAttrs(p)}>📢 Mostrar al vendedor</button></div>
    </div>`).join('')}
    <p class="small muted">💡 Cuidado con 折: 九折 = pagas el 90 % (10 % de descuento). Si dudas de un número, pide 请写一下 (que lo escriba).</p>`;
}

/* ================= Vista: Mercado (frases rápidas + buscador + herramientas) ================= */
const SOS = [
  { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', es: '¿Cuánto cuesta esto?' },
  { zh: '太贵了！', pinyin: 'Tài guì le!', es: '¡Muy caro!' },
  { zh: '便宜一点吧。', pinyin: 'Piányi yìdiǎn ba.', es: 'Un poco más barato, por favor.' },
  { zh: '请写一下。', pinyin: 'Qǐng xiě yíxià.', es: 'Escríbalo, por favor.' },
  { zh: '我要这个。', pinyin: 'Wǒ yào zhège.', es: 'Quiero este.' },
  { zh: '不要，谢谢。', pinyin: 'Bú yào, xièxie.', es: 'No, gracias.' },
  { zh: '有别的颜色吗？', pinyin: 'Yǒu bié de yánsè ma?', es: '¿Hay otros colores?' },
  { zh: '有大一点的吗？', pinyin: 'Yǒu dà yìdiǎn de ma?', es: '¿Hay una talla más grande?' },
  { zh: '起订量是多少？', pinyin: 'Qǐdìngliàng shì duōshao?', es: '¿Cuál es el pedido mínimo?' },
  { zh: '可以用支付宝吗？', pinyin: 'Kěyǐ yòng Zhīfùbǎo ma?', es: '¿Puedo pagar con Alipay?' },
  { zh: '可以加微信吗？', pinyin: 'Kěyǐ jiā Wēixìn ma?', es: '¿Puedo agregarle en WeChat?' },
  { zh: '我听不懂，请说慢一点。', pinyin: 'Wǒ tīng bu dǒng, qǐng shuō màn yìdiǎn.', es: 'No entiendo, hable más despacio.' },
  { zh: '洗手间在哪里？', pinyin: 'Xǐshǒujiān zài nǎlǐ?', es: '¿Dónde está el baño?' },
  { zh: '我再看看。', pinyin: 'Wǒ zài kànkan.', es: 'Voy a mirar un poco más.' }
];
const fold = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let searchIdx = null, searchKey = '';
function buildSearch() {
  const key = S.settings.lang + '|' + (S.clases || []).length + '|' + (S.clases || []).reduce((n, c) => n + c.items.length, 0);
  if (searchIdx && key === searchKey) return searchIdx;
  const seen = new Set(), out = [];
  const add = (p, src) => { if (!p?.zh || seen.has(p.zh)) return; seen.add(p.zh); out.push({ p, src, k: fold(tr(p) || p.es) + ' | ' + fold(p.pinyin ?? p.py).replace(/ /g, '') + ' | ' + fold(p.pinyin ?? p.py) + ' | ' + p.zh }); };
  SOS.forEach(p => add(p, 'Frases rápidas'));
  allClases().forEach(c => c.items.forEach(p => add(p, c.titulo)));
  C.scenarios.forEach(sc => sc.phrases.forEach(p => add(p, sc.title)));
  C.decks.forEach(d => d.cards.forEach(p => add(p, d.title)));
  searchKey = key;
  return (searchIdx = out);
}
function phraseRow(p, src) {
  return `<div class="card phrase find-row"><div class="row between" style="align-items:flex-start;gap:8px">
      <div class="grow" ${showAttrs(p)} role="button"><div class="zh">${esc(p.zh)}</div>${pyHTML(p)}<div class="tr">${esc(tr(p) || p.es || '')}</div>${src ? `<div class="small muted">${esc(src)}</div>` : ''}</div>
      <div class="find-btns"><button class="icon-btn" data-act="say" data-zh="${esc(p.zh)}" aria-label="Escuchar">🔊</button><button class="icon-btn" ${showAttrs(p)} aria-label="Mostrar al vendedor">📢</button></div>
    </div></div>`;
}
function viewMercado() {
  render(`
    <h1>🛍️ En el mercado</h1>
    <div class="find"><span>🔎</span><input type="search" id="find" placeholder="Buscar: barato, duoshao, 颜色…" autocomplete="off" enterkeyhint="search"></div>
    <div id="find-out"></div>
    <div id="mk-rest">
      <div class="grid2" style="margin-bottom:14px">
        <a class="card tile" href="#/calculadora"><div class="big">🧮</div><h3>Calculadora</h3><div class="small muted">Precio × cantidad − descuento → frase y pesos</div></a>
        <a class="card tile" href="#/regateo"><div class="big">🏷️</div><h3>Juego de regateo</h3><div class="small muted">Récord: ${S.haggle.best}/15</div></a>
      </div>
      <h3 class="sec">Frases rápidas · toca para mostrarla en grande</h3>
      <div class="sos">${SOS.map(p => `<div class="sos-item"><button class="sos-main" ${showAttrs(p)}><span class="zh">${esc(p.zh)}</span><span class="small muted">${esc(p.es)}</span></button>
        <button class="icon-btn" data-act="say" data-zh="${esc(p.zh)}" aria-label="Escuchar">🔊</button></div>`).join('')}</div>
    </div>`);
  const inp = document.getElementById('find'), out = document.getElementById('find-out'), rest = document.getElementById('mk-rest');
  inp.addEventListener('input', () => {
    const q = fold(inp.value), raw = inp.value.trim();
    rest.hidden = !!raw;
    if (!raw) { out.innerHTML = ''; return; }
    const words = q.split(' ').filter(Boolean);
    const hits = buildSearch().filter(x => (HAS_CJK.test(raw) && x.p.zh.includes(raw)) || (words.length && words.every(w => x.k.includes(w)))).slice(0, 30);
    out.innerHTML = hits.length ? hits.map(x => phraseRow(x.p, x.src)).join('')
      : `<div class="card center muted">No encontré “${esc(raw)}”. Prueba con otra palabra en español o en pinyin sin tonos.</div>`;
  });
}

/* ================= Vista: Regateo ================= */
const MOODS = ['😠', '😒', '😐', '🙂', '😄'];
function viewHaggle() {
  render(`
    <button class="back" data-act="go" data-href="#/mercado">← Mercado</button>
    <h1>🏷️ Mini juego de regateo</h1>
    <div class="card card-hero">
      <div class="vendor"><div class="face">🧔🏻</div><div>
        <h3 style="margin:0">El老板 te espera</h3>
        <p class="small muted" style="margin:4px 0 0">5 rondas. El vendedor dice algo en chino y tú eliges la mejor respuesta. Ganas hasta 3 puntos por ronda: buen precio + buena relación.</p></div></div>
      <div class="row" style="margin-top:14px"><span class="tag gold">Récord: ${S.haggle.best}/15</span><span class="tag">Partidas: ${S.haggle.games}</span></div>
      <button class="btn gold block" style="margin-top:14px" data-act="haggleStart">¡Empezar a regatear!</button>
    </div>
    <div id="haggle"></div>`);
}
function startHaggle(n = 5, container, onDone) {
  routeState.hg = { rounds: pick(C.haggle, n), i: 0, pts: 0, mood: 2, el: container || document.getElementById('haggle'), onDone, answered: false };
  if (!container) app.querySelector('.card-hero')?.remove();
  showHaggle();
}
function showHaggle() {
  const H = routeState.hg;
  if (H.i >= H.rounds.length) {
    if (H.onDone) return H.onDone(H.pts);
    const max = H.rounds.length * 3, pct = H.pts / max;
    const title = pct >= .85 ? '🐉 Maestro de Cantón' : pct >= .6 ? '🦊 Regateador astuto' : pct >= .35 ? '🐣 Comprador aprendiz' : '🐑 Turista generoso';
    S.haggle.games++; const rec = H.pts > S.haggle.best; if (rec) S.haggle.best = H.pts; save();
    addXP(H.pts * 2);
    if (pct >= .85) confetti();
    H.el.innerHTML = `<div class="card center"><div class="zh xxl">${MOODS[H.mood]}</div><h2>${title}</h2>
      <p>${H.pts} / ${max} puntos ${rec ? '· <b class="price-tag">¡Nuevo récord!</b>' : ''}</p><p class="small muted">+${H.pts * 2} XP</p>
      <button class="btn gold" data-act="haggleStart">🔁 Jugar otra vez</button></div>`;
    return;
  }
  const r = H.rounds[H.i];
  H.answered = false;
  H.opts = shuffle(r.options);
  H.el.innerHTML = `<div class="card">
    <div class="row between small muted"><span>Ronda ${H.i + 1}/${H.rounds.length}</span><span>Puntos: <b class="price-tag">${H.pts}</b></span></div>
    <p class="small muted" style="margin-top:8px">📍 ${esc(r.ctx)}</p>
    <div class="vendor"><div class="face">${MOODS[H.mood]}</div>
      <div class="bubble grow"><div class="zh">${esc(r.zh)}</div>${pyHTML(r)}<div class="tr small ${S.settings.hint === 'full' ? '' : 'blur'}" data-act="unblur">${esc(tr(r))}</div>
      <div class="bubble-tools"><button data-act="say" data-zh="${esc(r.zh)}">🔊</button><button data-act="say" data-slow="1" data-zh="${esc(r.zh)}">🐢</button></div></div></div>
    <h3 style="margin-top:14px">¿Qué respondes?</h3>
    <div class="options">${H.opts.map((o, i) => `<div class="opt-row"><button class="opt" data-act="haggleAns" data-i="${i}">
      <div class="zh">${esc(o.zh)}</div>${pyHTML(o)}<div class="tr small ${S.settings.hint === 'full' ? '' : 'hidden'}">${esc(tr(o))}</div></button>
      <button class="icon-btn" data-act="say" data-zh="${esc(o.zh)}">🔊</button></div>`).join('')}</div>
    <div id="hfb"></div></div>`;
  if (S.settings.autoplay) TTS.speak(r.zh);
}
function answerHaggle(i) {
  const H = routeState.hg; if (H.answered) return;
  H.answered = true;
  const o = H.opts[i];
  H.pts += o.pts;
  H.mood = Math.max(0, Math.min(4, H.mood + (o.pts === 3 ? 1 : o.pts === 0 ? -1 : 0)));
  const btns = H.el.querySelectorAll('.opt');
  H.opts.forEach((x, j) => { btns[j].classList.add(x.pts === 3 ? 'correct' : j === i ? (o.pts === 0 ? 'wrong' : 'ok') : 'x'); btns[j].querySelector('.tr')?.classList.remove('hidden'); });
  H.el.querySelector('#hfb').innerHTML = `<div class="feedback ${o.pts === 3 ? 'good' : o.pts === 0 ? 'bad' : 'mid'}">
    <b>${o.pts === 3 ? '✅ ¡Excelente!' : o.pts === 0 ? '❌ Mala jugada' : '🟠 Puede ser mejor'} (+${o.pts})</b><div>${esc(o.fb)}</div>
    <button class="btn primary block" style="margin-top:10px" data-act="haggleNext">Siguiente →</button></div>`;
  if (S.settings.autoplay) TTS.speak(o.zh);
}

/* ================= Vista: Reto diario ================= */
function viewDaily() {
  const unlocked = C.scenarios.filter(s => !isLocked(s));
  const pool = unlocked.flatMap(s => s.phrases.map((p, i) => ({ p, s, i })));
  const cards = buildQueue(allDecks(), Math.max(4, newLeftToday()), 4);
  // palabras de tus 3 clases más recientes (con traducción) entran en el reto
  const clasePool = allClases().slice(0, 3).flatMap(c => c.items.filter(p => p.es).map(p => ({ p, s: null, i: -1 })));
  const fromClase = pick(clasePool, 2);
  const listen = fromClase.slice(0, 1).concat(pick(pool, 3)).slice(0, 3);
  const speak = fromClase.slice(1, 2).concat(pick(pool, 2)).slice(0, 2);
  const steps = [
    { type: 'intro' },
    { type: 'cards', items: cards },
    ...listen.map(x => ({ type: 'listen', x })),
    ...speak.map(x => ({ type: 'speak', x })),
    { type: 'haggle' },
    { type: 'done' }
  ];
  routeState.daily = { steps, i: 0, score: 0, pool: pool.map(x => x.p), conClase: fromClase.length > 0 };
  render(`<button class="back" data-act="go" data-href="#/inicio">← Inicio</button>
    <div class="row between"><h1 style="margin:0">⚡ Reto diario</h1><span class="small muted" id="dstep"></span></div>
    <div id="dbar" style="margin:10px 0 14px"></div><div id="dbox"></div>`);
  showDaily();
}
function showDaily() {
  const D = routeState.daily, st = D.steps[D.i], box = document.getElementById('dbox');
  document.getElementById('dbar').innerHTML = bar(D.i / (D.steps.length - 1) * 100);
  document.getElementById('dstep').textContent = st.type === 'intro' || st.type === 'done' ? '' : `Paso ${D.i}/${D.steps.length - 2}`;
  const nextBtn = (label = 'Continuar →') => `<button class="btn primary block" style="margin-top:12px" data-act="dailyNext">${label}</button>`;
  if (st.type === 'intro') {
    box.innerHTML = `<div class="card center"><div class="zh xxl">🎯</div><h2>5–10 minutos para mantener la racha</h2>
      <p class="muted">🃏 4 tarjetas · 👂 3 de escucha · 🎤 2 de pronunciación · 🏷️ 2 rondas de regateo</p>
      ${D.conClase ? '<p class="small">📚 Incluye palabras de tus últimas clases.</p>' : ''}
      <p class="small muted">Racha actual: 🔥 ${streakAlive()} ${S.days[todayStr()]?.daily ? '· (hoy ya lo completaste: este es extra)' : ''}</p>
      ${nextBtn('¡Vamos!')}</div>`;
  } else if (st.type === 'cards') {
    if (!st.items.length) { D.i++; return showDaily(); }
    box.innerHTML = '<h3>🃏 Tarjetas</h3><div id="dcards"></div>';
    routeState.cards = { queue: st.items.slice(), done: 0, rev: false, onDone: () => { D.i++; showDaily(); } };
    showCard(document.getElementById('dcards'));
  } else if (st.type === 'listen') {
    const q = makeListenQ(st.x.p, D.pool);
    routeState.quiz = { s: st.x.s, qs: [q], i: 0, correct: 0, answered: false, el: box, daily: true };
    box.innerHTML = '<h3>👂 Escucha</h3>' + listenQHTML(q, 0, 1).replace(/<div class="row between"><span class="small muted">Pregunta.*?<\/div><\/div>/s, '');
    routeState.quiz.el = box;
    if (S.settings.autoplay) TTS.speak(q.phrase.zh);
  } else if (st.type === 'speak') {
    const p = st.x.p;
    box.innerHTML = `<h3>🎤 Pronunciación</h3><div class="card center">
      <div class="zh xl">${esc(p.zh)}</div>${pyHTML(p)}<div class="tr">${esc(tr(p))}</div>
      <div class="row" style="justify-content:center;gap:16px;margin-top:14px">
        <button class="icon-btn" data-act="say" data-zh="${esc(p.zh)}">🔊</button>
        <button class="icon-btn mic big" data-act="mic" data-zh="${esc(p.zh)}" data-out="dres" ${st.x.s ? `data-key="${st.x.s.id}|${st.x.i}"` : ''}>🎤</button>
        <button class="icon-btn" data-act="say" data-slow="1" data-zh="${esc(p.zh)}">🐢</button></div>
      <div class="result" id="dres" style="text-align:left"></div>
      ${nextBtn()}</div>`;
    if (S.settings.autoplay) TTS.speak(p.zh);
  } else if (st.type === 'haggle') {
    box.innerHTML = '<h3>🏷️ Regateo rápido</h3><div id="dh"></div>';
    startHaggle(2, document.getElementById('dh'), pts => { D.score += pts; addXP(pts * 2); D.i++; showDaily(); });
  } else if (st.type === 'done') {
    const first = completeDaily();
    if (first) { addXP(30); confetti(); }
    box.innerHTML = `<div class="card center"><div class="zh xxl">🔥</div>
      <h2>${first ? '¡Reto completado!' : '¡Práctica extra completada!'}</h2>
      <p>Racha: <b>${streakAlive()} ${streakAlive() === 1 ? 'día' : 'días'}</b> · Récord: ${S.streak.best}</p>
      <p class="muted">${first ? '+30 XP de bonificación. ¡Vuelve mañana para no romper la racha!' : 'La racha ya contaba hoy. ¡Sigue así!'}</p>
      <div class="zh" style="font-size:1.3rem">加油！<span class="py" style="font-size:1rem"> Jiāyóu! — ¡Ánimo!</span></div>
      <a class="btn primary" style="margin-top:12px" href="#/inicio">Volver al inicio</a></div>`;
  }
}

/* ================= Vista: Pizarra ================= */
function viewPizarra() {
  const L = C.writing[0];
  render(`<h1 class="sr-only">Pizarra · ${esc(L.title)}</h1><div id="pz-root"></div>`);
  window.Pizarra.mount(document.getElementById('pz-root'), { esc, tr, toast, speak: (t, slow) => TTS.speak(t, slow) });
  document.getElementById('pz-root').insertAdjacentHTML('afterbegin', '<a class="back" href="#/escribir">← Escribir (orden de trazos)</a>');
}
function viewEscribir() {
  render('<div id="es-root"></div>');
  window.Escribir.mount(document.getElementById('es-root'), { esc, pyIn, toast, addXP, confetti, speak: (t, slow, btn) => TTS.speak(t, slow, btn) });
}

/* ================= Vista: Ajustes ================= */
function viewSettings() {
  const s = S.settings;
  const zhv = TTS.zhVoices();
  render(`
    <h1>Ajustes</h1>
    <div class="card">
      <h3>Idioma de las traducciones</h3>
      <div class="seg">${Object.entries(LANGS).map(([k, l]) => `<button class="${s.lang === k ? 'active' : ''}" data-act="setLang" data-l="${k}">${l}</button>`).join('')}</div>
      <p class="small muted" style="margin-top:8px">La interfaz siempre está en español; esto cambia la traducción de las frases.</p>
    </div>
    <div class="card">
      <h3>🎨 Tema</h3>
      <div class="seg">${[['dark', '🌙 Oscuro'], ['light', '☀️ Claro'], ['auto', '⚙️ Automático']].map(([k, l]) => `<button class="${s.theme === k ? 'active' : ''}" data-act="setTheme" data-t="${k}">${l}</button>`).join('')}</div>
    </div>
    <div class="card">
      <div class="set-row"><div><b>Mostrar pinyin</b><div class="small muted">Desactívalo para entrenar la lectura de caracteres.</div></div>
        <label class="switch"><input type="checkbox" data-set="showPinyin" ${s.showPinyin ? 'checked' : ''}><span></span></label></div>
      <div class="set-row"><div><b>Colorear el pinyin por tono</b><div class="small muted">${toneLegend()}</div></div>
        <label class="switch"><input type="checkbox" data-set="toneColors" ${s.toneColors ? 'checked' : ''}><span></span></label></div>
      <div class="set-row"><div><b>Reproducir audio automáticamente</b></div>
        <label class="switch"><input type="checkbox" data-set="autoplay" ${s.autoplay ? 'checked' : ''}><span></span></label></div>
      <div class="set-row"><div><b>Pinyin en el frente de las tarjetas</b></div>
        <label class="switch"><input type="checkbox" id="pyFront" ${localGet('pyFront') ? 'checked' : ''}><span></span></label></div>
      <div class="set-row"><div><b>Tarjetas nuevas por día</b></div>
        <select data-set="newPerDay" data-num="1">${[5, 10, 15, 20, 30].map(n => `<option ${s.newPerDay === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="set-row"><div><b>Fecha de viaje a Cantón</b><div class="small muted">Para la cuenta atrás.</div></div>
        <input type="date" data-set="trip" value="${esc(s.trip)}"></div>
    </div>
    <div class="card">
      <h3>🔊 Voz</h3>
      ${TTS.ok ? '' : '<p class="note">Este navegador no tiene síntesis de voz.</p>'}
      ${TTS.noZh() ? `<p class="note">No se encontró una voz china (zh-CN) en este dispositivo. ${VOICE_HELP}</p>` : ''}
      ${TTS.ok && !TTS.voices.length ? `<p class="note">Tu navegador no muestra la lista de voces. Toca “Probar voz”: si suena en chino, todo está bien. Si no, instala la voz. <details><summary>Cómo instalarla</summary>${VOICE_HELP}</details></p>` : ''}
      <div class="set-row"><b>Voz</b>
        <select data-set="voiceURI" style="max-width:60%"><option value="">Automática (zh-CN)</option>
          ${zhv.map(v => `<option value="${esc(v.voiceURI)}" ${s.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>
      <div class="set-row"><div><b>Velocidad normal</b> <span class="muted small" id="rv">${s.rate}</span></div>
        <input type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}" data-set="rate" data-num="1"></div>
      <div class="set-row"><div><b>Velocidad lenta 🐢</b> <span class="muted small" id="srv">${s.slowRate}</span></div>
        <input type="range" min="0.3" max="0.8" step="0.05" value="${s.slowRate}" data-set="slowRate" data-num="1"></div>
      <div class="row wrap" style="margin-top:10px">
        <button class="btn sm" data-act="say" data-zh="老板，这个多少钱？">▶️ Probar voz</button>
        <button class="btn sm" data-act="say" data-slow="1" data-zh="老板，这个多少钱？">🐢 Probar lenta</button>
      </div>
    </div>
    <div class="card">
      <h3>🎤 Micrófono</h3>
      <p class="small muted">${SR ? 'Reconocimiento de voz disponible (zh-CN). La primera vez el navegador pedirá permiso.' : 'Este navegador no tiene reconocimiento de voz. Usa Chrome en Android o Safari en iPhone/iPad.'}</p>
      <div class="row"><button class="icon-btn mic" data-act="mic" data-zh="你好" data-out="mictest">🎤</button><span class="small">Di <b style="font-family:var(--zh)">你好</b> (nǐ hǎo) para probar</span></div>
      <div class="result" id="mictest"></div>
    </div>
    <div class="card">
      <h3>📴 Sin conexión</h3>
      <p class="small muted">La app se guarda en tu teléfono para usarla en el mercado sin internet (frases, tarjetas, tonos, calculadora y los trazos de Escribir). Para instalarla: menú del navegador → “Añadir a pantalla de inicio”.</p>
      <div class="small" id="offline-status">Comprobando…</div>
      <button class="btn sm" style="margin-top:10px" data-act="precache">📥 Descargar todo para usar sin conexión</button>
    </div>
    <div class="card">
      <h3>💾 Progreso</h3>
      <p class="small muted">Tu progreso se guarda en este navegador. Haz una copia si cambias de teléfono.</p>
      <div class="row wrap">
        <button class="btn sm" data-act="export">⬇️ Exportar copia</button>
        <label class="btn sm">⬆️ Importar copia<input type="file" accept="application/json" id="importFile" hidden></label>
        <button class="btn sm" data-act="reset" style="border-color:#5b2a30">🗑️ Borrar progreso</button>
      </div>
    </div>
    <p class="center small muted">Hecho para comerciar en 广州 · 祝你生意兴隆！<br><span style="font-family:var(--zh)">Zhù nǐ shēngyì xīnglóng</span> — ¡Que tu negocio prospere!</p>
  `);
  app.querySelectorAll('[data-set]').forEach(inp => {
    inp.addEventListener(inp.type === 'range' ? 'input' : 'change', () => {
      const k = inp.dataset.set;
      let v = inp.type === 'checkbox' ? inp.checked : inp.value;
      if (inp.dataset.num) v = parseFloat(v);
      S.settings[k] = v; save();
      if (k === 'rate') document.getElementById('rv').textContent = v;
      if (k === 'slowRate') document.getElementById('srv').textContent = v;
    });
  });
  document.getElementById('pyFront').onchange = e => localSet('pyFront', e.target.checked);
  offlineStatus(); setTimeout(offlineStatus, 3000);
  document.getElementById('importFile').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d.settings) throw 0; Object.entries(d._extra || {}).forEach(([k, v]) => { if (EXTRA_KEYS.includes(k)) localStorage.setItem(k, JSON.stringify(v)); }); delete d._extra; localStorage.setItem(KEY, JSON.stringify(d)); toast('✅ Progreso importado'); setTimeout(() => location.reload(), 600); } catch (err) { toast('Archivo no válido'); } };
    r.readAsText(f);
  };
  if (TTS.ok && !zhv.length) setTimeout(() => { if (TTS.zhVoices().length && location.hash.includes('ajustes')) viewSettings(); }, 1200);
}

/* ================= Acciones (delegación de eventos) ================= */
const EXTRA_KEYS = ['mandarinCanton.escribir', 'mandarinCanton.pizarra']; // progreso de Escribir y Pizarra
const actions = {
  go: d => { if (location.hash === d.href) route(); else location.hash = d.href; },
  toneStart: () => toneStart(),
  toneAns: d => toneAns(+d.i),
  toneNext: () => { routeState.tone.i++; showToneQ(); },
  show: d => showToSeller({ zh: d.zh, py: d.py, es: d.es }),
  showClose: () => closeShow(),
  showRotate: () => { const ov = document.querySelector('.show-seller'); ov?.classList.toggle('rot'); fitShow(); },
  calcType: d => { S.calc.dtype = d.t; save(); document.querySelectorAll('#dtype button').forEach(b => b.classList.toggle('active', b.dataset.t === d.t)); calcOut(); },
  precache: () => precache(),
  imitGo: d => imitGo(d.uid),
  imitStop: () => G.stop(),
  imitModel: d => imitItems[d.uid] && sayLine(imitItems[d.uid], !!d.slow),
  imitMine: d => imitBlobs[d.uid] ? G.play(imitBlobs[d.uid]) : toast('Aún no hay grabación'),
  imitCompare: d => imitCompare(d.uid),
  imitEval: d => imitEval(d.uid, +d.v),
  imitSkip: () => imitNext(1),
  imitPrev: () => imitNext(-1),
  imitRestart: () => { const R = routeState.im; R.i = 0; if (localGet('imitShuffle')) R.items = shuffle(R.items); imitShow(); },
  imitInline: d => {
    const out = document.getElementById(d.out); if (!out) return;
    if (out.querySelector('.imit')) { out.innerHTML = ''; return; }
    const uid = 'i' + (++imitSeq);
    out.innerHTML = imitBoxHTML(uid);
    imitMount(uid, { zh: d.zh, pinyin: d.py, es: d.es });
    if (G.supported) imitGo(uid);
  },
  claseSave: d => claseSave(d.id),
  claseDel: d => { if (!confirm('¿Borrar esta clase? Sus tarjetas también se quitan.')) return; S.clases = S.clases.filter(c => String(c.id) !== d.id); save(); G.del('clase:' + d.id).catch(() => {}); location.hash = '#/clases'; },
  clRate: d => { const a = document.getElementById('cl-player'); if (a) a.playbackRate = +d.r; document.querySelectorAll('[data-act="clRate"]').forEach(b => b.classList.toggle('active', b.dataset.r === d.r)); },
  hideVoiceWarn: () => { try { sessionStorage.setItem('mc.voiceWarn', '0'); } catch (e) {} voiceWarn(); },
  say: (d, el) => {
    TTS.speak(d.zh, !!d.slow, el);
    if (d.heard) {
      const [sid, i] = d.heard.split('|'); const st = scenState(sid);
      if (!st.heard.includes(+i)) { st.heard.push(+i); save(); addXP(1); }
    }
  },
  mic: (d, el) => runMic(el),
  selfEval: (d, el) => {
    const stars = +d.stars;
    if (d.key) { const fake = { dataset: { key: d.key } }; onSpeechScore(fake, stars); }
    el.closest('.score-box').innerHTML = `<div>${starsHTML(stars)} ${VERDICT[stars]}</div>`;
  },
  unblur: (d, el) => el.classList.remove('blur'),
  openScen: d => {
    const s = scenById(d.id);
    if (isLocked(s) && !confirm(`Este módulo se desbloquea en el nivel ${s.minLevel}. ¿Quieres abrirlo de todos modos?`)) return;
    location.hash = `#/escenario/${s.id}/frases`;
  },
  playAll: async (d, el) => {
    const s = scenById(d.id);
    if (routeState.playing) { routeState.playing = false; speechSynthesis.cancel(); el.textContent = '▶️ Escuchar todas'; return; }
    routeState.playing = true; el.textContent = '⏹️ Detener';
    const token = routeState;
    for (let i = 0; i < s.phrases.length; i++) {
      if (!token.playing || routeState !== token) break;
      const card = document.getElementById('ph-' + i);
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card?.classList.add('card-hero');
      await TTS.speak(s.phrases[i].zh);
      const st = scenState(s.id); if (!st.heard.includes(i)) { st.heard.push(i); save(); }
      await sleep(900);
      card?.classList.remove('card-hero');
    }
    token.playing = false; el.textContent = '▶️ Escuchar todas';
  },
  saveCard: (d, el) => {
    const i = S.saved.indexOf(d.zh);
    if (i >= 0) { S.saved.splice(i, 1); el.classList.remove('on'); el.textContent = '☆'; toast('Quitada de “Mis frases”'); }
    else { S.saved.push(d.zh); el.classList.add('on'); el.textContent = '★'; toast('⭐ Guardada en tarjetas “Mis frases”'); }
    save();
  },
  listenAns: d => answerListen(+d.i),
  listenNext: () => {
    const q = routeState.quiz;
    if (q.daily) { routeState.daily.i++; return showDaily(); }
    q.i++; showListenQ();
  },
  speakNav: d => {
    const r = routeState.speak, n = r.s.phrases.length;
    r.i += +d.d;
    if (r.i >= n) { r.i = 0; toast('¡Ronda completa! Vuelves a empezar para mejorar tus estrellas.'); }
    if (r.i < 0) r.i = 0;
    showSpeak();
  },
  hint: d => {
    S.settings.hint = d.h; save();
    const R = routeState.role;
    if (R && (d.restart || !R.turns || document.querySelector('#answer .card'))) return tabRole(R.s, R.el);
    document.querySelectorAll('[data-act="hint"]').forEach(b => b.classList.toggle('active', b.dataset.h === d.h));
    if (R && !R.busy && R.dlg.pasos[R.cur]?.opciones && document.querySelector('#answer .answer-panel')) showRoleOptions();
  },
  roleAns: d => chooseRole(+d.i),
  roleMic: (d, el) => roleMic(el),
  flip: () => flipCard(),
  grade: d => grade(+d.g),
  haggleStart: () => startHaggle(),
  haggleAns: d => answerHaggle(+d.i),
  haggleNext: () => { routeState.hg.i++; showHaggle(); },
  dailyNext: () => { routeState.daily.i++; showDaily(); },
  setTheme: d => { S.settings.theme = d.t; save(); applyTheme(); viewSettings(); },
  setLang: d => { S.settings.lang = d.l; save(); viewSettings(); toast(`Traducciones en ${LANGS[d.l]}`); },
  export: () => {
    const extra = {};
    EXTRA_KEYS.forEach(k => { try { const v = localStorage.getItem(k); if (v) extra[k] = JSON.parse(v); } catch (e) {} });
    const blob = new Blob([JSON.stringify({ ...S, _extra: extra }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `mandarin-canton-${todayStr()}.json`; a.click();
  },
  reset: () => { if (confirm('¿Seguro que quieres borrar TODO tu progreso, tus clases y tus grabaciones? No se puede deshacer.')) { S = defaults(); EXTRA_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); try { indexedDB.deleteDatabase('mandarinCanton.audio'); } catch (e) {} save(); applyTheme(); location.hash = '#/inicio'; location.reload(); } }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || !(app.contains(el) || el.closest('.overlay, .voice-warn'))) return;
  const fn = actions[el.dataset.act];
  if (fn) { e.preventDefault(); if (el.dataset.act === 'go' && el.dataset.reload) { route(); return; } fn(el.dataset, el); }
});

/* Atajos de teclado en tarjetas (tablet con teclado) */
document.addEventListener('keydown', e => {
  if (!routeState.cards || !document.getElementById('flash')) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
  if (['1', '2', '3', '4'].includes(e.key) && document.getElementById('flash').classList.contains('flipped')) grade(+e.key - 1);
});

/* ================= Sin conexión ================= */
const SW_OK = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
async function offlineStatus() {
  const el = document.getElementById('offline-status'); if (!el) return;
  if (!SW_OK) { el.innerHTML = '⚠️ Disponible solo en la versión publicada (https).'; return; }
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    const keys = await caches.keys();
    let app = 0, cdn = 0, lib = false;
    for (const k of keys) {
      const reqs = await (await caches.open(k)).keys();
      if (k.includes('cdn')) { cdn = reqs.filter(r => r.url.includes('hanzi-writer-data')).length; lib = reqs.some(r => r.url.includes('hanzi-writer.min.js')); }
      else app += reqs.length;
    }
    const total = new Set((C.escribir || []).flatMap(w => [...w.zh])).size;
    el.innerHTML = `${reg?.active ? '✅ Modo sin conexión activo' : '⏳ Instalando…'} · app: ${app} archivos<br>
      ${lib ? '✅' : '❌'} hanzi-writer · ${cdn >= total ? '✅' : '⏳'} trazos: ${Math.min(cdn, total)}/${total} caracteres`;
  } catch (e) { el.textContent = 'No se pudo comprobar el estado.'; }
}
function precache() {
  if (!SW_OK) return toast('Solo en la versión publicada (https).');
  navigator.serviceWorker.ready.then(reg => {
    toast('📥 Descargando…');
    reg.active?.postMessage({ type: 'precache' });
  });
}
function netChip() {
  const el = document.getElementById('top-off');
  if (el) el.hidden = navigator.onLine !== false;
}
window.addEventListener('online', netChip);
window.addEventListener('offline', netChip);

/* ================= Arranque ================= */
if (SW_OK) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data?.type !== 'precached') return;
    toast(e.data.failed ? `⚠️ ${e.data.failed} archivos no se pudieron descargar. Revisa tu conexión.` : '✅ Todo listo para usar sin conexión', 3000);
    offlineStatus();
  });
}
netChip();
route();
})();
