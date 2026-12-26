import {
  db, save, replaceDb, clean, uid, titleCase, libraryMachine, GROUPS, GROUP_LABEL, LIBRARY, RESTS, THEMES,
  machineById, routineById, setsOf, setsOn, dayKey, dayDate, addDays, monday, byDay,
  volume, topKg, oneRm, bestSet, streak, recentRecords, suggestedKg,
  plannedOn, routineOn, itemsOn, plannedDays, dayProgress, syncDay, pruneDays,
} from './data.js';
import { chart, esc, num } from './charts.js';
import { startRest, addRest, stopRest } from './timer.js';
import { art, shrinkPhoto } from './art.js';
import { MUSCLES, REGIONS, regionOf, musclesOn, drawBody } from './body.js';
import { howTo, alternatives, AIMS, LEVELS as SKILLS, MAX_DAYS, amountFor, makeWeek } from './coach.js';
import { MIN_WEEKS, MAX_WEEKS, GOALS, ACTIVITY, bmiInfo, defaultTarget, makePlan } from './advice.js';
import { DIETS, FOODS, FOOD_GROUPS, MEALS, PERIODS, dayBudget, minimum, inventDay, inventOne, repairDay, cook, amount, sites, groceries, shopAmount } from './recipes.js';

const $ = (sel, root = document) => root.querySelector(sel);
const app = $('#app');
const dialog = $('#dialog');
const askBox = $('#ask');

/* ---------- Kleine bouwstenen ---------- */

const ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  edit: '<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
  reset: '<path d="M4.500 12.500a7.500 7.500 0 1 0 2.200-5.300L4 10M4 4.500V10h5.500"/>',
  routines: '<path d="M4 6.5L5.500 8l3-3M4 16.5L5.500 18l3-3M12 7h8M12 17h8"/>',
  progress: '<path d="M4 17l5-6 4 3.500L20 6M15 6h5v5"/>',
  advice: '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M7.500 12a4.500 4.500 0 0 1 9 0zM12 12l1.500-2.500"/>',
  food: '<path d="M12 7c-2-2.500-7-1.500-7 4 0 5 3.500 9 5.500 9 .8 0 1-.5 1.500-.5s.7.5 1.500.5c2 0 5.500-4 5.500-9 0-5.500-5-6.500-7-4zM12 7c0-2 1-3.500 3-4"/>',
  muscles: '<circle cx="12" cy="4.500" r="2"/><path d="M5 10l4-1.500h6l4 1.500M9 8.500l.5 6-1 6.500M15 8.500l-.5 6 1 6.500M9.500 14.500h5"/>',
  basket: '<path d="M4 9h16l-1.500 10.500h-13zM8 9l3-5M16 9l-3-5M9.500 13v3M14.500 13v3"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9.500 2h5"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const nSets = (n) => plural(n, 'set', 'sets');
const link = (page, id) => `#/${page}/${encodeURIComponent(id)}`;
const input = (n) => n.toLocaleString('nl-NL', { maximumFractionDigits: 2, useGrouping: false });
const weightText = (kg) => (kg >= 10000 ? `${num(kg / 1000, 1)} ton` : `${num(kg, 0)} kg`);

// Eigen foto van het apparaat, of anders de tekening. De foto is in clean() gecontroleerd.
function picture(m) {
  const src = m.photo;
  return `<span class="pic">${src ? `<img src="${esc(src)}" alt="">` : art(m.name)}</span>`;
}
const checkMark = (on) => `<span class="tick${on ? ' on' : ''}" aria-hidden="true">${on ? icon('check') : ''}</span>`;

function dayLabel(key, long) {
  const now = new Date();
  if (key === dayKey(now)) return 'Vandaag';
  if (key === dayKey(addDays(now, -1))) return 'Gisteren';
  const date = dayDate(key);
  const opts = long ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short', day: 'numeric', month: 'short' };
  if (date.getFullYear() !== now.getFullYear()) opts.year = 'numeric';
  return date.toLocaleDateString('nl-NL', opts);
}
const shortDate = (d) => d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });

// "3 × 10 · 50 kg", opeenvolgende gelijke sets samengevoegd
function summary(sets) {
  const runs = [];
  for (const s of sets) {
    const last = runs[runs.length - 1];
    if (last && last.kg === s.kg && last.reps === s.reps) last.n++;
    else runs.push({ n: 1, kg: s.kg, reps: s.reps });
  }
  return runs.map((r) => `${r.n} × ${r.reps} · ${num(r.kg)} kg`).join(', ');
}
const matchesPlan = (m, sets) => sets.length === m.sets && sets.every((s) => s.kg === m.kg && s.reps === m.reps);

const head = (title) => `<header class="head"><h1>${title}</h1></header>`;
// Kop van een pagina die op het dashboard staat
const pageHead = (title) => `<header class="head page"><a class="round" href="#/dashboard" aria-label="Terug naar Dashboard">${icon('back')}</a><h1>${title}</h1></header>`;
const subhead = (right = '') => `<header class="bar"><button class="round" data-act="back" aria-label="Terug">${icon('back')}</button>${right}</header>`;
const tile = (value, label) => `<div class="tile"><b>${value}</b><span>${label}</span></div>`;

let toastTimer;
function toast(text) {
  const el = $('#toast');
  // Een open dialoog ligt boven de rest van de pagina, dus de melding moet daarin staan.
  (dialog.open ? dialog : document.body).append(el);
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function store(message) {
  pruneDays();
  syncDay(dayKey(Date.now()));
  const ok = save();
  if (!ok) toast('Opslaan is mislukt: geen opslagruimte');
  else if (message) toast(message);
  return ok;
}

/* ---------- Invoervelden ---------- */

const FIELDS = {
  kg: { label: 'Gewicht', hint: 'kg', step: 2.5, min: 0, max: 999 },
  reps: { label: 'Reps', step: 1, min: 1, max: 999, integer: true },
  sets: { label: 'Sets', step: 1, min: 1, max: 20, integer: true },
  age: { label: 'Leeftijd', hint: 'jaar', step: 1, min: 10, max: 100, start: 25, integer: true },
  height: { label: 'Lengte', hint: 'cm', step: 1, min: 120, max: 230, start: 175, integer: true },
  weight: { label: 'Gewicht', hint: 'kg', step: 0.5, min: 30, max: 300, start: 75 },
  target: { label: 'Doelgewicht', hint: 'kg', step: 0.5, min: 30, max: 300 },
  weeks: { label: 'Weken', hint: `${MIN_WEEKS} t/m ${MAX_WEEKS}`, step: 1, min: MIN_WEEKS, max: MAX_WEEKS, integer: true },
  budget: { label: 'Budget', hint: 'euro', step: 1, min: 1, max: 2000, start: 10 },
  step: { label: 'Stap per tik', hint: 'kg', step: 0.5, min: 0.5, max: 50 },
};

function parseField(name, text) {
  const f = FIELDS[name];
  const t = String(text).trim().replace(',', '.');
  let n = Number(t);
  if (name === 'height' && n > 1 && n < 3) n = Math.round(n * 100); // 1,80 meter mag ook
  if (!t || !Number.isFinite(n) || n < f.min || n > f.max || (f.integer && !Number.isInteger(n))) return null;
  return Math.round(n * 100) / 100;
}

function field(name, value, step = FIELDS[name].step) {
  const f = FIELDS[name];
  const button = (dir, sign, word) => `<button type="button" class="step" data-act="step" data-field="${name}" data-by="${dir * step}" aria-label="${f.label} ${word}">${sign}</button>`;
  return `<div class="field">
    <label for="f-${name}">${f.label}${f.hint ? ` <span>${f.hint}</span>` : ''}</label>
    <div class="stepper">${button(-1, '−', 'omlaag')}
      <input id="f-${name}" name="${name}" inputmode="${f.integer ? 'numeric' : 'decimal'}" autocomplete="off" value="${value === null ? '' : input(value)}">
      ${button(1, '+', 'omhoog')}</div>
  </div>`;
}

// Leest velden uit; meldt en focust het eerste ongeldige veld.
function readFields(form, names) {
  const out = {};
  for (const name of names) {
    const value = parseField(name, form.elements[name].value);
    if (value === null) {
      const f = FIELDS[name];
      const details = form.elements[name].closest('details');
      if (details) details.open = true;
      toast(`${f.label}: vul een ${f.integer ? 'heel getal' : 'getal'} van ${input(f.min)} t/m ${f.max} in`);
      form.elements[name].focus();
      return null;
    }
    out[name] = value;
  }
  return out;
}

/* ---------- Training: de afvinklijst ---------- */

let query = '';
let metric = 'kg'; // grafiek op het apparaatscherm
let showAll = false; // hele geschiedenis van het apparaat
let monthOffset = 0; // kalender

let day = dayKey(Date.now()); // de dag die op Training open staat

const WEEKDAYS = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];

// Keuzelijst met het vaste schema voor een weekdag (0 = maandag).
const planSelect = (i) => `<select data-plan="${i}" aria-label="Schema op ${WEEKDAYS[i]}">
  <option value="">Rustdag</option>${db.routines.map((r) => `<option value="${esc(r.id)}"${db.plan[i] === r.id ? ' selected' : ''}>${esc(r.name)}</option>`).join('')}</select>`;

function weekStrip() {
  const start = monday(Date.now());
  const today = dayKey(Date.now());
  const days = WEEKDAYS.map((name, i) => {
    const key = dayKey(addDays(start, i));
    const p = dayProgress(key);
    return { name, key, on: db.doneDays.includes(key), planned: p.total > 0, p };
  });
  const n = days.filter((d) => d.on).length;
  const goal = plannedDays(start);
  const weeks = streak();
  const state = (d) => (d.on ? 'klaar' : d.planned ? `${d.p.ready} van ${d.p.total} gedaan` : 'rustdag');
  return `<section class="week">
    <p>${goal ? `<b>${n} van ${goal}</b> trainingen deze week` : 'Kies per dag een schema'}${weeks > 1 ? `, ${weeks} weken op rij gehaald` : ''}</p>
    <div>${days.map((d) => `<button class="day${d.key === today ? ' today' : ''}" data-act="day" data-key="${d.key}" aria-pressed="${d.key === day}" aria-label="${d.name}: ${state(d)}">
      <em>${d.name.slice(0, 2)}</em>${d.on ? checkMark(true) : d.planned
        ? `<span class="tick ring" style="--p:${d.p.ready / d.p.total}" aria-hidden="true"></span>`
        : '<span class="tick rest" aria-hidden="true"></span>'}</button>`).join('')}</div>
  </section>`;
}

// instead: de oefening uit het schema waar deze vandaag voor in de plaats komt
function trainRow(m, instead) {
  const sets = setsOn(m.id, day);
  const isDone = sets.length > 0;
  return `<li class="row train${isDone ? ' done' : ''}">
    ${picture(m)}
    <button class="grow cover" data-act="toggle" data-id="${esc(m.id)}" aria-pressed="${isDone}">
      <b>${esc(m.name)}${instead?.name ? ` <s aria-label="in plaats van ${esc(instead.name)}">${esc(instead.name)}</s>` : ''}</b><span class="figure">${isDone ? summary(sets) : `${m.sets} × ${m.reps} · ${num(m.kg)} kg`}</span></button>
    <button class="pencil" data-act="edit-machine" data-id="${esc(m.id)}" aria-label="${esc(m.name)} bewerken">${icon('edit')}</button>
    ${checkMark(isDone)}</li>`;
}

// Per spiergroep onder elkaar. De volgorde van het schema bepaalt welke groep eerst komt.
function groupedList(items) {
  const machines = items.map((i) => machineById(i.machineId));
  const instead = new Map(items.filter((i) => i.instead).map((i) => [i.machineId, machineById(i.instead)]));
  const groups = [...new Set(machines.map((m) => m.group))];
  return groups.map((g) => `<section class="muscle"><h2>${GROUP_LABEL[g]}</h2>
    <ul class="list">${machines.filter((m) => m.group === g).map((m) => trainRow(m, instead.get(m.id))).join('')}</ul></section>`).join('');
}

function viewTraining() {
  const date = dayDate(day);
  const weekday = (date.getDay() + 6) % 7;
  const routine = routineOn(day);
  const original = plannedOn(day);
  const { ready, total } = dayProgress(day);
  const planned = new Set(itemsOn(day).map((i) => i.machineId));
  const extra = db.machines.filter((m) => !planned.has(m.id) && setsOn(m.id, day).length);
  const { rest } = db.settings;
  let list;
  if (!routine) list = '<p class="card muted">Rustdag. Wil je toch trainen? Kies een schema met het ruilknopje.</p>';
  else if (!total) list = '<p class="card muted">Dit schema is nog leeg. Voeg er eerst apparaten aan toe.</p>';
  else list = groupedList(itemsOn(day));

  app.innerHTML = `${head(`${day === dayKey(Date.now()) ? 'Vandaag' : WEEKDAYS[weekday]} <small>${date.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}</small>`)}
    ${weekStrip()}
    <section class="today-plan"><div><p class="muted">Schema ${day === dayKey(Date.now()) ? 'van vandaag' : `op ${WEEKDAYS[weekday]}`}</p>
      <h2>${routine ? esc(routine.name) : 'Rustdag'}${routine !== original ? ` <s aria-label="in plaats van ${original ? esc(original.name) : 'rustdag'}">${original ? esc(original.name) : 'Rustdag'}</s>` : ''}</h2></div>
      <button class="round" data-act="swap" aria-label="Eenmalig ander schema kiezen">${icon('swap')}</button></section>
    ${openSwaps(day).includes(day) ? `<button class="small unswap" data-act="reset-swaps">${icon('reset')}Ruil terugzetten</button>` : ''}
    ${total || extra.length ? `<div class="status"><p>${db.doneDays.includes(day) ? '<b>Training klaar</b>' : total ? `<b>${ready} van ${total}</b> gedaan` : ''}</p>
      <div>${ready || extra.length ? `<button class="round" data-act="reset-day" aria-label="Alle vinkjes van deze dag weghalen">${icon('reset')}</button>` : ''}
      ${rest ? `<button class="small" data-act="rest">${icon('clock')}Rust ${rest} s</button>` : ''}</div></div>` : ''}
    ${total ? `<div class="progress" aria-hidden="true"><i style="width:${(ready / total) * 100}%"></i></div>` : ''}
    ${list}
    ${extra.length ? `<h2 class="section">Extra gedaan</h2><ul class="list">${extra.map((m) => trainRow(m)).join('')}</ul>` : ''}
    ${routine ? `<a class="btn top" href="${link('r', routine.id)}">Schema aanpassen</a>` : ''}
    <a class="btn top" href="#/machines">Alle apparaten</a>`;
}

function machineListHtml() {
  const q = query.trim().toLowerCase();
  const found = db.machines.filter((m) => m.name.toLowerCase().includes(q));
  if (!found.length) return `<p class="card muted">${q ? 'Geen apparaat gevonden.' : 'Nog geen apparaten.'} Tik op Toevoegen.</p>`;
  return GROUPS.map((group) => {
    const items = found.filter((m) => m.group === group).sort((a, b) => a.name.localeCompare(b.name, 'nl'));
    return items.length ? `<h2 class="section">${GROUP_LABEL[group]}</h2><ul class="list">${items.map((m) => trainRow(m)).join('')}</ul>` : '';
  }).join('');
}

function viewMachines() {
  app.innerHTML = `${subhead('<a class="small" href="#/library">Toevoegen</a>')}
    <h1>Alle apparaten <small>${dayLabel(day, true)}: tik op wat je extra hebt gedaan</small></h1>
    <input class="top" type="search" id="search" placeholder="Zoek apparaat" aria-label="Zoek apparaat" value="${esc(query)}">
    <div id="machines">${machineListHtml()}</div>`;
}

async function toggle(id) {
  if (day > dayKey(Date.now())) { toast('Deze dag komt nog. Afvinken kan pas op de dag zelf.'); return; }
  const m = machineById(id);
  const sets = setsOn(id, day);
  const wasDone = db.doneDays.includes(day);
  let message = '';
  if (sets.length) {
    if (!matchesPlan(m, sets) && !(await ask(`${m.name} weghalen?`, `Dit haalt ${nSets(sets.length)} van deze dag weg.`, 'Weghalen'))) return;
    const gone = new Set(sets.map((s) => s.id));
    db.sets = db.sets.filter((s) => !gone.has(s.id));
  } else {
    const before = setsOf(id);
    addSets(m, m.sets, day);
    if (before.length && m.kg > topKg(before)) message = `Nieuw record: ${num(m.kg)} kg`;
  }
  syncDay(day);
  if (!wasDone && db.doneDays.includes(day)) message = `${routineOn(day).name} is klaar, dag afgevinkt`;
  store(message);
  const scroll = window.scrollY;
  render();
  window.scrollTo(0, scroll);
  const btn = [...document.querySelectorAll('[data-act="toggle"]')].find((b) => b.dataset.id === id);
  if (btn) {
    btn.focus({ preventScroll: true });
    btn.closest('li').classList.add('just');
  }
}

// Een eerdere dag krijgt een tijdstip op die dag zelf, zodat de volgorde in je geschiedenis klopt.
function addSets(m, n, key = dayKey(Date.now())) {
  const past = key !== dayKey(Date.now());
  const start = past ? Math.max(+dayDate(key), ...db.sets.filter((s) => dayKey(s.ts) === key).map((s) => s.ts + 1)) : Date.now();
  for (let i = 0; i < n; i++) db.sets.push({ id: uid(), machineId: m.id, ts: start + i, kg: m.kg, reps: m.reps });
  if (past) db.sets.sort((a, b) => a.ts - b.ts);
}

/* ---------- Overige schermen ---------- */

const dayList = (sets) => `<ul class="list">${[...new Set(sets.map((s) => s.machineId))].map((id) => {
  const m = machineById(id);
  return `<li><a class="row" href="${link('m', id)}">${picture(m)}
    <span class="grow"><b>${esc(m.name)}</b><span class="muted">${summary(sets.filter((s) => s.machineId === id))}</span></span>${icon('next')}</a></li>`;
}).join('')}</ul>`;

function viewLibrary() {
  const have = new Set(db.machines.map((m) => m.name.toLowerCase()));
  app.innerHTML = `${subhead()}<h1>Apparaat toevoegen</h1>
    <button class="btn primary top" data-act="new-machine">Eigen apparaat maken</button>
    ${GROUPS.map((g) => {
      const items = LIBRARY.map((l, i) => [l, i]).filter(([l]) => l[1] === g && !have.has(l[0].toLowerCase()));
      return items.length ? `<h2 class="section">${GROUP_LABEL[g]}</h2><ul class="list">${items.map(([l, i]) => `<li><button class="row" data-act="add-library" data-i="${i}">
        ${picture({ name: l[0] })}<span class="grow"><b>${esc(l[0])}</b></span><span class="plus">+</span></button></li>`).join('')}</ul>` : '';
    }).join('')}`;
}

function machineCharts(days) {
  if (days.length < 2) return '<p class="card muted">Na twee trainingen op dit apparaat zie je hier je voortgang.</p>';
  const kinds = {
    kg: ['Gewicht', 'Zwaarste set', topKg],
    rm: ['1RM', 'Geschat maximum voor 1 rep', (sets) => Math.max(...sets.map(oneRm))],
    vol: ['Volume', 'Gewicht × reps per training', volume],
  };
  const [, title, fn] = kinds[metric];
  return `<div class="segmented" role="group" aria-label="Grafiek">${Object.entries(kinds).map(([k, v]) =>
    `<button data-act="metric" data-k="${k}" aria-pressed="${k === metric}">${v[0]}</button>`).join('')}</div>
    ${chart({
      title, kind: 'line', unit: 'kg', digits: metric === 'vol' ? 0 : 1,
      points: [...days].reverse().slice(-30).map((d) => ({ ts: +dayDate(d.key), label: shortDate(dayDate(d.key)), value: fn(d.sets) })),
    })}`;
}

function howHtml(name) {
  const how = howTo(name);
  return how ? `<section class="card"><h2>Zo doe je het</h2><ol class="steps">${how.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    <h2 class="top-gap">Let op</h2><ul class="care">${how.care.map((s) => `<li>${s}</li>`).join('')}<li>Doet het pijn? Stop dan en neem minder gewicht.</li></ul></section>` : '';
}

function viewMachine(m) {
  const sets = setsOf(m.id);
  const days = byDay(sets);
  const best = bestSet(sets);
  const setRow = (s, i) => `<li><button class="row slim" data-act="edit-set" data-id="${esc(s.id)}">
      <span class="muted">Set ${i + 1}</span><span class="grow figure">${num(s.kg)} kg × ${s.reps}</span>
      ${s.id === best.id ? '<span class="tag">Record</span>' : ''}${icon('edit')}</button></li>`;
  const shown = showAll ? days : days.slice(0, 4);
  app.innerHTML = `${subhead(`<button class="small" data-act="edit-machine" data-id="${esc(m.id)}">${icon('edit')}Bewerk</button>`)}
    <div class="title">${picture(m)}<div><h1>${esc(m.name)}</h1><p class="muted">${GROUP_LABEL[m.group]}${m.note ? `, ${esc(m.note)}` : ''}</p></div></div>
    ${best ? `<div class="tiles">${tile(`${num(best.kg)} kg`, `zwaarst, ${best.reps} reps`)}${tile(`${num(Math.max(...sets.map(oneRm)), 1)} kg`, 'geschat 1RM')}${tile(days.length, days.length === 1 ? 'training' : 'trainingen')}</div>` : ''}
    ${howHtml(m.name)}
    ${machineCharts(days)}
    <button class="btn" data-act="extra-set" data-id="${esc(m.id)}">Losse set van vandaag toevoegen</button>
    ${shown.map((d) => `<h2 class="section">${dayLabel(d.key)}</h2><ul class="list">${d.sets.map(setRow).join('')}</ul>`).join('')}
    ${shown.length < days.length ? `<button class="btn top" data-act="show-all">Toon alle ${days.length} trainingen</button>` : ''}`;
}

function viewRoutines() {
  app.innerHTML = pageHead("Schema's")
    + `<section class="card"><h2>Mijn week</h2>${WEEKDAYS.map((name, i) => `<label class="plan"><span>${name}</span>${planSelect(i)}</label>`).join('')}</section>
      <h2 class="section">Mijn schema's</h2>`
    + (db.routines.length ? `<ul class="list">${db.routines.map((r) => `<li><a class="row" href="${link('r', r.id)}">
      <span class="grow"><b>${esc(r.name)}</b><span class="muted">${r.items.map((i) => esc(machineById(i.machineId).name)).join(', ') || 'Nog leeg'}</span></span>${icon('next')}</a></li>`).join('')}</ul>`
      : '<p class="card muted">Een schema is een vaste lijst apparaten voor één training. Daarna kies je hierboven op welke dag je het doet.</p>')
    + '<a class="btn primary top" href="#/maker">Schema laten maken</a><button class="btn" data-act="new-routine">Zelf een schema maken</button>';
}

/* ---------- Schema laten maken ---------- */

let maker = null; // { aim, level, days, change, week }: je keuzes en het voorstel
function startMaker() {
  const days = db.plan.flatMap((id, i) => (routineById(id) ? [i] : [])).slice(0, MAX_DAYS);
  maker = { aim: { lose: 'fit' }[db.body.goal] || 'muscle', level: 'start', days: days.length ? days : [0, 2, 4], change: true };
  maker.week = makeWeek(maker);
}
// Onder de 18 geen zware sets met weinig reps.
const makerAmount = (name) => amountFor(name, maker.aim, maker.aim === 'strength' && db.body.age && db.body.age < 18 ? 'start' : maker.level);

function viewMaker() {
  if (!maker) startMaker();
  const choice = (key, options, label) => `<div class="segmented" role="group" aria-label="${label}">${Object.entries(options).map(([k, text]) =>
    `<button data-act="maker" data-k="${key}" data-v="${k}" aria-pressed="${maker[key] === k}">${text}</button>`).join('')}</div>`;
  const { routines, plan } = maker.week;
  app.innerHTML = `${subhead()}<h1>Schema laten maken</h1>
    <section class="card"><h2>Wat wil je?</h2>${choice('aim', AIMS, 'Doel')}
      <h2 class="top-gap">Hoeveel ervaring heb je?</h2>${choice('level', SKILLS, 'Ervaring')}
      <h2 class="top-gap">Op welke dagen train je?</h2>
      <div class="week-pick" role="group" aria-label="Trainingsdagen">${WEEKDAYS.map((name, i) => `<button data-act="maker-day" data-i="${i}" aria-pressed="${maker.days.includes(i)}" aria-label="${name}">${name.slice(0, 2)}</button>`).join('')}</div>
      <p class="muted why">${plural(maker.days.length, 'dag', 'dagen')} per week. ${maker.days.length > 4 && maker.level === 'start' ? 'Voor een beginner is 2 tot 4 dagen genoeg.' : 'Je kunt 1 tot 6 dagen kiezen.'}</p></section>
    <h2 class="section">Jouw week</h2>
    ${routines.map((r, n) => `<section class="proposal"><h2>${r.name}</h2><p class="muted">${WEEKDAYS.filter((_, i) => plan[i] === n).join(' en ')}</p>
      <ul class="list">${r.items.map((name, i) => { const a = makerAmount(name); return `<li class="row">${picture(db.machines.find((m) => m.name === name) || { name })}
        <span class="grow"><b>${esc(name)}</b><span class="muted">${a.sets} × ${a.reps}</span></span>
        ${alternatives(name).length ? `<button class="pencil" data-act="maker-other" data-r="${n}" data-i="${i}" aria-label="${esc(name)} vervangen door een andere oefening">${icon('swap')}</button>` : ''}</li>`; }).join('')}</ul></section>`).join('')}
    <label class="check card"><input type="checkbox" id="maker-change"${maker.change ? ' checked' : ''}><span>Pas sets en reps ook aan bij apparaten die ik al heb. Mijn gewichten blijven staan.</span></label>
    <button class="btn primary" data-act="maker-save">Zet in mijn app</button>
    <p class="muted top-gap">Begin licht: kies een gewicht waarbij je na de laatste herhaling nog 2 of 3 keer had gekund. Heb je een blessure of klacht, vraag dan eerst advies aan je huisarts of fysiotherapeut.</p>`;
}

async function saveMaker() {
  if (!(await ask('Dit schema gebruiken?', "Je weekplanning wordt vervangen. Je oude schema's blijven bewaard bij Mijn schema's.", 'Gebruiken'))) return;
  const today = dayKey(Date.now());
  const now = routineOn(today);
  const added = maker.week.routines.map((r) => {
    let name = r.name;
    for (let n = 2; db.routines.some((x) => x.name === name); n++) name = `${r.name} ${n}`;
    const items = r.items.map((title) => {
      let m = db.machines.find((x) => x.name.toLowerCase() === title.toLowerCase());
      const isNew = !m;
      if (isNew) db.machines.push(m = libraryMachine(LIBRARY.find(([l]) => l === title)));
      if (isNew || maker.change) Object.assign(m, makerAmount(title));
      return { machineId: m.id };
    });
    const routine = { id: uid(), name, items };
    db.routines.push(routine);
    return routine;
  });
  // Ruilen van vandaag en later horen bij de oude week. Ben je vandaag al begonnen, dan blijft vandaag zoals het was.
  for (const key of Object.keys(db.swaps)) if (key >= today) delete db.swaps[key];
  db.plan = maker.week.plan.map((n) => (n < 0 ? '' : added[n].id));
  if (now && itemsOn(today) && now.items.some((i) => setsOn(db.subs[today]?.[i.machineId] || i.machineId, today).length)) db.swaps[today] = now.id;
  maker = null;
  store('Je nieuwe schema staat klaar');
  location.replace('#/routines');
}

function viewRoutine(r) {
  const used = new Set(r.items.map((i) => i.machineId));
  const free = db.machines.filter((m) => !used.has(m.id)).sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  app.innerHTML = `${subhead(`<button class="small" data-act="rename-routine" data-id="${esc(r.id)}">${icon('edit')}Bewerk</button>`)}
    <h1>${esc(r.name)}</h1>
    <p class="muted">${WEEKDAYS.filter((_, i) => db.plan[i] === r.id).join(', ') || "Nog niet op een dag gezet. Dat doe je bij Schema's onder Mijn week."}</p>
    ${r.items.length ? `<h2 class="section">In dit schema</h2>
      ${r.items.length > 1 ? '<p class="muted hint">Houd een balk ingedrukt en sleep hem naar de juiste plek. Op Training staan ze per spiergroep bij elkaar.</p>' : ''}
      <ul class="list" id="order" data-id="${esc(r.id)}">${r.items.map((it, i) => {
      const m = machineById(it.machineId);
      return `<li class="row train">${picture(m)}
        <span class="grow" tabindex="0" role="button" aria-label="${esc(m.name)}, plek ${i + 1} van ${r.items.length}. Verplaats met pijl omhoog of omlaag."><b>${esc(m.name)}</b></span>
        <button class="pencil" data-act="item-remove" data-id="${esc(r.id)}" data-i="${i}" aria-label="${esc(m.name)} uit schema halen">${icon('close')}</button></li>`;
    }).join('')}</ul>` : ''}
    ${free.length ? `<h2 class="section">Tik om toe te voegen</h2><ul class="list">${free.map((m) => `<li><button class="row" data-act="item-add" data-id="${esc(r.id)}" data-machine="${esc(m.id)}">
      ${picture(m)}<span class="grow"><b>${esc(m.name)}</b></span><span class="plus">+</span></button></li>`).join('')}</ul>` : ''}`;
}

function calendar() {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1, 12);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const trained = new Set(db.sets.map((s) => dayKey(s.ts)));
  const cells = '<span></span>'.repeat((first.getDay() + 6) % 7) + Array.from({ length: count }, (_, i) => {
    const key = dayKey(addDays(first, i));
    const full = db.doneDays.includes(key);
    const cls = ` class="${key === dayKey(now) ? 'today' : ''}${trained.has(key) && !full ? ' part' : ''}"`;
    return trained.has(key) ? `<a href="${link('day', key)}"${cls} aria-label="${dayLabel(key, true)}, ${full ? 'schema klaar' : 'deels gedaan'}">${i + 1}</a>` : `<span${cls}>${i + 1}</span>`;
  }).join('');
  return `<section class="card"><div class="split">
      <button class="round" data-act="month" data-by="-1" aria-label="Vorige maand">${icon('back')}</button>
      <h2>${first.toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' })}</h2>
      <button class="round" data-act="month" data-by="1" aria-label="Volgende maand"${monthOffset >= 0 ? ' disabled' : ''}>${icon('next')}</button></div>
    <div class="calendar">${[...'mdwdvzz'].map((l) => `<em>${l}</em>`).join('')}${cells}</div></section>`;
}

function viewProgress() {
  const now = new Date();
  const inMonth = (offset) => {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    return db.sets.filter((s) => { const t = new Date(s.ts); return t.getMonth() === d.getMonth() && t.getFullYear() === d.getFullYear(); });
  };
  const month = inMonth(0);
  const doneIn = (offset) => {
    const key = dayKey(new Date(now.getFullYear(), now.getMonth() + offset, 1)).slice(0, 7);
    return db.doneDays.filter((k) => k.startsWith(key)).length;
  };
  const start = monday(now);
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const from = addDays(start, (i - 7) * 7);
    const a = dayKey(from), b = dayKey(addDays(from, 7));
    return { ts: +from, label: shortDate(from), value: volume(db.sets.filter((s) => dayKey(s.ts) >= a && dayKey(s.ts) < b)) };
  });
  const since = dayKey(addDays(now, -27));
  const perGroup = GROUPS.map((g) => [g, db.sets.filter((s) => dayKey(s.ts) >= since && machineById(s.machineId).group === g).length])
    .filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  const records = recentRecords(5);
  const w = db.weights;

  app.innerHTML = pageHead('Voortgang')
    + `<div class="tiles">${tile(doneIn(0), 'trainingen deze maand')}${tile(doneIn(-1), 'vorige maand')}${tile(weightText(volume(month)), 'deze maand')}</div>`
    + calendar()
    + '<a class="btn" href="#/log">Alle trainingen bekijken</a>'
    + (weeks.some((x) => x.value) ? chart({ title: 'Verplaatst per week', kind: 'bar', unit: 'kg', digits: 0, points: weeks }) : '')
    + (perGroup.length ? `<section class="card"><h2>Sets per spiergroep</h2><p class="muted">Afgelopen 4 weken</p>
        <dl class="bars">${perGroup.map(([g, n]) => `<div><dt>${GROUP_LABEL[g]}</dt><dd><i style="width:${(n / perGroup[0][1]) * 100}%"></i></dd><dd class="figure">${n}</dd></div>`).join('')}</dl></section>` : '')
    + (records.length ? `<h2 class="section">Laatste records</h2><ul class="list">${records.map((s) => {
      const m = machineById(s.machineId);
      return `<li><a class="row" href="${link('m', m.id)}">${picture(m)}<span class="grow"><b>${esc(m.name)}</b>
        <span class="muted">${num(s.kg)} kg, ${dayLabel(dayKey(s.ts)).toLowerCase()}</span></span><span class="tag">+${num(s.gain)} kg</span></a></li>`;
    }).join('')}</ul>` : '')
    + '<h2 class="section">Lichaamsgewicht</h2>'
    + (w.length ? chart({ title: 'Gemeten', kind: 'line', unit: 'kg', points: w.slice(-60).map((x) => ({ ts: +dayDate(x.day), label: shortDate(dayDate(x.day)), value: x.kg })) }) : '')
    + '<button class="btn" data-act="weigh">Gewicht invullen</button>';
}

/* ---------- Advies: BMI en kcal per dag ---------- */

const LEVELS = { under: 'Ondergewicht', healthy: 'Gezond gewicht', over: 'Overgewicht', obese: 'Ernstig overgewicht' };
const lengthText = (cm) => `${(cm / 100).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m`;

// Gegevens voor de berekening, of null als er nog iets mist. Het gewicht is je laatste meting.
function bodyData() {
  const last = db.weights[db.weights.length - 1];
  const { sex, age, height, activity } = db.body;
  return sex && age && height && activity && last ? { sex, age, height, activity, kg: last.kg } : null;
}

function viewAdvice() {
  const body = bodyData();
  if (!body) {
    app.innerHTML = `${pageHead('Advies')}<section class="card"><h2>Bereken je BMI en kcal per dag</h2>
      <p class="muted">Vul in of je man of vrouw bent, je leeftijd, lengte, gewicht en hoeveel je beweegt. Daarna kies je een doel.</p>
      <button class="btn primary top" data-act="body">Gegevens invullen</button></section>`;
    return;
  }
  const mine = `<section class="card mine"><div><h2>Jouw gegevens</h2>
      <p class="muted">${body.sex === 'm' ? 'Man' : 'Vrouw'}, ${body.age} jaar, ${lengthText(body.height)}, ${num(body.kg)} kg<br>${ACTIVITY.find(([v]) => v === body.activity)[1]}</p></div>
      <button class="round" data-act="body" aria-label="Gegevens wijzigen">${icon('edit')}</button></section>`;
  if (body.age < 18) {
    app.innerHTML = `${pageHead('Advies')}${mine}<p class="card">Dit advies is voor mensen vanaf 18 jaar. Ben je jonger, dan groei je nog en gelden er andere getallen. Vraag je huisarts of een diëtist om advies.</p>`;
    return;
  }
  const b = bmiInfo(body);
  const { goal, weeks } = db.body;
  const place = Math.min(98, Math.max(2, ((b.bmi - 15) / 25) * 100));
  const at = (v) => ((v - 15) / 25) * 100;
  const why = {
    under: 'Je weegt weinig voor je lengte. Aankomen past het best bij jou.',
    healthy: 'Je gewicht past bij je lengte. Op gewicht blijven is een goed doel. Aankomen kan ook, als je spieren wilt opbouwen.',
    over: 'Je weegt wat veel voor je lengte. Afvallen past het best bij jou. Heb je veel spieren, dan kan je BMI te hoog uitvallen.',
    obese: 'Je weegt veel voor je lengte. Afvallen past het best bij jou. Overleg met je huisarts, die kan je erbij helpen.',
  }[b.level];
  app.innerHTML = `${pageHead('Advies')}${mine}
    <section class="card"><p class="muted">Jouw BMI</p>
      <p class="big">${num(b.bmi, 1)} <span>${LEVELS[b.level]}</span></p>
      <div class="scale" aria-hidden="true" style="--low:${at(b.low)}%;--high:${at(b.high)}%"><i style="left:${place}%"></i></div>
      <p class="muted">Gezond bij jouw lengte: ${num(b.minKg, 1)} tot ${num(b.maxKg, 1)} kg (BMI ${num(b.low, 1)} tot ${num(b.high, 1)}).</p>
      <p class="why">${why}</p></section>
    <h2 class="section">Wat is je doel?</h2>
    <ul class="list">${['lose', 'keep', 'gain'].map((g) => `<li><button class="row slim" data-act="goal" data-goal="${g}" aria-pressed="${g === goal}">
      <b class="grow">${GOALS[g]}</b>${g === b.suggest ? '<span class="tag">Past bij jou</span>' : ''}${checkMark(g === goal)}</button></li>`).join('')}</ul>
    ${goal && !(goal === 'lose' && b.level === 'under') && goal !== 'keep' ? `<form class="card">${field('target', db.body.target)}${field('weeks', weeks)}</form>` : ''}
    <div id="advice" aria-live="polite">${goal ? adviceHtml() : ''}</div>`;
}

const WEEKS_HELP = `Typ hierboven een heel getal van ${MIN_WEEKS} tot en met ${MAX_WEEKS}. Dan zie je hoeveel kcal je per dag kunt eten.`;

function adviceHtml() {
  const body = bodyData();
  const { goal, target, weeks } = db.body;
  const b = bmiInfo(body);
  const card = (title, text, buttons = '') => `<section class="card"><h2>${title}</h2><p>${text}</p>${buttons}</section>`;
  if (goal === 'lose' && b.level === 'under') return card('Afvallen is nu niet gezond', 'Je hebt al ondergewicht. Kies aankomen, of praat met je huisarts als je toch wilt afvallen.');
  if (goal !== 'keep' && !weeks) return card('In hoeveel weken?', WEEKS_HELP);
  const p = makePlan(body, { goal, target, weeks });
  if (p.error === 'direction') return card('Kies een ander doelgewicht', goal === 'lose' ? `Je weegt nu ${num(body.kg)} kg. Vul een lager gewicht in.` : `Je weegt nu ${num(body.kg)} kg. Vul een hoger gewicht in.`);
  if (p.error === 'underweight') return card('Dit doel is te laag', `Onder ${num(p.minKg, 1)} kg heb je ondergewicht.`, `<button class="btn primary top" data-act="target" data-kg="${p.minKg}">Maak het ${num(p.minKg, 1)} kg</button>`);
  if (p.error === 'floor') return card('Minder eten is hier niet veilig', `Je zou dan onder ${num(p.floor, 0)} kcal per dag komen. Beweeg liever meer, of vraag een diëtist om hulp.`);
  if (!p.ok) {
    const option = p.minWeeks <= MAX_WEEKS ? p.minWeeks : 0;
    const reach = body.kg + (goal === 'lose' ? -p.maxTotal : p.maxTotal);
    return card('Dit gaat te snel', `${num(p.total, 1)} kg ${goal === 'lose' ? 'afvallen' : 'aankomen'} in ${weeks} weken is niet gezond. In ${weeks} weken kan hoogstens ongeveer ${num(p.maxTotal, 1)} kg. Voor jouw doel heb je minstens ${p.minWeeks} weken nodig.`,
      `${option ? `<button class="btn primary top" data-act="weeks" data-n="${option}">Kies ${option} weken</button>` : ''}
       ${p.maxTotal >= 0.1 ? `<button class="btn${option ? '' : ' primary'} top" data-act="target" data-kg="${Math.round(reach * 10) / 10}">Maak het doel ${num(reach, 1)} kg</button>` : ''}`);
  }
  const diff = Math.abs(p.need - p.kcal);
  const trainings = plannedDays(monday(Date.now()));
  const end = addDays(new Date(), weeks * 7).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  const food = {
    lose: 'Eet veel groente, volkoren producten en mager eiwit. Dat vult goed met weinig kcal. Laat frisdrank, alcohol en snacks het eerst weg.',
    keep: 'Eet gevarieerd: groente, fruit, volkoren producten, noten en genoeg eiwit.',
    gain: 'Eet vaker een kleine maaltijd en neem extra noten, kaas, pindakaas of volle yoghurt. Kom liever niet aan met snoep en frisdrank.',
  }[goal];
  const training = {
    lose: 'Blijf je krachttraining doen, dan verlies je vooral vet en houd je je spieren.',
    keep: 'Probeer steeds iets zwaarder te trainen, dan word je sterker op hetzelfde gewicht.',
    gain: 'Train met gewichten en maak het steeds iets zwaarder, dan komt er ook spier bij en niet alleen vet.',
  }[goal];
  return `<section class="card"><p class="muted">${goal === 'keep' ? 'Om op gewicht te blijven eet je ongeveer' : `Om in ${weeks} weken ${num(target)} kg te wegen eet je ongeveer`}</p>
      <p class="big">${num(p.kcal, 0)} <span>kcal per dag</span></p>
      ${goal === 'keep' ? '' : `<dl class="facts">
        <div><dt>Je verbruikt nu ongeveer</dt><dd>${num(p.need, 0)} kcal</dd></div>
        <div><dt>${goal === 'lose' ? 'Minder eten per dag' : 'Extra eten per dag'}</dt><dd>${num(diff, 0)} kcal</dd></div>
        <div><dt>${goal === 'lose' ? 'Afvallen per week' : 'Aankomen per week'}</dt><dd>${num(p.perWeek, 2)} kg</dd></div>
        <div><dt>Klaar rond</dt><dd>${end}</dd></div>
        <div><dt>Daarna op gewicht blijven</dt><dd>${num(p.after, 0)} kcal</dd></div></dl>`}</section>
    <section class="card"><h2>Zo pak je het aan</h2><ul class="tips">
      <li><b>Eiwit:</b> ongeveer ${num(p.protein, 0)} gram per dag, verdeeld over je maaltijden.</li>
      <li><b>Eten:</b> ${food}</li>
      <li><b>Trainen:</b> ${training} In je weekplanning ${trainings === 1 ? 'staat 1 training' : `staan ${trainings} trainingen`}${trainings < 2 ? '. Maak er minstens 2 van' : ''}.</li>
      <li><b>Bewegen:</b> minstens 150 minuten per week, zoals wandelen of fietsen.</li>
      <li><b>Wegen:</b> weeg jezelf 1 keer per week en vul het hier in. Het advies rekent dan opnieuw. Verandert je gewicht na 3 weken anders dan gepland, pas dan ongeveer 100 tot 200 kcal per dag aan${goal === 'lose' ? `, maar eet niet minder dan ${body.sex === 'm' ? '1.500' : '1.200'} kcal` : ''}.</li></ul></section>
    <p class="muted">Dit is een schatting; je echte verbruik kan een paar honderd kcal anders zijn. Ben je zwanger of geef je borstvoeding, heb je een ziekte zoals diabetes of een nierziekte, gebruik je medicijnen of heb je (gehad) een eetstoornis? Volg dit advies dan niet zonder je huisarts of diëtist.</p>`;
}

function bodyDialog() {
  const { sex, age, height, activity } = db.body;
  const last = db.weights[db.weights.length - 1];
  openDialog(`<h2>Jouw gegevens</h2>
    <div class="segmented sex" role="radiogroup" aria-label="Man of vrouw">${[['m', 'Man'], ['f', 'Vrouw']].map(([v, label]) =>
      `<label><input type="radio" name="sex" value="${v}"${sex === v ? ' checked' : ''}><span>${label}</span></label>`).join('')}</div>
    ${field('age', age)}${field('height', height)}${field('weight', last ? last.kg : null)}
    <label>Hoeveel beweeg je?<select name="activity"><option value="">Kies</option>${ACTIVITY.map(([v, label]) => `<option value="${v}"${activity === v ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
    <p class="error" role="alert"></p>
    <button class="btn primary">Bereken</button>`,
  (form) => {
    const error = $('.error', form);
    error.textContent = form.elements.sex.value ? '' : 'Kies man of vrouw.';
    if (error.textContent) { form.elements.sex[0].focus(); return; }
    const values = readFields(form, ['age', 'height', 'weight']);
    if (!values) return;
    if (!form.elements.activity.value) { error.textContent = 'Kies hoeveel je beweegt.'; form.elements.activity.focus(); return; }
    const before = last?.kg;
    Object.assign(db.body, { sex: form.elements.sex.value, age: values.age, height: values.height, activity: Number(form.elements.activity.value) });
    if (values.weight !== before) {
      saveWeight(values.weight);
      if (['lose', 'gain'].includes(db.body.goal) && db.body.target === null) db.body.target = defaultTarget(bodyData(), db.body.goal);
    }
    done('Berekend');
  });
}

/* ---------- Voeding: recepten verzinnen ---------- */

const euro = (n) => `€ ${n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// kcal per dag uit de adviespagina, of een uitleg waarom die er nog niet zijn.
function foodGoal() {
  const body = bodyData();
  if (!body) return { why: 'Vul eerst je gegevens in bij Advies. Dan weet de app hoeveel kcal je per dag nodig hebt.' };
  if (body.age < 18) return { why: 'Recepten op maat zijn voor mensen vanaf 18 jaar, omdat het kcal-advies dat ook is.' };
  const { goal, target, weeks } = db.body;
  if (!goal || (goal !== 'keep' && !weeks)) return { why: 'Kies eerst een doel en vul de weken in bij Advies.' };
  const p = makePlan(body, { goal, target, weeks });
  if (!p.ok || (goal === 'lose' && bmiInfo(body).level === 'under')) return { why: 'Je doel bij Advies kan zo niet veilig. Pas het daar eerst aan.' };
  return { kcal: p.kcal, protein: p.protein, goal };
}

// Wat niet meer past bij je smaak, budget of kcal wordt vervangen.
function checkMenu(goal) {
  const { food } = db;
  if (!food.menu || !food.budget) return;
  const next = repairDay(food, goal, food.menu);
  if (Object.keys(MEALS).every((m) => next[m] === food.menu[m])) return;
  food.menu = next;
  store();
}
function menuHtml(goal) {
  const { food } = db;
  if (!food.menu || !food.budget) return '';
  const [, per, days] = PERIODS[food.period];
  const low = Math.ceil(minimum(food, goal) * days);
  if (low > food.budget + 0.01) {
    return `<section class="card"><h2>Je budget is te laag</h2><p>Voor ${num(goal.kcal, 0)} kcal per dag en wat jij lekker vindt heb je minstens ongeveer ${euro(low)} ${per} nodig.</p>
      <button class="btn primary top" data-act="budget" data-n="${low}">Maak het ${euro(low)} ${per}</button></section>`;
  }
  checkMenu(goal);
  const made = Object.keys(MEALS).map((meal) => [meal, food.menu[meal] && cook(meal, food.menu[meal], food, goal.kcal)]);
  const found = made.map(([, r]) => r).filter(Boolean);
  const sum = (k) => found.reduce((n, r) => n + r[k], 0);
  return `<h2 class="section">Jouw dagmenu</h2>
    <div class="tiles">${tile(num(Math.round(sum('kcal') / 10) * 10, 0), `van ${num(goal.kcal, 0)} kcal`)}${tile(`${num(sum('protein'), 0)} g`, `eiwit, doel ${num(goal.protein, 0)} g`)}${tile(euro(sum('price') * days), `${per}, van ${euro(food.budget)}`)}</div>
    ${found.length ? `<a class="btn lead" href="#/shop">${icon('basket')}Boodschappenlijst</a>` : ''}
    ${made.map(([meal, r]) => `<section class="meal"><div class="split"><h2>${MEALS[meal][0]}</h2>
      ${r ? `<button class="small" data-act="other-meal" data-meal="${meal}" aria-label="Ander recept voor ${MEALS[meal][0].toLowerCase()}">${icon('swap')}Ander</button>` : ''}</div>
      ${r ? `<a class="row card-row" href="#/recipe/${meal}"><span class="grow"><b>${esc(r.title)}</b>
        <span class="muted">${num(Math.round(r.kcal / 10) * 10, 0)} kcal · ${num(r.protein, 0)} g eiwit · ${euro(r.price)} · ${r.time} min</span></span>${icon('next')}</a>`
        : '<p class="card muted">Niets gevonden. Haal bij je smaak iets weg uit de lijst Niet lekker, of kies een andere eetstijl.</p>'}</section>`).join('')}
    <p class="muted top-gap">Porties zijn voor 1 persoon. Voedingswaarden en prijzen zijn schattingen. Drink er vooral water, thee of koffie zonder suiker bij.</p>`;
}

const perDay = () => (db.food.budget && db.food.period !== 'day' ? `Dat is ${euro(dayBudget(db.food))} per dag.` : '');

function viewFood() {
  const goal = foodGoal();
  const { food } = db;
  if (goal.why) {
    app.innerHTML = `${pageHead('Voeding')}<section class="card"><h2>Recepten op maat</h2><p class="muted">${goal.why}</p>
      <a class="btn primary top" href="#/advice">Naar Advies</a></section>`;
    return;
  }
  const count = (v) => Object.values(food.taste).filter((x) => x === v).length;
  const target = db.body.goal === 'keep' ? '' : ` naar ${num(db.body.target)} kg in ${db.body.weeks} weken`;
  app.innerHTML = `${pageHead('Voeding')}
    <section class="card"><p class="muted">Uit je advies: ${GOALS[goal.goal].toLowerCase()}${target}</p>
      <p class="big">${num(goal.kcal, 0)} <span>kcal per dag</span></p></section>
    <form class="card" id="foodform">
      <h2>Wat vind je lekker?</h2>
      <a class="btn top" href="#/taste">${count(1)} lekker, ${count(-1)} niet lekker${icon('next')}</a>
      <label class="plan"><span>Eetstijl</span><select data-food="diet">${Object.entries(DIETS).map(([k, [label]]) => `<option value="${k}"${food.diet === k ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
      <h2 class="top-gap">Hoeveel mag het kosten?</h2>
      <div class="segmented" role="group" aria-label="Budget per dag, week of maand">${Object.entries(PERIODS).map(([k, [label]]) => `<button type="button" data-act="period" data-k="${k}" aria-pressed="${k === food.period}">${label}</button>`).join('')}</div>
      ${field('budget', food.budget, { day: 1, week: 5, month: 25 }[food.period])}
      <p class="muted">Voor al je eten samen, ${PERIODS[food.period][1]}, voor 1 persoon. <span id="per-day">${perDay()}</span></p>
    </form>
    <button class="btn primary" data-act="invent">${food.menu ? 'Verzin een nieuw dagmenu' : 'Verzin mijn dagmenu'}</button>
    <div id="menu">${menuHtml(goal)}</div>`;
}

// Per groep een beperkt aantal; vind je iets niet lekker, dan schuift het volgende ingrediënt in beeld.
const SHOWN = { p: 8, d: 6, c: 6, v: 10, f: 4, x: 4 };
let newest = ''; // laatst toegevoegde ingrediënt, om even op te laten vallen

const tasteList = (group) => {
  const { taste, diet } = db.food;
  const list = Object.values(FOODS).filter((f) => f.group === group && f.kind <= DIETS[diet][1] && taste[f.id] !== -1);
  return list.filter((f, i) => i < SHOWN[group] || taste[f.id] === 1);
};

function viewTaste() {
  const { taste } = db.food;
  const no = Object.values(FOODS).filter((f) => taste[f.id] === -1);
  app.innerHTML = `${subhead()}<h1>Wat vind je lekker?</h1>
    <p class="muted top-gap">Tik op een naam als je het lekker vindt. Tik op het kruisje als je het niet lekker vindt: het verdwijnt dan en je krijgt iets nieuws, zolang er nog iets over is.</p>
    ${Object.entries(FOOD_GROUPS).map(([g, label]) => {
      const list = tasteList(g);
      return `<h2 class="section">${label}</h2>${list.length ? `<div class="tastes">${list.map((f) => `<span class="taste${taste[f.id] === 1 ? ' on' : ''}${f.id === newest ? ' new' : ''}">
        <button data-act="like" data-id="${f.id}" aria-pressed="${taste[f.id] === 1}">${taste[f.id] === 1 ? icon('check') : ''}${esc(f.name)}</button>
        <button class="no" data-act="dislike" data-id="${f.id}" aria-label="${esc(f.name)} niet lekker">${icon('close')}</button></span>`).join('')}</div>`
        : '<p class="muted">Niets meer over in deze groep.</p>'}`;
    }).join('')}
    ${no.length ? `<h2 class="section">Niet lekker</h2><p class="muted">Dit komt nooit in je recepten. Tik om het terug te zetten.</p>
      <div class="tastes top-gap">${no.map((f) => `<button class="off" data-act="undislike" data-id="${f.id}" aria-label="${esc(f.name)} terugzetten">${esc(f.name)}</button>`).join('')}</div>` : ''}
    <p class="muted top-gap">Heb je een allergie? Zet het ingrediënt op niet lekker en lees altijd het etiket. Sauzen, bouillon en brood kunnen ook allergenen bevatten.</p>`;
}
function viewRecipe(meal) {
  const goal = foodGoal();
  if (!goal.why) checkMenu(goal);
  const r = !goal.why && db.food.menu?.[meal] && db.food.budget ? cook(meal, db.food.menu[meal], db.food, goal.kcal) : null;
  if (!r) { location.replace('#/food'); return; }
  app.innerHTML = `${subhead(`<button class="small" data-act="other-meal" data-meal="${meal}">${icon('swap')}Ander recept</button>`)}
    <h1>${esc(r.title)} <small>${MEALS[meal][0]}, 1 persoon, ${r.time} minuten</small></h1>
    <div class="tiles">${tile(num(Math.round(r.kcal / 10) * 10, 0), 'kcal')}${tile(`${num(r.protein, 0)} g`, 'eiwit')}${tile(euro(r.price), 'geschat')}</div>
    <section class="card"><h2>Dit heb je nodig</h2><p class="muted">Tik op een kruisje als je iets niet lekker vindt. Je krijgt dan een ander recept.</p><dl class="facts needs">${r.items.map((i) => `<div><dt>${esc(FOODS[i.id].name)}${FOODS[i.id].note ? ` <span class="muted">${FOODS[i.id].note}</span>` : ''}</dt><dd>${amount(i)}</dd><button class="no" data-act="dislike" data-id="${i.id}" aria-label="${esc(FOODS[i.id].name)} niet lekker">${icon('close')}</button></div>`).join('')}</dl>
      ${r.also ? `<p class="muted why">Ook lekker: ${r.also}.</p>` : ''}</section>
    <section class="card"><h2>Zo maak je het</h2><ol class="steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
    <h2 class="section">Meer zulke recepten</h2>
    <ul class="list">${sites(r.search).map(([name, url]) => `<li><a class="row slim" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="grow"><b>${name}</b></span>${icon('next')}</a></li>`).join('')}</ul>
    <p class="muted top-gap">Deze sites openen buiten de app en hebben internet nodig. De recepten daar zijn niet op jouw kcal gemaakt.</p>`;
}

// Alles uit je dagmenu in één lijst. De vinkjes horen bij dit menu: een ander menu begint weer leeg.
function shopping() {
  const goal = foodGoal();
  const { food } = db;
  if (goal.why || !food.menu || !food.budget) return null;
  checkMenu(goal);
  const recipes = Object.keys(MEALS).map((meal) => food.menu[meal] && cook(meal, food.menu[meal], food, goal.kcal)).filter(Boolean);
  if (!recipes.length) return null;
  const menu = Object.values(food.menu).join(' ');
  if (food.shop.menu !== menu) Object.assign(food.shop, { menu, got: [] });
  return { recipes, items: groceries(recipes, food.shop.days) };
}
function viewShop() {
  const list = shopping();
  if (!list) { location.replace('#/food'); return; }
  const { days, got } = db.food.shop;
  const left = list.items.filter((i) => !got.includes(i.id));
  const spices = [...new Set(list.recipes.flatMap((r) => (r.also ? r.also.split(/, | en /) : [])))];
  const row = (i) => `<li><button class="row slim shop${got.includes(i.id) ? ' got' : ''}" data-act="got" data-id="${i.id}" aria-pressed="${got.includes(i.id)}">
    <span class="grow"><b>${esc(FOODS[i.id].name)}</b><span class="muted">${shopAmount(i)}${FOODS[i.id].note ? `, ${FOODS[i.id].note}` : ''}</span></span>${checkMark(got.includes(i.id))}</button></li>`;
  app.innerHTML = `${subhead(got.length ? `<button class="small" data-act="got-none">${icon('reset')}Vinkjes weg</button>` : '')}
    <h1>Boodschappenlijst <small>Voor je dagmenu, 1 persoon</small></h1>
    <section class="card"><h2>Voor hoeveel dagen?</h2><div class="segmented" role="group" aria-label="Aantal dagen">${[1, 2, 3, 4, 5, 6, 7].map((n) =>
      `<button data-act="shop-days" data-n="${n}" aria-pressed="${n === days}">${n}</button>`).join('')}</div>
      ${days > 1 ? '<p class="muted">Je eet dan elke dag hetzelfde menu. Vries vers vlees en verse vis in als je die later eet.</p>' : ''}</section>
    <p class="shop-left" aria-live="polite">${left.length ? `<b>Nog ${left.length} van ${list.items.length}</b>, ongeveer ${euro(left.reduce((n, i) => n + i.price, 0))}` : '<b>Je hebt alles</b>'}</p>
    ${Object.entries(FOOD_GROUPS).map(([g, label]) => {
      const items = list.items.filter((i) => FOODS[i.id].group === g);
      return items.length ? `<h2 class="section">${label}</h2><ul class="list">${items.map(row).join('')}</ul>` : '';
    }).join('')}
    ${spices.length ? `<section class="card"><h2>Heb je dit nog in huis?</h2><p class="muted">${esc(spices.join(', '))}</p></section>` : ''}
    <p class="muted top-gap">Je koopt meestal hele pakken, dus aan de kassa betaal je vaak meer dan deze schatting.</p>`;
}

function viewLog() {
  const days = byDay(db.sets);
  app.innerHTML = `${subhead()}<h1>Alle trainingen</h1>` + (days.length ? `<ul class="list top">${days.map((d) => {
    const names = [...new Set(d.sets.map((s) => machineById(s.machineId).name))];
    return `<li><a class="row" href="${link('day', d.key)}"><span class="grow"><b>${dayLabel(d.key, true)}</b>
      <span class="muted">${esc(names.join(', '))}</span></span>${icon('next')}</a></li>`;
  }).join('')}</ul>` : '<p class="card muted">Hier komen je trainingen te staan zodra je een apparaat afvinkt.</p>');
}

function viewDay(key) {
  const sets = db.sets.filter((s) => dayKey(s.ts) === key);
  app.innerHTML = `${subhead()}<h1>${/^\d{4}-\d\d-\d\d$/.test(key) ? dayLabel(key, true) : 'Onbekende dag'}</h1>` + (sets.length
    ? `<div class="tiles">${tile(new Set(sets.map((s) => s.machineId)).size, 'apparaten')}${tile(sets.length, 'sets')}${tile(weightText(volume(sets)), 'verplaatst')}</div>${dayList(sets)}`
    : '<p class="card muted">Op deze dag heb je niets opgeslagen.</p>');
}

/* ---------- Dashboard ---------- */

function viewDashboard() {
  const body = bodyData();
  const goal = foodGoal();
  const days = db.plan.filter((id) => routineById(id)).length;
  const month = db.doneDays.filter((k) => k.startsWith(dayKey(Date.now()).slice(0, 7))).length;
  const cards = [
    ['routines', "Schema's", `${plural(db.routines.length, 'schema', "schema's")}, ${plural(days, 'dag', 'dagen')} per week`],
    ['progress', 'Voortgang', `${plural(month, 'training', 'trainingen')} deze maand`],
    ['advice', 'Advies', !body ? 'Vul je gegevens in' : body.age < 18 ? 'BMI en kcal' : `BMI ${num(bmiInfo(body).bmi, 1)}`],
    ['food', 'Voeding', goal.why ? 'Vul eerst Advies in' : `${num(goal.kcal, 0)} kcal per dag`],
    ['muscles', 'Spieren', 'Tik op een spier en zie de oefeningen'],
  ];
  app.innerHTML = `${head('Dashboard')}<div class="dash">${cards.map(([page, title, text]) =>
    `<a href="#/${page}">${page === 'muscles' && db.body.sex
      ? `<div class="mini">${drawBody(db.body.sex, 'front', '', true)}${drawBody(db.body.sex, 'back', '', true)}</div>`
      : `<span>${icon(page)}</span>`}<b>${title}</b><small>${text}</small></a>`).join('')}</div>`;
}

/* ---------- Spieren: tik op het lichaam ---------- */

let side = 'front';
let muscle = '';

function muscleHtml() {
  if (!muscle) return '<p class="card muted">Tik op een spier. Dan zie je hier welke oefeningen erbij horen.</p>';
  const [region, group, parts] = REGIONS[regionOf(muscle)];
  // Hele groep gekozen: alle oefeningen van de delen samen
  const [name, about, main, helps] = MUSCLES[muscle]
    || [region, 'Tik op een deel voor gerichte oefeningen.', [...new Set(parts.flatMap((id) => MUSCLES[id][2]))], []];
  const row = (title) => {
    const own = db.machines.find((m) => m.name.toLowerCase() === title.toLowerCase());
    if (own) return `<li><a class="row" href="${link('m', own.id)}">${picture(own)}<span class="grow"><b>${esc(own.name)}</b><span class="figure">${own.sets} × ${own.reps} · ${num(own.kg)} kg</span></span>${icon('next')}</a></li>`;
    const i = LIBRARY.findIndex(([n]) => n === title);
    return `<li><button class="row" data-act="add-library" data-i="${i}" aria-label="${title} toevoegen">${picture({ name: title })}<span class="grow"><b>${title}</b><span class="muted">Nog niet in je app</span></span><span class="plus">+</span></button></li>`;
  };
  const list = (title, names) => (names.length ? `<h3>${title}</h3><ul class="list">${names.map(row).join('')}</ul>` : '');
  // Zelfgemaakte apparaten hebben alleen een spiergroep, dus die staan apart.
  const custom = db.machines.filter((m) => m.group === group && !LIBRARY.some(([n]) => n.toLowerCase() === m.name.toLowerCase()));
  return `<div class="parts" role="group" aria-label="${region}">${parts.map((id) => `<button data-act="muscle" data-id="${id}" aria-pressed="${id === muscle}">${MUSCLES[id][0]}</button>`).join('')}</div>
    <h2>${name}</h2><p class="muted">${about}</p>${list(MUSCLES[muscle] ? 'Vooral voor dit deel' : 'Oefeningen', main)}${list('Werkt mee', helps)}${list(`Eigen apparaten voor ${GROUP_LABEL[group]}`, custom.map((m) => m.name))}`;
}

function viewMuscles() {
  const { sex } = db.body;
  if (!sex) {
    app.innerHTML = `${pageHead('Spieren')}<section class="card"><h2>Man of vrouw?</h2><p class="muted">Dan zie je het juiste lichaam. Je keuze komt ook bij Advies te staan.</p>
      <button class="btn" data-act="sex" data-v="m">Man</button><button class="btn" data-act="sex" data-v="f">Vrouw</button></section>`;
    return;
  }
  app.innerHTML = `${pageHead('Spieren')}
    <div class="segmented" role="group" aria-label="Kant van het lichaam">${[['front', 'Voorkant'], ['back', 'Achterkant']].map(([k, label]) =>
      `<button data-act="side" data-k="${k}" aria-pressed="${k === side}">${label}</button>`).join('')}</div>
    ${drawBody(sex, side, muscle)}
    <div id="muscle" aria-live="polite">${muscleHtml()}</div>`;
}

function viewSettings() {
  const s = db.settings;
  const choice = (name, options) => `<div class="segmented" role="group" aria-label="${name}">${options.map(([value, label]) =>
    `<button data-act="setting" data-k="${name}" data-v="${value}" aria-pressed="${String(s[name]) === String(value)}">${label}</button>`).join('')}</div>`;
  app.innerHTML = `<header class="head"><h1>Instellingen</h1></header>
    <section class="card"><h2>Thema</h2>${choice('theme', THEMES.map((t) => [t, { auto: 'Zoals iPhone', light: 'Licht', dark: 'Donker' }[t]]))}</section>
    <section class="card"><h2>Rusttimer</h2>
      ${choice('rest', RESTS.map((r) => [r, r ? `${r} s` : 'Uit']))}
      <p class="muted">Je start de timer bovenaan bij Training. Bij een vergrendeld scherm krijg je geen signaal.</p>
      <h2>Geluid</h2>${choice('sound', [[true, 'Aan'], [false, 'Uit']])}</section>
    <section class="card"><h2>Back-up</h2>
      <p class="muted">Je gegevens en foto's staan alleen op dit toestel. Verwijder je de app, dan zijn ze weg. Bewaar af en toe een back-up in Bestanden of iCloud.</p>
      <button class="btn primary" data-act="export">Back-up bewaren</button>
      <button class="btn" data-act="import">Back-up terugzetten</button></section>`;
}

const TAB_OF = { settings: 'settings', ...Object.fromEntries(['dashboard', 'routines', 'r', 'progress', 'log', 'day', 'm', 'advice', 'food', 'taste', 'recipe', 'muscles', 'maker', 'shop'].map((p) => [p, 'dashboard'])) };

function render() {
  const [, page = '', rawId = ''] = location.hash.split('/');
  let id = '';
  try { id = decodeURIComponent(rawId); } catch { /* kapotte link: valt terug op het beginscherm */ }
  if (TAB_OF[page]) day = dayKey(Date.now()); // andere tabbladen gaan altijd over vandaag
  const machine = page === 'm' && machineById(id);
  const routine = page === 'r' && routineById(id);
  if ((page === 'm' && !machine) || (page === 'r' && !routine)) { location.replace('#/'); return; }
  const views = {
    dashboard: viewDashboard, machines: viewMachines, library: viewLibrary, routines: viewRoutines, progress: viewProgress, log: viewLog, advice: viewAdvice, food: viewFood, taste: viewTaste, muscles: viewMuscles, maker: viewMaker, shop: viewShop, settings: viewSettings,
    m: () => viewMachine(machine), r: () => viewRoutine(routine), day: () => viewDay(id), recipe: () => viewRecipe(id),
  };
  (views[page] || viewTraining)();
  document.querySelectorAll('.tabs a').forEach((a) => {
    if (a.dataset.tab === (TAB_OF[page] || 'training')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

/* ---------- Dialogen ---------- */

function openDialog(html, onSubmit, closeLabel = 'Annuleren') {
  dialog.innerHTML = `<form novalidate>${html}<button type="button" class="btn" data-act="close">${closeLabel}</button></form>`;
  $('form', dialog).onsubmit = (e) => { e.preventDefault(); onSubmit(e.target); };
  dialog.showModal();
  dialog.scrollTop = 0;
}
// Zet de melding terug op de pagina zodra de dialoog dicht is.
dialog.addEventListener('close', () => document.body.append($('#toast')));

// Vraag in de app zelf, in plaats van een venster van de browser. Geeft true bij de rode knop.
function ask(title, text, yes) {
  askBox.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${text ? `<p class="muted">${esc(text)}</p>` : ''}
    <button class="btn danger top" value="yes">${esc(yes)}</button><button class="btn" value="" autofocus>Annuleren</button></form>`;
  askBox.returnValue = '';
  askBox.showModal();
  return new Promise((resolve) => {
    askBox.addEventListener('close', () => resolve(askBox.returnValue === 'yes'), { once: true });
  });
}

function done(message) {
  const ok = store();
  dialog.close();
  const scroll = window.scrollY;
  render();
  window.scrollTo(0, scroll);
  if (ok && message) toast(message);
}

// Alles van een apparaat op één plek: gewicht, sets en reps voorop, de rest onder "Meer".
let photoDraft = '';
function machineDialog(m) {
  photoDraft = m ? m.photo : '';
  const v = m || { name: query.trim(), group: 'Benen', note: '', kg: 20, sets: 3, reps: 10, step: 5 };
  const past = m ? byDay(setsOf(m.id)).filter((d) => d.key < day) : [];
  const tip = past[0] ? suggestedKg(m, past[0]) : null;
  openDialog(`<div class="title"><span id="photo">${picture({ name: v.name, photo: photoDraft })}</span>
      <div><h2>${m ? esc(m.name) : 'Eigen apparaat'}</h2>
      ${past[0] ? `<p class="muted">${dayLabel(past[0].key)}: ${summary(past[0].sets)}</p>` : ''}
      <button type="button" class="textlink" data-act="photo">Foto kiezen</button>
      <button type="button" class="textlink" data-act="photo-clear"${photoDraft ? '' : ' hidden'}>Foto weg</button></div></div>
    ${m ? '' : '<label>Naam<input name="name" maxlength="60" autocomplete="off"></label>'}
    ${field('kg', v.kg, v.step)}
    ${tip && tip > v.kg ? `<button type="button" class="btn tip" data-act="use-kg" data-kg="${tip}">Vorige keer ging goed: probeer ${num(tip)} kg</button>` : ''}
    ${field('sets', v.sets)}${field('reps', v.reps)}
    <p class="error" role="alert"></p>
    <button class="btn primary">Opslaan</button>
    ${m ? busyHtml(m) : ''}
    ${m ? `<a class="btn" href="${link('m', m.id)}">${howTo(m.name) ? 'Uitleg en voortgang' : 'Voortgang bekijken'}</a>` : ''}
    <details><summary>Meer</summary>
      ${m ? '<label>Naam<input name="name" maxlength="60" autocomplete="off"></label>' : ''}
      <label>Spiergroep<select name="group">${GROUPS.map((g) => `<option value="${g}"${v.group === g ? ' selected' : ''}>${GROUP_LABEL[g]}</option>`).join('')}</select></label>
      <label>Notitie<input name="note" maxlength="200" autocomplete="off" placeholder="Bijvoorbeeld: stoel op 4" value="${esc(v.note)}"></label>
      ${field('step', v.step)}
      ${m ? `<button type="button" class="btn danger" data-act="delete-machine" data-id="${esc(m.id)}">Apparaat verwijderen</button>` : ''}
    </details>`,
  (form) => {
    const name = titleCase(form.elements.name.value);
    const error = $('.error', form);
    error.textContent = !name ? 'Vul een naam in.'
      : db.machines.some((x) => x !== m && x.name.toLowerCase() === name.toLowerCase()) ? 'Er is al een apparaat met deze naam.' : '';
    if (error.textContent) {
      if (m) $('details', form).open = true;
      form.elements.name.focus();
      return;
    }
    const values = readFields(form, ['kg', 'sets', 'reps', 'step']);
    if (!values) return;
    const data = { name, group: form.elements.group.value, note: form.elements.note.value.trim(), photo: photoDraft, ...values };
    if (!m) {
      db.machines.push({ id: uid(), ...data });
      query = '';
      done(`${name} toegevoegd`);
      location.replace('#/machines');
      return;
    }
    // Is dit apparaat op de open dag al afgevinkt, dan geldt de wijziging ook voor die dag.
    const today = setsOn(m.id, day);
    const redo = today.length && matchesPlan(m, today);
    Object.assign(m, data);
    if (redo && !matchesPlan(m, today)) {
      const gone = new Set(today.map((s) => s.id));
      db.sets = db.sets.filter((s) => !gone.has(s.id));
      addSets(m, m.sets, day);
    }
    done('Opgeslagen');
  });
  $('[name="name"]', dialog).value = v.name;
}

$('#photoFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    photoDraft = await shrinkPhoto(file);
    showPhoto();
  } catch { toast('Deze foto kan niet worden geopend'); }
});
function showPhoto() {
  const box = $('#photo');
  if (!box) return;
  box.innerHTML = picture({ name: $('[name="name"]', dialog).value.trim(), photo: photoDraft });
  $('[data-act="photo-clear"]', dialog).hidden = !photoDraft;
}

// Apparaat bezet: voor één dag een andere oefening voor dezelfde spier. Kan alleen als hij nog niet is afgevinkt.
const onTraining = () => !location.hash.split('/')[1];
function busyHtml(m) {
  const item = onTraining() && !setsOn(m.id, day).length && itemsOn(day).find((i) => i.machineId === m.id);
  if (!item) return '';
  return `<button type="button" class="btn" data-act="busy" data-id="${esc(m.id)}">Apparaat bezet? Kies een andere</button>
    ${item.instead ? `<button type="button" class="btn" data-act="sub-back" data-id="${esc(item.instead)}">Terug naar ${esc(machineById(item.instead).name)}</button>` : ''}`;
}
function busyDialog(id) {
  const now = itemsOn(day).find((i) => i.machineId === id);
  const original = machineById(now.instead || id);
  const taken = new Set([...itemsOn(day).map((i) => i.machineId), ...routineOn(day).items.map((i) => i.machineId)]);
  const own = (name) => db.machines.find((m) => m.name.toLowerCase() === name.toLowerCase());
  // Eerst wat er het meest op lijkt, daarna je eigen apparaten voor dezelfde spiergroep.
  const names = alternatives(original.name);
  const extra = db.machines.filter((m) => m.group === original.group && !names.includes(m.name) && (!names.length || !howTo(m.name))).map((m) => m.name);
  const options = [...names, ...extra].map((name) => ({ name, m: own(name) })).filter(({ m }) => !m || !taken.has(m.id)).slice(0, 6);
  dialog.close();
  openDialog(`${dialogHead('Andere oefening', 'close', 'Annuleren')}<p class="muted">In plaats van ${esc(original.name)}, alleen ${day === dayKey(Date.now()) ? 'vandaag' : 'op deze dag'}. Je schema verandert niet.</p>
    ${options.length ? `<ul class="list top">${options.map(({ name, m }) => `<li><button type="button" class="row" data-act="sub-to" data-id="${esc(original.id)}" data-name="${esc(name)}">${picture(m || { name })}
      <span class="grow"><b>${esc(name)}</b><span class="muted">${m ? `${m.sets} × ${m.reps} · ${num(m.kg)} kg` : 'Komt nieuw in je app'}</span></span>${icon('next')}</button></li>`).join('')}</ul>`
      : '<p class="card muted">Er is geen andere oefening die hier genoeg op lijkt. Doe eerst iets anders uit je schema en probeer het daarna nog eens.</p>'}`, () => {});
}

function setDialog(s) {
  openDialog(`<h2>Set wijzigen</h2>${field('kg', s.kg, machineById(s.machineId).step)}${field('reps', s.reps)}
    <button class="btn primary">Opslaan</button>
    <button type="button" class="btn danger" data-act="delete-set" data-id="${esc(s.id)}">Set verwijderen</button>`,
  (form) => {
    const values = readFields(form, ['kg', 'reps']);
    if (!values) return;
    Object.assign(s, values);
    done('Set aangepast');
  });
}

function routineDialog(r) {
  openDialog(`<h2>${r ? 'Schema bewerken' : 'Nieuw schema'}</h2>
    <label>Naam<input name="name" maxlength="40" autocomplete="off" value="${r ? esc(r.name) : ''}"></label>
    <p class="error" role="alert"></p>
    <button class="btn primary">Opslaan</button>
    ${r ? `<button type="button" class="btn danger" data-act="delete-routine" data-id="${esc(r.id)}">Schema verwijderen</button>` : ''}`,
  (form) => {
    const name = form.elements.name.value.trim();
    if (!name) { $('.error', form).textContent = 'Vul een naam in.'; return; }
    if (r) { r.name = name; done(); return; }
    const added = { id: uid(), name, items: [] };
    db.routines.push(added);
    done();
    location.hash = link('r', added.id);
  });
}

// Eenmalig een ander schema op de open dag; de vaste week verandert niet.
const dialogHead = (title, act, label) => `<div class="split"><h2>${title}</h2><button type="button" class="round" data-act="${act}" aria-label="${label}">${icon('close')}</button></div>`;

function swapDialog() {
  const now = routineOn(day);
  const original = plannedOn(day);
  const option = (r) => `<li><button type="button" class="row" data-act="swap-to" data-id="${r ? esc(r.id) : ''}" aria-pressed="${r === now}">
    <span class="grow"><b>${r ? esc(r.name) : 'Rustdag'}</b><span class="muted">${r === original ? 'Je vaste schema op deze dag'
      : r ? r.items.map((i) => esc(machineById(i.machineId).name)).join(', ') || 'Nog leeg' : 'Niet trainen'}</span></span>${checkMark(r === now)}</button></li>`;
  openDialog(`${dialogHead('Eenmalig ruilen', 'close', 'Annuleren')}<p class="muted">Geldt alleen voor ${dayDate(day).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}. Volgende week staat je vaste schema er weer.</p>
    <ul class="list top">${[...db.routines, undefined].map(option).join('')}</ul>
    ${openSwaps(day).length ? `<button type="button" class="btn top" data-act="reset-swaps">Ruil terugzetten</button>` : ''}`, () => {});
}

const weekOf = (key) => Array.from({ length: 7 }, (_, i) => dayKey(addDays(monday(dayDate(key)), i)));

// Dagen in deze week met een ruil die nog terug kan: vandaag of later, en nog niet afgerond.
const openSwaps = (key) => weekOf(key).filter((k) => k in db.swaps && k >= dayKey(Date.now()) && !db.doneDays.includes(k));

// Hoe het was voor de ruil, zodat je in de vervolgvraag alles nog kunt annuleren.
let beforeSwap = null;

// Staat dit schema deze week minder vaak op de planning dan in de vaste week (-1), of juist vaker (1)?
function balance(routine, key) {
  const count = (on) => weekOf(key).filter((k) => on(k) === routine).length;
  return Math.sign(count(routineOn) - count(plannedOn));
}

function setRoutineOn(key, id) {
  if ((plannedOn(key)?.id || '') === id) delete db.swaps[key];
  else db.swaps[key] = id;
  syncDay(key);
}

// Terug naar het vaste schema? Dan hoeft het niet ook nog op de dag waar het heen was verplaatst.
// Die dag krijgt dan ook zijn vaste schema terug, dus kijk daar opnieuw.
function undoMoves(key) {
  const now = routineOn(key);
  if (!now || now !== plannedOn(key) || balance(now, key) <= 0) return;
  const moved = weekOf(key).find((k) => k !== key && db.swaps[k] === now.id && !db.doneDays.includes(k));
  if (!moved) return;
  delete db.swaps[moved];
  syncDay(moved);
  undoMoves(moved);
}

function swapTo(key, id, message) {
  const before = routineOn(key);
  setRoutineOn(key, id);
  const now = routineOn(key);
  undoMoves(key);
  done(message);
  if (before && before !== now && before.items.length && balance(before, key) < 0) moveDialog(before, key);
}

// Vraagt op welke dag het weggeruilde schema dan wel gebeurt.
function moveDialog(routine, from) {
  const days = weekOf(from).filter((k) => k !== from && k >= dayKey(Date.now()) && !db.doneDays.includes(k) && routineOn(k) !== routine);
  if (!days.length) { toast(`Deze week is er geen dag meer over voor ${routine.name}`); return; }
  openDialog(`${dialogHead(`Wanneer doe je ${esc(routine.name)}?`, 'undo-swap', 'Ruil annuleren')}<p class="muted">Kies een dag in deze week. Je vaste week verandert niet.</p>
    <ul class="list top">${days.map((k) => {
      const current = routineOn(k);
      return `<li><button type="button" class="row" data-act="move-to" data-key="${k}" data-id="${esc(routine.id)}">
        <span class="grow"><b class="cap">${k === dayKey(Date.now()) ? 'vandaag' : WEEKDAYS[weekOf(k).indexOf(k)]}</b><span class="muted">${current ? `Nu ${esc(current.name)}` : 'Rustdag'}</span></span>${icon('next')}</button></li>`;
    }).join('')}</ul>
    <button type="button" class="btn top" data-act="undo-swap">Ruil annuleren</button>`, () => {}, 'Deze week niet');
}

function saveWeight(kg) {
  const today = dayKey(Date.now());
  db.weights = [...db.weights.filter((w) => w.day !== today), { day: today, kg }].sort((a, b) => a.day.localeCompare(b.day));
}

function weightDialog() {
  const today = dayKey(Date.now());
  const current = db.weights.find((w) => w.day === today);
  const last = db.weights[db.weights.length - 1];
  openDialog(`<h2>Lichaamsgewicht vandaag</h2>${field('weight', last ? last.kg : 75, 0.1)}
    <button class="btn primary">Opslaan</button>
    ${current ? '<button type="button" class="btn danger" data-act="delete-weight">Meting van vandaag verwijderen</button>' : ''}`,
  (form) => {
    const values = readFields(form, ['weight']);
    if (!values) return;
    saveWeight(values.weight);

    done('Gewicht opgeslagen');
  });
}

/* ---------- Back-up ---------- */

async function exportBackup() {
  const name = `gym-log-${dayKey(Date.now())}.json`;
  const file = new File([JSON.stringify(db, null, 2)], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

$('#importFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let data = null;
  try { data = clean(JSON.parse(await file.text())); } catch { /* geen geldige JSON */ }
  if (!data) { toast('Dit is geen geldige back-up van Gym Log'); return; }
  if (!(await ask('Back-up terugzetten?', `Deze back-up bevat ${data.machines.length} apparaten en ${nSets(data.sets.length)}. Alles wat nu in de app staat wordt vervangen.`, 'Terugzetten'))) return;
  toast(replaceDb(data) ? 'Back-up teruggezet' : 'Terugzetten is mislukt: geen opslagruimte');
  applyTheme();
  render();
});

/* ---------- Licht of donker ---------- */

const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const { theme } = db.settings;
  const dark = theme === 'dark' || (theme === 'auto' && darkQuery.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]').content = dark ? '#1c1c1f' : '#ffffff';
}
darkQuery.addEventListener('change', () => { applyTheme(); if (!dialog.open) render(); });

/* ---------- Bediening ---------- */

let visited = 0;
const actions = {
  back: () => { if (visited > 0) history.back(); else location.hash = '#/'; },
  close: () => dialog.close(),
  step: ({ field: name, by }, btn) => {
    const f = FIELDS[name];
    const el = btn.closest('form').elements[name];
    const current = parseField(name, el.value);
    const next = current === null ? f.start || f.min : Math.round((current + Number(by)) * 100) / 100;
    el.value = input(Math.min(f.max, Math.max(f.min, next)));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  },
  toggle: ({ id }) => toggle(id),
  day: ({ key }) => { day = key; render(); },
  swap: swapDialog,
  'swap-to': ({ id }) => {
    beforeSwap = { swaps: { ...db.swaps }, doneDays: [...db.doneDays] };
    swapTo(day, id);
  },
  'undo-swap': () => {
    if (beforeSwap) Object.assign(db, beforeSwap);
    beforeSwap = null;
    done('Ruil geannuleerd');
  },
  'reset-swaps': async () => {
    const days = openSwaps(day);
    const back = days.map((k) => `${WEEKDAYS[weekOf(k).indexOf(k)]} ${plannedOn(k)?.name || 'Rustdag'}`).join(', ');
    if (!(await ask('Ruil terugzetten?', `Je vaste schema komt terug: ${back}.`, 'Terugzetten'))) return;
    days.forEach((k) => { delete db.swaps[k]; syncDay(k); });
    done('Je vaste schema staat er weer');
  },
  'move-to': ({ key, id }) => swapTo(key, id, `${routineById(id).name} staat nu ${key === dayKey(Date.now()) ? 'vandaag' : `op ${WEEKDAYS[weekOf(key).indexOf(key)]}`}`),
  'reset-day': async () => {
    const key = day;
    const label = key === dayKey(Date.now()) ? 'vandaag' : WEEKDAYS[weekOf(key).indexOf(key)];
    if (!(await ask(`Alle vinkjes van ${label} weghalen?`, 'Je gewichten blijven staan.', 'Weghalen'))) return;
    db.sets = db.sets.filter((s) => dayKey(s.ts) !== key);
    syncDay(key);
    store('Alle vinkjes zijn weg');
    const scroll = window.scrollY;
    render();
    window.scrollTo(0, scroll);
  },
  rest: () => startRest(db.settings.rest),
  'rest-more': () => addRest(15),
  'rest-stop': stopRest,
  metric: ({ k }) => { metric = k; render(); },
  'show-all': () => { showAll = true; render(); },
  month: ({ by }) => { monthOffset = Math.min(0, monthOffset + Number(by)); render(); },
  weigh: weightDialog,
  body: bodyDialog,
  invent: () => {
    const { food } = db;
    const budget = parseField('budget', $('#f-budget').value);
    if (budget === null) { toast('Vul eerst in hoeveel je eten mag kosten'); $('#f-budget').focus(); return; }
    food.budget = budget;
    food.menu = inventDay(food, foodGoal(), food.menu);
    refresh();
    $('#menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  'other-meal': ({ meal }) => {
    const { food } = db;
    food.menu[meal] = inventOne(meal, food, foodGoal(), food.menu);
    refresh();
  },
  period: ({ k }) => { // hetzelfde budget, omgerekend naar de nieuwe periode
    const { food } = db;
    const typed = parseField('budget', $('#f-budget').value);
    if (typed !== null) food.budget = typed;
    if (food.budget) food.budget = Math.min(2000, Math.max(1, Math.round((food.budget * PERIODS[k][2]) / PERIODS[food.period][2])));
    food.period = k;
    refresh();
  },
  budget: ({ n }) => { db.food.budget = Number(n); refresh(); },
  like: ({ id }) => {
    const { taste } = db.food;
    if (taste[id] === 1) delete taste[id]; else taste[id] = 1;
    newest = '';
    refresh();
    $(`[data-act="like"][data-id="${id}"]`)?.focus({ preventScroll: true });
  },
  dislike: ({ id }) => {
    const { group, name } = FOODS[id];
    const before = new Set(tasteList(group).map((f) => f.id));
    db.food.taste[id] = -1;
    const added = tasteList(group).find((f) => !before.has(f.id));
    newest = added ? added.id : '';
    refresh();
    toast(location.hash === '#/taste' && added ? `${name} is weg, ${added.name} is nieuw` : `${name} komt niet meer in je recepten`);
  },
  undislike: ({ id }) => { delete db.food.taste[id]; newest = ''; refresh(); },
  busy: ({ id }) => busyDialog(id),
  'sub-to': ({ id, name }) => {
    let m = db.machines.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!m) db.machines.push(m = libraryMachine(LIBRARY.find(([l]) => l === name)));
    db.subs[day] = { ...db.subs[day], [id]: m.id };
    syncDay(day);
    done(`${m.name} in plaats van ${machineById(id).name}`);
  },
  'sub-back': ({ id }) => {
    delete db.subs[day][id];
    syncDay(day);
    done(`${machineById(id).name} staat er weer`);
  },
  maker: ({ k, v }) => { maker[k] = v; maker.week = makeWeek(maker); refresh(); },
  'maker-day': ({ i }) => {
    const n = Number(i);
    const has = maker.days.includes(n);
    if (has && maker.days.length === 1) { toast('Kies minstens 1 dag'); return; }
    if (!has && maker.days.length === MAX_DAYS) { toast('Houd minstens 1 rustdag per week'); return; }
    maker.days = (has ? maker.days.filter((d) => d !== n) : [...maker.days, n]).sort();
    maker.week = makeWeek(maker);
    refresh();
  },
  'maker-other': ({ r, i }) => { // de volgende die erop lijkt; na de laatste begint het weer bij de eerste
    const { items } = maker.week.routines[r];
    const family = [items[i], ...alternatives(items[i])];
    const order = LIBRARY.map(([name]) => name).filter((name) => family.includes(name) && (name === items[i] || !items.includes(name)));
    if (order.length < 2) { toast('Andere oefeningen staan al in deze training'); return; }
    items[i] = order[(order.indexOf(items[i]) + 1) % order.length];
    refresh();
  },
  'maker-save': saveMaker,
  got: ({ id }) => {
    const { shop } = db.food;
    shop.got = shop.got.includes(id) ? shop.got.filter((x) => x !== id) : [...shop.got, id];
    refresh();
  },
  'got-none': () => { db.food.shop.got = []; refresh(); },
  'shop-days': ({ n }) => { Object.assign(db.food.shop, { days: Number(n), got: [] }); refresh(); },
  sex: ({ v }) => { db.body.sex = v; refresh(); },
  side: ({ k }) => {
    side = k;
    // Zit dit deel aan de andere kant, laat dan de groep open staan als die hier ook te zien is.
    if (muscle && !musclesOn(side).includes(muscle)) muscle = musclesOn(side).includes(regionOf(muscle)) ? regionOf(muscle) : '';
    refresh();
  },
  // Eerste tik: de hele groep, die zich dan verdeelt. Daarna een deel; nog eens tikken geeft weer de hele groep.
  muscle: ({ id }, btn) => {
    muscle = id === muscle ? regionOf(id) : id;
    if (!musclesOn(side).includes(muscle)) side = side === 'back' ? 'front' : 'back';
    const chip = btn?.closest('.parts');
    const scroll = window.scrollY;
    render();
    window.scrollTo(0, scroll);
    $(`${chip ? '.parts' : '.body'} [data-id="${id}"]`)?.focus({ preventScroll: true });
  },  goal: ({ goal }) => {
    if (goal !== db.body.goal) db.body.target = goal === 'keep' ? null : defaultTarget(bodyData(), goal);
    db.body.goal = goal;
    refresh();
  },
  weeks: ({ n }) => { db.body.weeks = Number(n); refresh(); },
  target: ({ kg }) => { db.body.target = Number(kg); refresh(); },
  setting: ({ k, v }) => {
    db.settings[k] = k === 'rest' ? Number(v) : k === 'sound' ? v === 'true' : v;
    store();
    applyTheme();
    render();
  },

  'new-machine': () => machineDialog(null),
  'edit-machine': ({ id }) => machineDialog(machineById(id)),
  'use-kg': ({ kg }, btn) => { btn.closest('form').elements.kg.value = input(Number(kg)); },
  photo: () => $('#photoFile').click(),
  'photo-clear': () => { photoDraft = ''; showPhoto(); },
  'add-library': ({ i }) => {
    db.machines.push(libraryMachine(LIBRARY[i]));
    store(`${LIBRARY[i][0]} toegevoegd`);
    const scroll = window.scrollY;
    render();
    window.scrollTo(0, scroll);
  },
  'delete-machine': async ({ id }) => {
    const m = machineById(id);
    const n = setsOf(id).length;
    if (!(await ask(`${m.name} verwijderen?`, n ? `Ook ${nSets(n)} uit je trainingen ${n === 1 ? 'verdwijnt' : 'verdwijnen'}.` : '', 'Verwijderen'))) return;
    db.machines = db.machines.filter((x) => x !== m);
    db.sets = db.sets.filter((s) => s.machineId !== id);
    db.routines.forEach((r) => { r.items = r.items.filter((i) => i.machineId !== id); });
    for (const day of Object.values(db.subs)) for (const [from, to] of Object.entries(day)) if (from === id || to === id) delete day[from];
    done();
  },
  'extra-set': ({ id }) => { addSets(machineById(id), 1); done('Set toegevoegd'); },
  'edit-set': ({ id }) => setDialog(db.sets.find((s) => s.id === id)),
  'delete-set': async ({ id }) => {
    if (!(await ask('Deze set verwijderen?', '', 'Verwijderen'))) return;
    const key = dayKey(db.sets.find((s) => s.id === id).ts);
    db.sets = db.sets.filter((s) => s.id !== id);
    if (key >= dayKey(monday(Date.now()))) syncDay(key);
    done();
  },
  'delete-weight': () => { db.weights = db.weights.filter((w) => w.day !== dayKey(Date.now())); done(); },

  'new-routine': () => routineDialog(null),
  'rename-routine': ({ id }) => routineDialog(routineById(id)),
  'delete-routine': async ({ id }) => {
    if (!(await ask('Dit schema verwijderen?', 'Je trainingen blijven staan.', 'Verwijderen'))) return;
    db.routines = db.routines.filter((r) => r.id !== id);
    db.plan = db.plan.map((x) => (x === id ? '' : x));
    for (const key of Object.keys(db.swaps)) if (db.swaps[key] === id) delete db.swaps[key];
    store();
    dialog.close();
    location.replace('#/routines');
  },
  'item-add': ({ id, machine }) => { routineById(id).items.push({ machineId: machine }); done(); },
  'item-remove': ({ id, i }) => { routineById(id).items.splice(Number(i), 1); done(); },

  export: exportBackup,
  import: () => $('#importFile').click(),
};

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (btn) actions[btn.dataset.act](btn.dataset, btn);
  else if (e.target.closest('main > .body')) { // net naast een spier getikt: pak de dichtstbijzijnde
    for (const r of [4, 8, 12, 16]) {
      for (let a = 0; a < 6.2; a += Math.PI / 4) {
        const near = document.elementFromPoint(e.clientX + r * Math.cos(a), e.clientY + r * Math.sin(a))?.closest('.part');
        if (near) { actions.muscle(near.dataset); return; }
      }
    }
  }});

/* ---------- Volgorde van een schema: inhouden en slepen ---------- */

let drag = null; // { id, list, rows, from, to, startY, y, on, timer }

function moveItem(routineId, from, to) {
  const { items } = routineById(routineId);
  items.splice(to, 0, ...items.splice(from, 1));
  store();
  const scroll = window.scrollY;
  render();
  window.scrollTo(0, scroll);
}

function liftRow() {
  drag.on = true;
  drag.startY = drag.y + window.scrollY;
  drag.rows = [...drag.list.children].map((el) => ({ el, top: el.offsetTop, height: el.offsetHeight }));
  drag.list.classList.add('sorting');
  drag.rows[drag.from].el.classList.add('lifted');
  dragFrame();
}

// Loopt door zolang je sleept, zodat de pagina ook meeschuift als je vinger stil bij de rand staat.
function dragFrame() {
  if (!drag?.on) return;
  if (!drag.list.isConnected) { endDrag(false); return; }
  const { rows, from, y } = drag;
  const box = drag.list.getBoundingClientRect();
  if (y < 90 && box.top < 90) window.scrollBy(0, -8);
  else if (y > window.innerHeight - 120 && box.bottom > window.innerHeight - 120) window.scrollBy(0, 8);

  const me = rows[from];
  const last = rows[rows.length - 1];
  const shift = Math.max(rows[0].top - me.top, Math.min(last.top + last.height - me.top - me.height, y + window.scrollY - drag.startY));
  const top = me.top + shift;
  drag.to = from;
  rows.forEach((r, i) => {
    const middle = r.top + r.height / 2;
    let move = 0;
    if (i < from && top < middle) { move = me.height; drag.to--; }
    if (i > from && top + me.height > middle) { move = -me.height; drag.to++; }
    r.el.style.transform = i === from ? `translateY(${shift}px)` : move ? `translateY(${move}px)` : '';
  });
  requestAnimationFrame(dragFrame);
}

function endDrag(keep) {
  if (!drag) return;
  const { list, rows, from, to, on, timer } = drag;
  clearTimeout(timer);
  drag = null;
  if (!on) return;
  list.classList.remove('sorting');
  rows.forEach((r) => { r.el.style.transform = ''; r.el.classList.remove('lifted'); });
  if (keep && to !== from && list.isConnected) moveItem(list.dataset.id, from, to);
}

app.addEventListener('pointerdown', (e) => {
  const row = e.target.closest('#order > li');
  if (drag || !row || e.button || e.target.closest('button') || row.parentElement.children.length < 2) return;
  drag = { id: e.pointerId, list: row.parentElement, from: [...row.parentElement.children].indexOf(row), startY: e.clientY, y: e.clientY, on: false };
  // Met een vinger eerst even inhouden, anders kun je niet meer scrollen. Met een muis hoeft dat niet.
  if (e.pointerType === 'mouse') liftRow();
  else drag.timer = setTimeout(liftRow, 250);
});
document.addEventListener('pointermove', (e) => {
  if (e.pointerId !== drag?.id) return;
  drag.y = e.clientY;
  if (!drag.on && Math.abs(drag.y - drag.startY) > 8) endDrag(false);
});
document.addEventListener('pointerup', (e) => {
  if (e.pointerId !== drag?.id) return;
  drag.y = e.clientY;
  if (drag.on) dragFrame();
  endDrag(true);
});
document.addEventListener('pointercancel', (e) => { if (e.pointerId === drag?.id) endDrag(false); });
document.addEventListener('touchmove', (e) => { if (drag?.on && e.cancelable) e.preventDefault(); }, { passive: false });
app.addEventListener('contextmenu', (e) => { if (e.target.closest('#order')) e.preventDefault(); });

app.addEventListener('keydown', (e) => {
  if (e.target.matches('.part') && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    actions.muscle(e.target.dataset);
    return;
  }
  const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
  const row = e.target.closest('#order > li');
  if (!step || !row || drag || e.target.closest('button')) return;
  e.preventDefault();
  const from = [...row.parentElement.children].indexOf(row);
  const to = from + step;
  if (to < 0 || to >= row.parentElement.children.length) return;
  moveItem(row.parentElement.dataset.id, from, to);
  $('#order').children[to].querySelector('.grow').focus();
});

// Opslaan en opnieuw tekenen zonder dat de pagina verspringt.
function refresh() {
  store();
  const scroll = window.scrollY;
  render();
  window.scrollTo(0, scroll);
}

// Alleen het menu opnieuw, zodat je in het budgetveld kunt blijven typen.
let budgetTimer;
function showMenu() {
  const goal = foodGoal();
  if (!$('#menu') || goal.why) return;
  $('#menu').innerHTML = menuHtml(goal);
  $('#per-day').innerHTML = perDay();
}

app.addEventListener('input', (e) => {
  if (e.target.name === 'budget') {
    const budget = parseField('budget', e.target.value);
    clearTimeout(budgetTimer);
    if (budget !== null) {
      db.food.budget = budget;
      store();
      budgetTimer = setTimeout(showMenu, 700); // pas als je klaar bent met typen
    }
  }
  if (e.target.name === 'target' || e.target.name === 'weeks') {
    const { target: targetInput, weeks: weeksInput } = e.target.form.elements;
    const target = parseField('target', targetInput.value);
    const weeks = parseField('weeks', weeksInput.value);
    if (target === null || weeks === null) {
      $('#advice').innerHTML = `<p class="card">${target === null ? 'Vul een doelgewicht van 30 t/m 300 kg in.' : WEEKS_HELP}</p>`;
      return;
    }
    Object.assign(db.body, { target, weeks });
    store();
    $('#advice').innerHTML = adviceHtml();
  }
  if (e.target.id === 'search') {
    query = e.target.value;
    $('#machines').innerHTML = machineListHtml();
  }

});
app.addEventListener('change', (e) => {
  if (e.target.id === 'maker-change') { maker.change = e.target.checked; return; }
  if (e.target.dataset.food === 'diet') { db.food.diet = e.target.value; refresh(); return; }
  if (!e.target.dataset.plan) return;
  db.plan[Number(e.target.dataset.plan)] = e.target.value;
  store();
  const scroll = window.scrollY;
  render();
  window.scrollTo(0, scroll);
});
app.addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); });

// Een iPhone selecteert vanzelf een knop als er een venster opent. Toon de rand daarom alleen bij Tab of pijltjes.
const showKeys = (on) => document.documentElement.classList.toggle('keys', on);
document.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) showKeys(true); }, true);
document.addEventListener('pointerdown', () => showKeys(false), true);

// Tik op een getal selecteert het, zodat je er direct overheen typt.
document.addEventListener('focusin', (e) => {
  if (e.target.matches('.field input')) setTimeout(() => e.target.select(), 0);
});

document.addEventListener('rest-done', () => toast('Rust voorbij, volgende set'));

window.addEventListener('hashchange', () => {
  visited++;
  showAll = false;
  if (askBox.open) askBox.close();
  if (dialog.open) dialog.close();
  render();
  window.scrollTo(0, 0);
});

// Na een nacht op de achtergrond moeten de vinkjes van gisteren weg zijn.
let shownDay = dayKey(Date.now());
document.addEventListener('visibilitychange', () => {
  if (document.hidden || dialog.open || askBox.open || dayKey(Date.now()) === shownDay) return;
  shownDay = day = dayKey(Date.now());
  render();
});

let width = window.innerWidth;
window.addEventListener('resize', () => { // alleen bij draaien, niet als het toetsenbord opent
  if (window.innerWidth === width || dialog.open) return;
  width = window.innerWidth;
  render();
});

applyTheme();
save();
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

if ('serviceWorker' in navigator) {
  const updating = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updating) toast('Nieuwe versie klaar. Sluit en open de app.');
  });
}
