/* Grabador: graba tu voz con el micrófono (MediaRecorder), se detiene solo cuando dejas de hablar,
   y guarda las grabaciones en el navegador (IndexedDB) para volver a escucharlas.
   También guarda el audio de tus clases. Nada sale de tu teléfono. */
window.Grabador = (() => {
'use strict';
const supported = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

/* ---------- Almacén (IndexedDB) ---------- */
let dbp = null;
function db() {
  return dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open('mandarinCanton.audio', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('a');
    r.onsuccess = () => res(r.result);
    r.onerror = () => { dbp = null; rej(r.error); };
  });
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const t = d.transaction('a', mode), st = t.objectStore('a'), r = fn(st);
    t.oncomplete = () => res(r?.result); t.onerror = () => rej(t.error);
  });
}
const put = (k, v) => tx('readwrite', s => s.put(v, k));
const get = k => tx('readonly', s => s.get(k));
const del = k => tx('readwrite', s => s.delete(k));

/* ---------- Pitido corto antes de grabar ---------- */
let actx = null;
function ctx() { return actx ||= new (window.AudioContext || window.webkitAudioContext)(); }
/* Llamar dentro de un toque del usuario: en iPhone el audio solo se activa así. */
function unlock() { try { const c = ctx(); if (c.state !== 'running') c.resume?.(); } catch (e) {} }
function beep(freq = 880, ms = 140) {
  try {
    const c = ctx(); c.resume?.();
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = freq; g.gain.value = 0.08;
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + ms / 1000);
  } catch (e) {}
  return new Promise(r => setTimeout(r, ms + 60));
}

/* ---------- Grabación con parada automática por silencio ---------- */
let current = null;
function stop() { current?.stop(); }
function recording() { return !!current; }

async function record({ maxMs = 8000, silenceMs = 1100, waitMs = 5000, onLevel } = {}) {
  if (!supported) throw new Error('unsupported');
  if (current) current.stop();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
  const mimeType = types.find(t => MediaRecorder.isTypeSupported?.(t));
  const mr = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);

  let raf = 0, an = null, src = null;
  try {
    const c = ctx();
    if (c.state !== 'running') await Promise.race([c.resume?.(), new Promise(r => setTimeout(r, 400))]);
    if (c.state === 'running') {           // sin audio activo no hay medidor: se graba igual y se para con el botón
      src = c.createMediaStreamSource(stream);
      an = c.createAnalyser(); an.fftSize = 1024;
      src.connect(an);
    }
  } catch (e) { an = null; }

  return new Promise((resolve, reject) => {
    const t0 = performance.now();
    let spoke = false, lastLoud = t0, noise = 0.01, n = 0, done = false;
    const buf = an ? new Float32Array(an.fftSize) : null;
    const finish = () => {
      if (done) return; done = true;
      cancelAnimationFrame(raf);
      try { mr.state !== 'inactive' && mr.stop(); } catch (e) {}
    };
    mr.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      try { src?.disconnect(); } catch (e) {}
      current = null;
      const blob = new Blob(chunks, { type: mr.mimeType || mimeType || 'audio/webm' });
      resolve({ blob, ms: Math.round(performance.now() - t0), spoke: spoke || !an, auto: !!an });
    };
    mr.onerror = e => { finish(); current = null; reject(e.error || e); };
    current = { stop: finish };
    mr.start();
    const loop = () => {
      const now = performance.now();
      if (an) {
        an.getFloatTimeDomainData(buf);
        let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        if (now - t0 < 250) { noise = (noise * n + rms) / (++n); }        // ruido de fondo
        const thr = Math.max(0.02, noise * 3);
        if (rms > thr) { lastLoud = now; spoke = true; }
        onLevel?.(Math.min(1, rms / 0.2));
        if (spoke && now - lastLoud > silenceMs) return finish();         // dejaste de hablar
        if (!spoke && now - t0 > waitMs) return finish();                 // no dijiste nada
      }
      if (now - t0 > maxMs) return finish();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  });
}

/* Reproduce un Blob o URL y espera a que termine. */
function play(src, rate = 1) {
  return new Promise(res => {
    const url = src instanceof Blob ? URL.createObjectURL(src) : src;
    const a = new Audio(url);
    a.playbackRate = rate;
    const end = () => { if (src instanceof Blob) URL.revokeObjectURL(url); res(); };
    a.onended = a.onerror = end;
    a.play().catch(end);
  });
}

return { supported, record, stop, recording, play, beep, unlock, put, get, del };
})();
