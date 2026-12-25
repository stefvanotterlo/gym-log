// Rusttimer onderin beeld. Houdt het scherm aan, want een web-app kan op iPhone
// geen signaal geven als het scherm vergrendeld is.
import { db } from './data.js';

const el = document.querySelector('#timer');
let end = 0, total = 0, tick = null, audio = null, lock = null;

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

async function keepAwake() {
  if (!('wakeLock' in navigator) || lock) return;
  try {
    const got = await navigator.wakeLock.request('screen');
    if (!tick) { got.release(); return; }
    lock = got;
    lock.addEventListener('release', () => { lock = null; });
  } catch { /* niet toegestaan, bijvoorbeeld in energiebesparing */ }
}

function beep() {
  if (!audio || !db.settings.sound) return;
  [0, 0.25, 0.5].forEach((delay, i) => {
    const osc = audio.createOscillator(), gain = audio.createGain();
    const t = audio.currentTime + delay;
    osc.frequency.value = i === 2 ? 1175 : 880;
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(gain).connect(audio.destination);
    osc.start(t); osc.stop(t + 0.22);
  });
}

function paint() {
  const left = Math.ceil((end - Date.now()) / 1000);
  if (left <= 0) {
    const late = left < -3; // de app stond op de achtergrond
    stopRest();
    if (!late) beep();
    document.dispatchEvent(new CustomEvent('rest-done'));
    return;
  }
  el.querySelector('b').textContent = clock(left);
  el.style.setProperty('--left', Math.min(1, left / total));
}

export function startRest(seconds) {
  if (!seconds) return;
  // Geluid mag op iPhone alleen starten vanuit een tik; dit wordt vanuit Opslaan aangeroepen.
  if (db.settings.sound) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) { audio = audio || new Ctx(); audio.resume().catch(() => {}); }
  }
  total = seconds;
  end = Date.now() + seconds * 1000;
  clearInterval(tick);
  tick = setInterval(paint, 250);
  el.hidden = false;
  document.body.classList.add('resting');
  paint();
  keepAwake();
}

export function addRest(seconds) {
  if (!tick) return;
  end += seconds * 1000;
  total = Math.max(total, Math.ceil((end - Date.now()) / 1000));
  paint();
}

export function stopRest() {
  clearInterval(tick);
  tick = null;
  el.hidden = true;
  document.body.classList.remove('resting');
  if (lock) lock.release().catch(() => {});
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && tick) { paint(); if (tick) keepAwake(); }
});
