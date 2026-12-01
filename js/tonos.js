/* Tonos: separa el pinyin en sílabas y las colorea según el tono.
   Tono 1 ā · tono 2 á · tono 3 ǎ · tono 4 à · tono neutro (sin marca).
   Uso: Tonos.html('Duōshao qián?') → HTML con <span class="t1">duō</span>…  */
(() => {
'use strict';
const MARKS = {
  'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4',
  'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4', 'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4',
  'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'ü1', 'ǘ': 'ü2', 'ǚ': 'ü3', 'ǜ': 'ü4'
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Versión sin tonos y en minúsculas, con la misma longitud que el original (para alinear posiciones). */
const plain = s => [...s.toLowerCase()].map(c => (MARKS[c] ? MARKS[c][0] : c)).join('');
const V = '[aeiouü]';
// Sílaba = inicial opcional + final. Las finales con -n / -ng no se comen una vocal siguiente (xīnán → xī·nán).
const SYL = new RegExp('(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:' + [
  `iang(?!${V})`, `iong(?!${V})`, `uang(?!${V})`, `ang(?!${V})`, `eng(?!${V})`, `ing(?!${V})`, `ong(?!${V})`,
  `ian(?!${V})`, `uan(?!${V})`, `üan(?!${V})`, `an(?!${V})`, `en(?!${V})`, `in(?!${V})`, `un(?!${V})`, `ün(?!${V})`,
  'iao', 'uai', 'ai', 'ei', 'ao', 'ou', 'ia', 'ie', 'iu', 'ua', 'uo', 'ui', 'üe', `er(?!${V})`, 'a', 'o', 'e', 'i', 'u', 'ü'
].join('|') + ')(?:r(?![aeiouü]))?', 'y');

function tone(syl) {
  for (const c of syl.toLowerCase()) if (MARKS[c]) return +MARKS[c][1];
  return 5;
}
/* Devuelve [{ text, tone|null }] — tone null para espacios, signos y texto que no es pinyin. */
function split(py) {
  const s = String(py ?? ''), p = plain(s), out = [];
  let i = 0, buf = '';
  const flush = () => { if (buf) { out.push({ text: buf, tone: null }); buf = ''; } };
  while (i < s.length) {
    // solo empieza sílaba al inicio de palabra o justo después de otra sílaba
    SYL.lastIndex = i;
    const m = /[a-zü]/.test(p[i]) ? SYL.exec(p) : null;
    if (m && m[0].length) {
      flush();
      const text = s.slice(i, i + m[0].length);
      out.push({ text, tone: tone(text) });
      i += m[0].length;
    } else { buf += s[i]; i++; }
  }
  flush();
  return out;
}
function html(py) {
  return split(py).map(t => t.tone ? `<span class="t${t.tone}">${esc(t.text)}</span>` : esc(t.text)).join('');
}
window.Tonos = { split, html, tone, plain };
})();
