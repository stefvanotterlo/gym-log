// Rekenen voor de adviespagina: BMI, energiebehoefte en kcal per dag voor een doel.

export const MIN_WEEKS = 5;
export const MAX_WEEKS = 52;
export const GOALS = { lose: 'Afvallen', keep: 'Op gewicht blijven', gain: 'Aankomen' };
export const ACTIVITY = [
  [1.2, 'Veel zitten, niet of bijna niet sporten'],
  [1.375, 'Licht: 1 tot 3 dagen per week sporten'],
  [1.55, 'Gemiddeld: 3 tot 5 dagen per week sporten'],
  [1.725, 'Veel: 6 of 7 dagen per week sporten'],
];

const KCAL_PER_KG = 7700; // vuistregel voor 1 kg lichaamsgewicht
const FLOOR = { m: 1500, f: 1200 }; // minder eten alleen met begeleiding
const MAX_EXTRA = 500; // kcal per dag extra bij aankomen (NHS: 300 tot 500)

const round = (n, step) => Math.round(n / step) * step;

// Grenzen voor een gezond BMI; vanaf 70 jaar liggen ze hoger.
export function bmiInfo({ age, height, kg }) {
  const [low, high] = age >= 70 ? [22, 28] : [18.5, 25];
  const m2 = (height / 100) ** 2;
  const bmi = kg / m2;
  const level = bmi < low ? 'under' : bmi < high ? 'healthy' : bmi < 30 ? 'over' : 'obese';
  return {
    bmi, low, high, level,
    minKg: Math.ceil(low * m2 * 10) / 10,
    maxKg: Math.floor(high * m2 * 10) / 10,
    suggest: { under: 'gain', healthy: 'keep', over: 'lose', obese: 'lose' }[level],
  };
}

// Mifflin-St Jeor (1990): verbruik in rust, keer een factor voor hoeveel je beweegt.
export function dailyNeed({ sex, age, height, kg, activity }) {
  return (10 * kg + 6.25 * height - 5 * age + (sex === 'm' ? 5 : -161)) * activity;
}

export function defaultTarget(body, goal) {
  const { minKg } = bmiInfo(body);
  return goal === 'lose' ? Math.max(minKg, round(body.kg * 0.95, 0.5)) : round(body.kg * 1.03, 0.5);
}

// Geeft bij een doel dat te snel gaat ok: false, met wat er wel kan.
export function makePlan(body, { goal, target, weeks }) {
  const info = bmiInfo(body);
  const need = dailyNeed(body);
  const protein = round(1.6 * Math.min(body.kg, info.maxKg), 5); // bij overgewicht: over een gezond gewicht
  if (goal === 'keep') return { ok: true, need: round(need, 10), kcal: round(need, 10), protein };

  const lose = goal === 'lose';
  const total = Math.abs(target - body.kg);
  if (lose ? target >= body.kg : target <= body.kg) return { error: 'direction' };
  if (lose && target < info.minKg) return { error: 'underweight', minKg: info.minKg };

  const floor = FLOOR[body.sex];
  // Afvallen: hoogstens 1 kg en 1% van je gewicht per week, en nooit onder de ondergrens.
  const max = lose ? Math.min((Math.min(1, body.kg / 100) * KCAL_PER_KG) / 7, need - floor) : MAX_EXTRA;
  if (max < 50) return { error: 'floor', floor };
  const change = (total * KCAL_PER_KG) / (weeks * 7);
  const kcal = round(need + (lose ? -change : change), 10);
  return {
    ok: change <= max + 0.001,
    need: round(need, 10), kcal: lose ? Math.max(floor, kcal) : kcal, protein, total,
    perWeek: total / weeks,
    minWeeks: Math.ceil((total * KCAL_PER_KG) / (max * 7) - 0.001),
    maxTotal: Math.floor(((max * 7 * weeks) / KCAL_PER_KG) * 10 + 0.001) / 10,
    after: round(dailyNeed({ ...body, kg: target }), 10),
  };
}
