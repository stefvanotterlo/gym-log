// Kleine tekening per apparaat, voor zolang er geen eigen foto is.
// f = frame, p = kussens, b = lichaam, h = hoofd, w = wat je beweegt, d = ronde gewichten [x, y, straal]

const SIT = 'M24 21V40H40V56'; // zittend, van opzij
const SEAT = 'M15 18V45H33';
const FRONT = 'M32 24V42M32 42L23 46V57M32 42L41 46V57'; // zittend, van voren
const STAND = 'M28 21V38L26 56M28 38L33 56'; // staand, van opzij
const TOWER = 'M52 6V58M60 6V58M52 6H60M46 58H62';
const PLATES = 'M56 42V55';

const ART = {
  'Leg Press': { f: 'M52 34H59V58M8 58H60M24 50V58', p: 'M12 30L23 48H34M51 22V46', b: 'M18 29L27 42L37 27L47 35', h: [15, 21] },
  'Leg Extension': { f: 'M24 48V58M12 58H46M38 46L51 37', p: SEAT, b: 'M24 21V40H40L54 32', h: [24, 13], d: [[52, 25, 4]] },
  'Leg Curl': { f: 'M14 42V58M38 42V58M8 58H56M42 40L46 20', p: 'M7 40H42', b: 'M17 33H45L51 15', h: [10, 30], d: [[43, 15, 4]] },
  'Seated Leg Curl': { f: 'M24 48V58M12 58H50M42 44L46 52', p: SEAT, b: 'M24 21V40H42L36 54', h: [24, 13], d: [[44, 55, 4]] },
  'Hack Squat': { f: 'M6 8L34 58H60', p: 'M13 14L29 43M44 57L58 50', b: 'M23 19L34 38L48 34L50 50', h: [19, 11] },
  'Smith Machine Squat': { f: 'M14 4V58M50 4V58M8 58H56', b: 'M32 24V38M32 38L23 45L27 57M32 38L41 45L37 57', h: [32, 13], w: 'M4 23H60', d: [[8, 23, 6], [56, 23, 6]] },
  'Calf Raise': { f: `${TOWER}M38 19H52`, p: 'M22 20H38M22 57H38', b: 'M30 24V50L35 53', h: [30, 11], w: PLATES },
  'Hip Thrust': { f: 'M12 40V58M6 58H58', p: 'M6 38H20', b: 'M16 32L36 34L51 36V55', h: [9, 28], d: [[35, 24, 8]] },
  'Hip Abduction': { f: 'M8 58H56', p: 'M7 35V50M57 35V50', b: 'M32 21V37M32 37L15 42L13 56M32 37L49 42L51 56', h: [32, 12] },
  'Hip Adduction': { f: 'M8 58H56', p: 'M29 42V54M35 42V54', b: 'M32 21V36M32 36L20 42L19 56M32 36L44 42L45 56', h: [32, 12] },
  'Chest Press': { f: 'M50 25L56 12V58M10 58H60M24 48V58', p: SEAT, b: `${SIT}M24 25H46`, h: [24, 12], w: 'M49 17V33' },
  'Pec Fly': { f: 'M8 5H56M8 5V12M56 5V12M10 58H54', p: 'M8 12V28M56 12V28', b: `${FRONT}M32 26H15V13M32 26H49V13`, h: [32, 14] },
  'Incline Chest Press': { f: 'M46 14L57 24V58M10 58H60M26 50V58', p: 'M10 20L23 46H35', b: 'M19 24L28 40L43 41V56M20 26L42 15', h: [15, 14], w: 'M41 7L49 20' },
  'Cable Crossover': { f: 'M6 4V58M58 4V58M6 4H58M6 9L27 40M58 9L37 40', b: 'M32 22V38M32 38L26 57M32 38L38 57M32 24L20 32L27 41M32 24L44 32L37 41', h: [32, 13] },
  'Lat Pulldown': { f: 'M32 2V11M10 58H54', p: 'M22 50H42', b: 'M32 27V44M32 44L22 48V57M32 44L42 48V57M32 28L18 25L15 12M32 28L46 25L49 12', h: [32, 19], w: 'M8 11H56' },
  'Seated Row': { f: `${TOWER}M36 29H52M14 48V58M8 58H46`, p: 'M7 46H28M47 38V52', b: 'M18 22V40L33 36L45 46M18 25L25 34L36 29', h: [18, 13], w: PLATES },
  'T-Bar Row': { f: 'M60 57L36 38M12 58H60', b: 'M38 23L19 31L27 43L20 56M38 23L38 38', h: [45, 18], d: [[46, 45, 8]] },
  'Back Extension': { f: 'M31 44V58M12 58H50M10 58L31 46', p: 'M25 47L37 39', b: 'M11 53L30 36L46 23', h: [52, 17] },
  'Pullover': { f: 'M24 34L56 24V58M10 58H60M40 12L56 24', p: SEAT, b: `${SIT}M24 24L39 11`, h: [23, 12], w: 'M34 7H48' },
  'Shoulder Press': { f: 'M8 58H56M6 58V10H12M58 58V10H52', p: 'M23 48H41', b: `${FRONT}M32 26H18V12M32 26H46V12`, h: [32, 15], w: 'M11 9H24M40 9H53' },
  'Lateral Raise': { f: 'M8 58H56M6 58V30M58 58V30', p: 'M10 19H20M44 19H54', b: 'M32 25V40M32 40L26 57M32 40L38 57M10 26H54', h: [32, 13] },
  'Rear Delt Fly': { f: 'M6 6V18M58 6V18M6 6H58M10 58H54', b: `${FRONT}M8 26H56`, h: [32, 14], w: 'M7 18V34M57 18V34' },
  'Face Pull': { f: `${TOWER}M34 14H52`, b: `${STAND}M28 24L41 22L35 14`, h: [27, 11], w: PLATES },
  'Biceps Curl': { f: `${TOWER}M43 25L52 56`, b: `${STAND}M28 24L29 37L42 27`, h: [28, 11], w: `${PLATES}M39 21L46 30` },
  'Triceps Pushdown': { f: `${TOWER}M43 40L46 6H52`, b: `${STAND}M28 24L29 35L42 41`, h: [28, 11], w: `${PLATES}M43 35V46` },
  'Preacher Curl': { f: 'M40 42V58M10 58H58', p: 'M10 46H26M32 32L46 44', b: 'M20 23V40L34 46V56M20 25L41 36L50 20', h: [21, 13], w: 'M44 16L55 22' },
  'Triceps Extension': { f: 'M40 40V58M10 58H58', p: 'M10 46H26M31 36H45', b: 'M20 23V40L34 46V56M20 25L38 30L53 37', h: [21, 13], w: 'M55 30V44' },
  'Abdominal Crunch': { f: 'M15 18V8H40M10 58H56M24 48V58', p: 'M14 18V46H34', b: 'M34 25L25 40H42V56M34 26L45 21', h: [38, 15], w: 'M42 13L49 27' },
  'Torso Rotation': { f: 'M10 58H54', p: 'M23 48H41', b: `${FRONT}M32 26L20 32M32 26L44 32`, h: [32, 14], w: 'M12 34C16 44 26 45 26 45M52 34C48 44 38 45 38 45' },
  'Cable Crunch': { f: `${TOWER}M38 25L48 6H52`, b: 'M34 29L19 40L26 55H10M34 30L38 23', h: [42, 34], w: PLATES },
  'Romanian Deadlift': { f: 'M8 58H56', b: 'M42 24L22 30L27 43L24 56M40 25L39 42', h: [49, 20], w: 'M32 43H46', d: [[39, 43, 7]] },
  'Bulgarian Split Squat': { f: 'M8 58H58M10 46V58', p: 'M6 44H18', b: 'M34 21V38L45 43V56M34 38L25 48L12 40M34 24L36 38', h: [34, 11], d: [[36, 41, 4]] },
  'Glute Kickback': { f: `${TOWER}M52 54L18 46`, b: 'M36 22L30 38L32 56M30 38L15 46M36 24L48 26', h: [39, 12], w: PLATES },
  'Seated Calf Raise': { f: 'M8 58H56M14 45V58M50 30V58', p: 'M8 43H26M32 34H44', b: 'M20 21V38H39L38 53', h: [20, 12], w: 'M34 57H46', d: [[50, 28, 6]] },
  'Tibialis Raise': { f: 'M12 6V58M12 58H56', b: 'M20 20L24 38L32 55L42 48M20 23L25 34', h: [21, 11] },
  'Decline Chest Press': { f: 'M50 32L57 16V58M10 58H60M24 48V58', p: SEAT, b: `${SIT}M24 25L45 34`, h: [24, 12], w: 'M50 27L44 41' },
  'Low To High Cable Fly': { f: 'M6 6V58M58 6V58M6 58H58M6 54L25 24M58 54L39 24', b: 'M32 24V40M32 40L26 57M32 40L38 57M32 27L22 32L27 21M32 27L42 32L37 21', h: [32, 11] },
  'Chest Supported Row': { f: 'M14 58H56M34 44V58', p: 'M24 48L42 26', b: 'M41 21L23 41L13 56M38 24L33 38L44 42', h: [47, 15], w: 'M38 42H50', d: [[44, 47, 4]] },
  'Close Grip Pulldown': { f: 'M32 2V10M10 58H54', p: 'M22 50H42', b: 'M32 27V44M32 44L22 48V57M32 44L42 48V57M32 28L22 24L29 12M32 28L42 24L35 12', h: [32, 20], w: 'M26 10H38' },
  'Straight Arm Pulldown': { f: `${TOWER}M43 30L46 6H52`, b: 'M30 22L25 39L24 56M25 39L31 56M30 24L44 33', h: [33, 12], w: `${PLATES}M42 27L47 38` },
  Shrug: { f: 'M8 58H56', b: 'M32 23V40M32 40L26 57M32 40L38 57M32 23L21 24L19 42M32 23L43 24L45 42', h: [32, 12], d: [[18, 45, 5], [46, 45, 5]] },
  'Cable Front Raise': { f: `${TOWER}M52 54L8 52L14 26`, b: 'M32 21V38L30 56M32 38L37 56M32 24L15 23', h: [32, 11], w: `${PLATES}M13 18V29` },
  'Hammer Curl': { f: 'M8 58H56', b: `${STAND}M28 24L29 37L42 28`, h: [28, 11], w: 'M42 21V35', d: [[42, 20, 3], [42, 36, 3]] },
  'Incline Dumbbell Curl': { f: 'M10 58H56M26 48V58', p: 'M10 20L23 46H36', b: 'M19 24L28 40L43 41V56M20 26L24 44L36 34', h: [15, 14], w: 'M32 29L41 38' },
  'Overhead Triceps Extension': { f: 'M10 58H56', b: `${STAND}M28 23L34 9L20 7`, h: [25, 14], d: [[16, 7, 5]] },
  'Wrist Curl': { f: 'M8 58H58M46 42V58', p: 'M10 46H24M36 40H52', b: 'M18 21V40H31V56M18 24L28 35H50L55 29', h: [18, 12], d: [[56, 25, 4]] },
  'Reverse Wrist Curl': { f: 'M8 58H58M46 42V58', p: 'M10 46H24M36 40H52', b: 'M18 21V40H31V56M18 24L28 35H50L56 40', h: [18, 12], d: [[57, 45, 4]] },
  'Hanging Leg Raise': { f: 'M10 6H54M12 6V58M52 6V58', b: 'M28 25V42L43 38L46 50M28 26L30 7', h: [24, 18] },
  'Cable Woodchopper': { f: `${TOWER}M40 24L50 6H52`, b: 'M28 21V39L20 56M28 39L36 56M28 25L40 26', h: [28, 11], w: `${PLATES}M38 21L42 31` },};
const OTHER = { f: 'M18 6V58M46 6V58M18 6H46M12 58H52M32 6V28', w: 'M25 32H39M25 40H39M25 48H39M25 55H39' };

export function art(name) {
  const a = ART[name] || OTHER;
  const path = (cls, d) => (d ? `<path class="${cls}" d="${d}"/>` : '');
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${path('f', a.f)}${path('p', a.p)}${path('w', a.w)}${
    (a.d || []).map(([x, y, r]) => `<circle class="d" cx="${x}" cy="${y}" r="${r}"/>`).join('')}${path('b', a.b)}${
    a.h ? `<circle class="h" cx="${a.h[0]}" cy="${a.h[1]}" r="5"/>` : ''}</svg>`;
}

// Maakt van een foto een klein vierkant plaatje dat in de opslag past.
export async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 240;
    canvas.getContext('2d').drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, 240, 240);
    return canvas.toDataURL('image/jpeg', 0.75);
  } finally {
    URL.revokeObjectURL(url);
  }
}
