// Gegevens: opslag, controle, en alle berekeningen op je sets.

import { MIN_WEEKS, MAX_WEEKS, GOALS, ACTIVITY } from './advice.js';
import { DIETS, FOODS, MEALS, PERIODS, isRecipe } from './recipes.js';

const KEY = 'gym-log-v1';
export const GROUPS = ['Benen', 'Borst', 'Rug', 'Schouders', 'Armen', 'Buik', 'Overig'];
// Zo staan ze op het scherm; opgeslagen blijft de naam hierboven, zodat oude back-ups werken.
export const GROUP_LABEL = { Benen: 'Legs', Borst: 'Chest', Rug: 'Back', Schouders: 'Shoulders', Armen: 'Arms', Buik: 'Abs', Overig: 'Other' };

// naam, spiergroep, stapgrootte in kg, zwaarste gewicht, standaard in de app
export const LIBRARY = [
  ['Leg Press', 'Benen', 10, 240, true], ['Leg Extension', 'Benen', 5, 120, true], ['Leg Curl', 'Benen', 5, 100, true],
  ['Seated Leg Curl', 'Benen', 5, 100], ['Hack Squat', 'Benen', 10, 200], ['Smith Machine Squat', 'Benen', 5, 120],
  ['Calf Raise', 'Benen', 5, 120], ['Hip Thrust', 'Benen', 5, 120], ['Hip Abduction', 'Benen', 5, 100], ['Hip Adduction', 'Benen', 5, 100],
  ['Chest Press', 'Borst', 5, 120, true], ['Pec Fly', 'Borst', 5, 100, true], ['Incline Chest Press', 'Borst', 5, 120], ['Cable Crossover', 'Borst', 2.5, 50],
  ['Lat Pulldown', 'Rug', 5, 120, true], ['Seated Row', 'Rug', 5, 120, true], ['T-Bar Row', 'Rug', 5, 100], ['Back Extension', 'Rug', 5, 100], ['Pullover', 'Rug', 5, 100],
  ['Shoulder Press', 'Schouders', 5, 100, true], ['Lateral Raise', 'Schouders', 2.5, 50], ['Rear Delt Fly', 'Schouders', 5, 80], ['Face Pull', 'Schouders', 2.5, 50],
  ['Biceps Curl', 'Armen', 2.5, 50, true], ['Triceps Pushdown', 'Armen', 2.5, 50, true], ['Preacher Curl', 'Armen', 5, 80], ['Triceps Extension', 'Armen', 5, 80],
  ['Abdominal Crunch', 'Buik', 5, 100, true], ['Torso Rotation', 'Buik', 5, 80], ['Cable Crunch', 'Buik', 2.5, 60],
  // Voor een specifiek deel van een spier (pagina Spieren). Zwaarste gewicht 0 = begint zonder gewicht.
  ['Romanian Deadlift', 'Benen', 5, 160], ['Bulgarian Split Squat', 'Benen', 2.5, 40], ['Glute Kickback', 'Benen', 2.5, 60],
  ['Seated Calf Raise', 'Benen', 5, 100], ['Tibialis Raise', 'Benen', 2.5, 0],
  ['Decline Chest Press', 'Borst', 5, 120], ['Low To High Cable Fly', 'Borst', 2.5, 40],
  ['Chest Supported Row', 'Rug', 5, 100], ['Close Grip Pulldown', 'Rug', 5, 120], ['Straight Arm Pulldown', 'Rug', 2.5, 60], ['Shrug', 'Rug', 5, 120],
  ['Cable Front Raise', 'Schouders', 2.5, 30],
  ['Hammer Curl', 'Armen', 2, 40], ['Incline Dumbbell Curl', 'Armen', 2, 30], ['Overhead Triceps Extension', 'Armen', 2.5, 50], ['Wrist Curl', 'Armen', 2.5, 40], ['Reverse Wrist Curl', 'Armen', 1, 20],
  ['Hanging Leg Raise', 'Buik', 2.5, 0], ['Cable Woodchopper', 'Buik', 2.5, 50],];

const ROUTINES = [
  ['Full body', ['Leg Press', 'Chest Press', 'Lat Pulldown', 'Shoulder Press', 'Abdominal Crunch']],
  ['Push', ['Chest Press', 'Shoulder Press', 'Pec Fly', 'Triceps Pushdown']],
  ['Pull', ['Lat Pulldown', 'Seated Row', 'Biceps Curl']],
  ['Legs & abs', ['Leg Press', 'Leg Extension', 'Leg Curl', 'Abdominal Crunch']],
];

// Standaardschema's hadden eerst Nederlandse namen.
const RENAMED = new Map([['Hele lichaam', 'Full body'], ['Duwen', 'Push'], ['Trekken', 'Pull'], ['Benen en buik', 'Legs & abs']]);

// Voorbeeldweek voor wie nog niets heeft gekozen: ma Push, wo Pull, vr Legs & abs.
const WEEK = ['Push', '', 'Pull', '', 'Legs & abs', '', ''];

const SETTINGS = { rest: 90, sound: true, theme: 'auto' };
export const RESTS = [0, 60, 90, 120, 180];
export const THEMES = ['auto', 'light', 'dark'];

const PHOTO = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const between = (n, min, max, fallback) => (Number.isFinite(n) && n >= min && n <= max ? n : fallback);

export function libraryMachine([name, group, step, max]) {
  return { id: uid(), name, group, step, note: '', photo: '', kg: Math.min(max, step * 4), reps: 10, sets: 3 };
}

// Elk woord van een oefening begint met een hoofdletter.
export function titleCase(name) {
  return name.trim().replace(/(^|[\s-])(\p{Ll})/gu, (_, before, letter) => before + letter.toUpperCase());
}

function seedRoutines(machines) {
  return ROUTINES.map(([name, names]) => ({
    id: uid(), name,
    items: names.map((n) => machines.find((m) => m.name === n)).filter(Boolean)
      .map((m) => ({ machineId: m.id })),
  })).filter((r) => r.items.length > 1);
}

// Controleert gegevens en vult aan wat oudere versies nog niet hadden.
// Geeft null als het geen logboek is.
export function clean(raw) {
  if (!raw || !Array.isArray(raw.machines) || !Array.isArray(raw.sets)) return null;
  // Hernoemde oefeningen, behalve als je zelf al een apparaat met de nieuwe naam had.
  const taken = new Set(raw.machines.map((m) => (typeof m?.name === 'string' ? titleCase(m.name) : '')));
  const machines = raw.machines
    .filter((m) => m && m.id && typeof m.name === 'string' && m.name.trim())
    .map((m) => {
      const title = titleCase(m.name);
      const renamed = { Butterfly: 'Pec Fly', 'Reverse Butterfly': 'Rear Delt Fly' }[title];
      const name = renamed && !taken.has(renamed) ? renamed : title;
      const known = LIBRARY.find((l) => l[0] === name);
      return {
        id: String(m.id), name,
        group: GROUPS.includes(m.group) ? m.group : 'Overig',
        step: between(m.step, 0.25, 50, known ? known[2] : 5),
        note: typeof m.note === 'string' ? m.note.slice(0, 200) : '',
        photo: typeof m.photo === 'string' && m.photo.length < 100000 && PHOTO.test(m.photo) ? m.photo : '',
        kg: between(m.kg, 0, 999, null), reps: between(m.reps, 1, 999, null), sets: between(m.sets, 1, 20, null),
      };
    });
  const ids = new Set(machines.map((m) => m.id));
  const sets = raw.sets
    .filter((s) => s && s.id && ids.has(String(s.machineId)) && [s.ts, s.kg, s.reps].every(Number.isFinite))
    .map((s) => ({ id: String(s.id), machineId: String(s.machineId), ts: s.ts, kg: s.kg, reps: s.reps }))
    .sort((a, b) => a.ts - b.ts);
  // Oudere versies kenden nog geen vast gewicht per apparaat: neem dan de laatste training over.
  for (const m of machines) {
    if (m.kg !== null && m.reps !== null && m.sets !== null) continue;
    const own = sets.filter((s) => s.machineId === m.id);
    const last = own[own.length - 1];
    m.kg = last ? last.kg : m.step * 4;
    m.reps = last ? last.reps : 10;
    m.sets = last ? Math.min(20, own.filter((s) => dayKey(s.ts) === dayKey(last.ts)).length) : 3;
  }
  const routines = Array.isArray(raw.routines)
    ? raw.routines.filter((r) => r && r.id && typeof r.name === 'string' && Array.isArray(r.items)).map((r) => ({
      id: String(r.id), name: RENAMED.get(r.name.trim()) || r.name.trim() || 'Schema',
      items: r.items.filter((i) => i && ids.has(String(i.machineId)))
        .map((i) => ({ machineId: String(i.machineId) })),
    }))
    : seedRoutines(machines);
  const weights = (Array.isArray(raw.weights) ? raw.weights : [])
    .filter((w) => w && /^\d{4}-\d\d-\d\d$/.test(w.day) && Number.isFinite(w.kg))
    .map((w) => ({ day: w.day, kg: w.kg }))
    .sort((a, b) => a.day.localeCompare(b.day));
  // plan: per weekdag (maandag eerst) het id van een schema, leeg = rustdag
  const plan = WEEK.map((name, i) => {
    const r = Array.isArray(raw.plan) ? routines.find((x) => x.id === raw.plan[i]) : routines.find((x) => x.name === name);
    return r ? r.id : '';
  });
  // swaps: eenmalige ruil per datum, { 'jjjj-mm-dd': schema-id }, leeg = rustdag
  const swaps = Object.fromEntries(Object.entries(raw.swaps || {})
    .filter(([k, id]) => /^\d{4}-\d\d-\d\d$/.test(k) && (id === '' || routines.some((r) => r.id === id))));
  // subs: een andere oefening voor één dag, { 'jjjj-mm-dd': { apparaat: vervanger } }. Oude dagen zijn niet meer nodig.
  const since = dayKey(Date.now() - 14 * 864e5);
  const subs = Object.fromEntries(Object.entries(raw.subs || {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && k >= since && v)
    .map(([k, v]) => [k, Object.fromEntries(Object.entries(v).filter(([a, b]) => ids.has(a) && ids.has(b) && a !== b))])
    .filter(([, v]) => Object.keys(v).length));
  // doneDays: dagen waarop het hele schema is gedaan. Voor deze versie telde elke eerdere trainingsdag mee.
  const trained = new Set(sets.map((x) => dayKey(x.ts)));
  const doneDays = (Array.isArray(raw.doneDays) ? [...new Set(raw.doneDays)] : [...trained].filter((k) => k < dayKey(Date.now())))
    .filter((k) => trained.has(k)).sort();
  // Gegevens voor de adviespagina; het gewicht zelf staat in weights.
  const b = raw.body || {};
  const body = {
    sex: ['m', 'f'].includes(b.sex) ? b.sex : '',
    age: between(b.age, 10, 100, null), height: between(b.height, 120, 230, null),
    activity: ACTIVITY.some(([v]) => v === b.activity) ? b.activity : null,
    goal: Object.hasOwn(GOALS, b.goal) ? b.goal : '',
    target: between(b.target, 30, 300, null), weeks: Number.isInteger(b.weeks) ? between(b.weeks, MIN_WEEKS, MAX_WEEKS, null) : null,
  };
  if (body.target === null && body.goal !== 'keep') body.goal = '';
  // Voorkeuren en dagmenu voor de voedingspagina. taste: 1 lekker, -1 niet lekker
  const f = raw.food || {};
  const food = {
    diet: Object.hasOwn(DIETS, f.diet) ? f.diet : 'all',
    // Eerst was het budget per maaltijd; reken dat om naar een dag met drie maaltijden.
    budget: between(f.budget, 1, 2000, Number.isFinite(f.maxPrice) ? between(f.maxPrice * 3, 1, 60, null) : null),
    period: Object.hasOwn(PERIODS, f.period) ? f.period : 'day',
    taste: Object.fromEntries(Object.entries(f.taste || {}).filter(([id, v]) => Object.hasOwn(FOODS, id) && (v === 1 || v === -1))),
    menu: f.menu ? Object.fromEntries(Object.keys(MEALS).map((m) => [m, isRecipe(m, f.menu[m]) ? f.menu[m] : ''])) : null,
    // Boodschappen: voor hoeveel dagen, wat je al hebt, en bij welk menu die vinkjes horen
    shop: {
      days: Number.isInteger(f.shop?.days) ? between(f.shop.days, 1, 7, 1) : 1,
      got: Array.isArray(f.shop?.got) ? f.shop.got.filter((id) => Object.hasOwn(FOODS, id)) : [],
      menu: typeof f.shop?.menu === 'string' ? f.shop.menu : '',
    },
  };
  const s = raw.settings || {};
  return {
    machines, sets, routines, weights, plan, swaps, subs, doneDays, body, food,
    settings: {
      rest: RESTS.includes(s.rest) ? s.rest : SETTINGS.rest,
      sound: typeof s.sound === 'boolean' ? s.sound : SETTINGS.sound,
      theme: THEMES.includes(s.theme) ? s.theme : SETTINGS.theme,
    },
  };
}

function load() {
  const text = localStorage.getItem(KEY);
  if (text) {
    try {
      const data = clean(JSON.parse(text));
      if (data) return data;
    } catch { /* onleesbaar: hieronder veiligstellen */ }
    localStorage.setItem(KEY + '-beschadigd', text);
  }
  return clean({ machines: LIBRARY.filter((l) => l[4]).map(libraryMachine), sets: [] });
}

export let db = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
    return true;
  } catch {
    return false;
  }
}

export function replaceDb(data) {
  const previous = db;
  db = data;
  if (save()) return true;
  db = previous;
  return false;
}

/* ---------- Opzoeken en rekenen ---------- */

export const setsOn = (id, key) => setsOf(id).filter((s) => dayKey(s.ts) === key);
export const plannedOn = (key) => routineById(db.plan[(dayDate(key).getDay() + 6) % 7]); // volgens de vaste week
export const routineOn = (key) => (key in db.swaps ? routineById(db.swaps[key]) : plannedOn(key)); // met eenmalige ruil

// Aantal trainingsdagen in de week die op deze maandag begint.
export function plannedDays(start) {
  let n = 0;
  for (let i = 0; i < 7; i++) if (routineOn(dayKey(addDays(start, i)))?.items.length) n++;
  return n;
}

// De oefeningen van die dag, met vervangers. instead is de oefening die eigenlijk in het schema staat.
export function itemsOn(key) {
  const items = routineOn(key)?.items || [];
  return items.map((i) => {
    const to = db.subs[key]?.[i.machineId];
    return to && machineById(to) && !items.some((x) => x.machineId === to) ? { machineId: to, instead: i.machineId } : i;
  });
}

// Hoeveel oefeningen van het schema van die dag gedaan zijn.
export function dayProgress(key) {
  const items = itemsOn(key);
  return { ready: items.filter((i) => setsOn(i.machineId, key).length).length, total: items.length };
}

// Een dag is pas af als alle oefeningen van het schema gedaan zijn. Dit wordt per dag bewaard,
// zodat oude dagen niet veranderen als je later je schema of weekplanning aanpast.
export function syncDay(key) {
  const { ready, total } = dayProgress(key);
  db.doneDays = db.doneDays.filter((k) => k !== key);
  if (total && ready === total) db.doneDays = [...db.doneDays, key].sort();
}
export function pruneDays() {
  const trained = new Set(db.sets.map((s) => dayKey(s.ts)));
  db.doneDays = db.doneDays.filter((k) => trained.has(k));
}
export const machineById = (id) => db.machines.find((m) => m.id === id);
export const routineById = (id) => db.routines.find((r) => r.id === id);
export const setsOf = (id) => db.sets.filter((s) => s.machineId === id);

export function dayKey(ts) { // jjjj-mm-dd in lokale tijd; een function, want load() gebruikt hem al bij het opstarten
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export const dayDate = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
export const monday = (ts) => { const d = new Date(ts); return addDays(d, -((d.getDay() + 6) % 7)); };

// Sets per dag, nieuwste dag eerst.
export function byDay(sets) {
  const days = new Map();
  for (const s of sets) {
    const key = dayKey(s.ts);
    if (!days.has(key)) days.set(key, []);
    days.get(key).push(s);
  }
  return [...days.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([key, list]) => ({ key, sets: list }));
}

export const volume = (sets) => sets.reduce((t, s) => t + s.kg * s.reps, 0);
export const topKg = (sets) => sets.reduce((t, s) => Math.max(t, s.kg), 0);
export const oneRm = (s) => (s.reps === 1 ? s.kg : s.kg * (1 + s.reps / 30)); // Epley
export const bestSet = (sets) => sets.reduce((a, s) => (!a || s.kg > a.kg || (s.kg === a.kg && s.reps > a.reps) ? s : a), null);

// Aantal weken op rij waarin alle geplande trainingen zijn gedaan. De lopende week telt pas mee als die af is.
export function streak() {
  const trained = new Set(db.doneDays);
  const met = (start) => {
    let n = 0;
    for (let i = 0; i < 7; i++) if (trained.has(dayKey(addDays(start, i)))) n++;
    const goal = plannedDays(start);
    return goal > 0 && n >= goal;
  };
  let week = monday(Date.now());
  let count = met(week) ? 1 : 0;
  for (week = addDays(week, -7); met(week); week = addDays(week, -7)) count++;
  return count;
}

// Laatste keer dat per apparaat het zwaarste gewicht omhoog ging (de eerste training telt niet).
export function recentRecords(limit) {
  const best = new Map();
  const records = new Map();
  for (const s of db.sets) {
    const b = best.get(s.machineId);
    if (!b) { best.set(s.machineId, { kg: s.kg, first: dayKey(s.ts) }); continue; }
    if (s.kg > b.kg) {
      if (dayKey(s.ts) !== b.first) records.set(s.machineId, { ...s, gain: s.kg - b.kg });
      b.kg = s.kg;
    }
  }
  return [...records.values()].sort((a, b) => b.ts - a.ts).slice(0, limit);
}

// Vorige keer minstens 3 sets van 12 of meer op het zwaarste gewicht? Dan is een stap omhoog logisch.
export function suggestedKg(machine, lastDay) {
  const top = topKg(lastDay.sets);
  const heavy = lastDay.sets.filter((s) => s.kg === top);
  return heavy.length >= 3 && heavy.every((s) => s.reps >= 12) ? top + machine.step : null;
}
