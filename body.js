// Het lichaam op de pagina Spieren: eigen tekening van een man en een vrouw, voor- en achterkant.
// Elke vorm is een rij punten [afstand tot het midden, hoogte] van één helft; de andere helft is gespiegeld.

// Groepen: naam, spiergroep voor eigen apparaten, de delen
export const REGIONS = {
  chest: ['Chest', 'Borst', ['chest-up', 'chest-mid', 'chest-low']],
  shoulders: ['Shoulders', 'Schouders', ['delt-front', 'delt-side', 'delt-rear']],
  traps: ['Traps', 'Rug', ['trap-up', 'trap-mid', 'trap-low']],
  back: ['Back', 'Rug', ['lat-up', 'lat-low', 'lower-back']],
  biceps: ['Biceps', 'Armen', ['bicep', 'brachialis']],
  triceps: ['Triceps', 'Armen', ['tri-long', 'tri-side']],
  forearms: ['Forearms', 'Armen', ['fore-in', 'fore-out']],
  abs: ['Abs', 'Buik', ['abs-up', 'abs-low', 'obliques']],
  glutes: ['Glutes', 'Benen', ['glute-med', 'glute-max']],
  quads: ['Quads', 'Benen', ['quad-out', 'quad-mid', 'quad-in']],
  thighs: ['Inner & Back Thigh', 'Benen', ['adductors', 'ham-in', 'ham-out']],
  calves: ['Lower Leg', 'Benen', ['gastro', 'soleus', 'tibialis']],
};
// Delen: naam, waar het zit of wat het doet, oefeningen vooral voor dit deel, oefeningen waarbij het meewerkt
export const MUSCLES = {
  'chest-up': ['Upper Chest', 'Bovenkant van je borst. Duw of trek schuin omhoog.', ['Incline Chest Press', 'Low To High Cable Fly'], ['Shoulder Press', 'Chest Press']],
  'chest-mid': ['Mid Chest', 'Midden van je borst. Duw of trek recht naar voren.', ['Chest Press', 'Pec Fly', 'Cable Crossover'], ['Incline Chest Press', 'Decline Chest Press']],
  'chest-low': ['Lower Chest', 'Onderkant van je borst. Duw of trek schuin omlaag.', ['Decline Chest Press', 'Cable Crossover'], ['Chest Press', 'Pec Fly']],
  'delt-front': ['Front Delts', 'Voorkant van je schouder. Tilt je arm naar voren.', ['Shoulder Press', 'Cable Front Raise'], ['Incline Chest Press', 'Chest Press']],
  'delt-side': ['Side Delts', 'Zijkant van je schouder. Maakt je schouders breder.', ['Lateral Raise'], ['Shoulder Press']],
  'delt-rear': ['Rear Delts', 'Achterkant van je schouder. Trekt je arm naar achteren.', ['Rear Delt Fly', 'Face Pull'], ['Seated Row', 'T-Bar Row', 'Chest Supported Row']],
  'trap-up': ['Upper Traps', 'Tussen je nek en schouders. Trekt je schouders op.', ['Shrug'], ['Lateral Raise', 'Face Pull']],
  'trap-mid': ['Mid Traps & Rhomboids', 'Tussen je schouderbladen. Knijp ze bij elkaar.', ['Chest Supported Row', 'Seated Row', 'T-Bar Row'], ['Face Pull', 'Rear Delt Fly']],
  'trap-low': ['Lower Traps', 'Onder je schouderbladen. Trekt ze omlaag.', ['Face Pull'], ['Lat Pulldown', 'Chest Supported Row']],
  'lat-up': ['Upper Lats', 'Onder je oksels. Een brede greep maakt je rug breder.', ['Lat Pulldown', 'Pullover'], ['T-Bar Row', 'Seated Row']],
  'lat-low': ['Lower Lats', 'Naast je onderrug. Houd je ellebogen dicht bij je lichaam.', ['Close Grip Pulldown', 'Straight Arm Pulldown'], ['Seated Row', 'Pullover']],
  'lower-back': ['Lower Back', 'Langs je ruggengraat. Houdt je rug recht.', ['Back Extension'], ['Romanian Deadlift', 'T-Bar Row']],
  bicep: ['Biceps Brachii', 'Voorkant van je bovenarm. Buigt je arm, handpalm omhoog.', ['Biceps Curl', 'Incline Dumbbell Curl', 'Preacher Curl'], ['Lat Pulldown', 'Seated Row', 'Close Grip Pulldown']],
  brachialis: ['Brachialis', 'Onder je biceps. Werkt het meest met je duim omhoog.', ['Hammer Curl'], ['Preacher Curl', 'Biceps Curl']],
  'tri-long': ['Triceps Long Head', 'Binnenkant van je achterarm. Werkt het meest met je arm boven je hoofd.', ['Overhead Triceps Extension'], ['Triceps Extension', 'Straight Arm Pulldown']],
  'tri-side': ['Triceps Lateral Head', 'Buitenkant van je achterarm. Houd je ellebogen naast je lichaam.', ['Triceps Pushdown', 'Triceps Extension'], ['Chest Press', 'Shoulder Press', 'Decline Chest Press']],
  'fore-in': ['Forearm Flexors', 'Binnenkant van je onderarm. Voor een sterke greep.', ['Wrist Curl'], ['Hammer Curl', 'Shrug', 'Biceps Curl']],
  'fore-out': ['Forearm Extensors', 'Buitenkant van je onderarm. Buigt je hand omhoog.', ['Reverse Wrist Curl'], ['Hammer Curl']],
  'abs-up': ['Upper Abs', 'Bovenste deel van je buik. Breng je borst naar je heupen.', ['Abdominal Crunch', 'Cable Crunch'], ['Hanging Leg Raise']],
  'abs-low': ['Lower Abs', 'Onderste deel van je buik. Breng je heupen naar je borst.', ['Hanging Leg Raise'], ['Abdominal Crunch', 'Cable Crunch']],
  obliques: ['Obliques', 'Zijkant van je buik. Draait je bovenlichaam.', ['Torso Rotation', 'Cable Woodchopper'], ['Hanging Leg Raise', 'Cable Crunch']],
  'glute-med': ['Glute Medius', 'Boven en opzij van je bil. Duwt je been naar buiten.', ['Hip Abduction'], ['Bulgarian Split Squat', 'Glute Kickback']],
  'glute-max': ['Glute Maximus', 'Grootste bilspier. Duwt je heup naar voren.', ['Hip Thrust', 'Glute Kickback', 'Bulgarian Split Squat'], ['Romanian Deadlift', 'Leg Press', 'Hack Squat', 'Smith Machine Squat', 'Back Extension']],
  'quad-out': ['Outer Quads', 'Buitenkant van je bovenbeen. Strekt je knie.', ['Hack Squat', 'Leg Press'], ['Smith Machine Squat', 'Leg Extension', 'Bulgarian Split Squat']],
  'quad-mid': ['Mid Quads', 'Midden van je bovenbeen. Werkt het meest als je zit en je knie strekt.', ['Leg Extension'], ['Hanging Leg Raise', 'Hack Squat']],
  'quad-in': ['Inner Quads', 'De druppel boven je knie. Zak diep voor de meeste spanning.', ['Smith Machine Squat', 'Hack Squat', 'Leg Press'], ['Leg Extension', 'Bulgarian Split Squat']],
  adductors: ['Adductors', 'Binnenkant van je bovenbeen. Trekt je benen naar elkaar.', ['Hip Adduction'], ['Leg Press', 'Smith Machine Squat', 'Bulgarian Split Squat']],
  'ham-in': ['Inner Hamstrings', 'Binnenkant van je achterbeen. Buigt je knie.', ['Seated Leg Curl', 'Romanian Deadlift'], ['Leg Curl', 'Hip Thrust']],
  'ham-out': ['Outer Hamstrings', 'Buitenkant van je achterbeen. Buigt je knie en strekt je heup.', ['Leg Curl', 'Romanian Deadlift'], ['Seated Leg Curl', 'Back Extension', 'Hip Thrust']],
  gastro: ['Upper Calves', 'Bovenste deel van je kuit. Train het met gestrekte benen.', ['Calf Raise'], ['Seated Calf Raise', 'Leg Curl']],
  soleus: ['Lower Calves', 'Onderste deel van je kuit. Train het met gebogen knieën.', ['Seated Calf Raise'], ['Calf Raise']],
  tibialis: ['Shins', 'Voorkant van je onderbeen. Trekt je voet omhoog.', ['Tibialis Raise'], []],
};
// Werkt met een groep en met een deel
export const regionOf = (id) => (REGIONS[id] ? id : Object.keys(REGIONS).find((r) => REGIONS[r][2].includes(id)));
const TORSO = [[0, 48], [10, 52], [11.5, 68], [22, 77], [40, 84], [46, 98], [44, 118], [39, 142], [33, 162], [30.5, 176], [33, 192], [37.5, 210], [41, 234], [39.5, 262], [33, 290], [28, 308], [27.5, 320], [31, 338], [29.5, 356], [23, 380], [18.5, 398], [21, 409], [30, 418], [27, 424], [13, 423], [9.5, 411], [10.5, 394], [8.5, 366], [7, 344], [10, 320], [9, 306], [5, 280], [2.5, 248], [0, 224]];
const ARM = [[38, 84], [51, 86], [59.5, 97], [62, 114], [65, 132], [68, 148], [73.5, 164], [77, 182], [78.5, 196], [83, 205], [87, 218], [86, 232], [81, 240], [77, 238], [76, 227], [74.5, 216], [72.5, 223], [69.5, 224], [69, 213], [70.5, 202], [66.5, 190], [60, 172], [56, 158], [51, 140], [46.5, 122], [38, 106]];
const HEAD = [[0, 8], [11, 11], [16.5, 23], [16, 37], [12.5, 50], [6, 59], [0, 61]];
const EAR = [[15, 29], [19, 28], [18.5, 36], [15, 40]];

// Spieren die op voor- en achterkant dezelfde vorm hebben
const DELT = [[36, 83], [50, 83], [62, 95], [64, 114], [55.5, 121], [49.5, 113], [45, 104], [38, 96]];
const UPPER = [[46, 113], [50, 115.5], [55.5, 123.5], [63, 118], [66.5, 132], [70, 149], [61, 157], [54, 152], [48, 132]];
const FORE = [[55, 159], [62, 159.5], [70, 152], [77, 165], [81, 184], [79.5, 198], [70, 202], [64, 187], [57, 170]];
const HALF_IN = [[30, 78], [48.5, 78], [54, 125], [30, 125]];
const HALF_OUT = [[50, 78], [70, 78], [70, 125], [55.5, 125]];

// Per groep: de vormen, met per vorm de delen. Een deel is het stuk van de vorm binnen het veld (null = helemaal).
// Vormen mogen over de rand steken; ze worden afgeknipt op de omtrek van het lichaam.
const FRONT = [
  ['traps', [[9, 62], [13, 71], [24, 77], [39, 83], [25, 86.5], [9, 82]], [['trap-up', null]]],
  ['chest', [[1, 90], [18, 87], [34, 89.5], [45, 99], [44, 112], [36, 122], [22, 127], [8, 126], [1, 121]], [
    ['chest-up', [[0, 80], [50, 80], [50, 97], [0, 101]]],
    ['chest-mid', [[0, 102.5], [50, 98.5], [50, 109], [0, 114]]],
    ['chest-low', [[0, 115.5], [50, 110.5], [50, 130], [0, 130]]]]],
  ['abs', [[18.5, 131], [28, 128.5], [43, 119], [42, 142], [37, 160], [33, 176], [36, 194], [39, 205], [27, 203], [17, 193], [19.5, 170], [19.5, 148]], [['obliques', null]]],
  ['abs', [[1, 129.5], [10, 128.5], [16, 133], [17.5, 150], [17, 172], [14, 192], [8, 210], [1, 219]], [
    ['abs-up', [[0, 120], [30, 120], [30, 165.5], [0, 165.5]]],
    ['abs-low', [[0, 167], [30, 167], [30, 225], [0, 225]]]]],
  ['quads', [[35, 204], [43, 232], [42, 262], [35, 290], [29, 305], [22, 307], [15, 300], [13, 284], [14, 264], [17, 240], [25, 218]], [
    ['quad-out', [[31.5, 195], [55, 195], [55, 315], [28, 315], [28.5, 290], [32.5, 262], [32.5, 225]]],
    ['quad-mid', [[30, 195], [31, 225], [31, 262], [27, 290], [22.5, 291], [18.8, 262], [19.5, 225], [21, 195]]],
    ['quad-in', [[18, 225], [17.3, 262], [21.5, 292.5], [26.8, 291.5], [26.5, 315], [5, 315], [5, 225]]]]],
  ['thighs', [[2, 227], [14, 223], [22, 218], [15.5, 240], [12.5, 262], [11.5, 284], [5, 285], [1, 250]], [['adductors', null]]],
  ['calves', [[13, 322], [21, 318], [29, 326], [34, 340], [31, 358], [24, 381], [18, 396], [11, 390], [6, 360], [5, 342]], [
    ['tibialis', [[17.5, 305], [40, 305], [40, 405], [14, 405], [17, 362]]],
    ['gastro', [[16, 305], [15.5, 362], [12, 405], [0, 405], [0, 305]]]]],
];
const BACK = [
  ['traps', [[1, 58], [9, 63], [12, 71], [24, 78], [42, 85], [30, 93], [19, 106], [10, 130], [1, 150]], [
    ['trap-up', [[0, 50], [50, 50], [50, 91], [0, 96]]],
    ['trap-mid', [[0, 97.5], [50, 92.5], [50, 121], [0, 121]]],
    ['trap-low', [[0, 122.5], [50, 122.5], [50, 155], [0, 155]]]]],
  ['back', [[20, 108], [31, 95], [46, 97], [48, 110], [47, 122], [41, 144], [35, 162], [24, 163], [12, 157], [6, 148], [13, 128]], [
    ['lat-up', [[0, 90], [55, 90], [55, 126], [0, 131]]],
    ['lat-low', [[0, 132.5], [55, 127.5], [55, 170], [0, 170]]]]],
  ['back', [[1, 153], [7, 153], [14, 160], [25, 165.5], [36, 164], [33, 177], [35, 187], [18, 188], [1, 196]], [['lower-back', null]]],
  ['glutes', [[1, 200], [12, 192], [24, 188.5], [36, 190], [41, 206], [43, 222], [35, 233], [18, 236], [5, 232], [1, 224]], [
    ['glute-med', [[8, 180], [55, 180], [55, 213], [26, 203], [8, 194]]],
    ['glute-max', [[0, 180], [6.5, 180], [6.5, 195], [25.5, 204.5], [55, 215], [55, 245], [0, 245]]]]],
  ['thighs', [[3, 239], [18, 238.5], [34, 235.5], [44, 230], [43, 262], [36, 290], [31, 306], [26, 304], [21, 294], [16, 296], [11, 308], [6, 300], [2, 276]], [
    ['ham-in', [[0, 225], [20.5, 225], [20.3, 315], [0, 315]]],
    ['ham-out', [[22, 225], [55, 225], [55, 315], [21.8, 315]]]]],
  ['calves', [[10, 318], [19, 312], [28, 319], [34, 338], [31, 356], [23, 360], [19, 354.5], [14, 360], [7, 355], [4, 340]], [['gastro', null]]],
  ['calves', [[8, 359], [14.5, 363], [19, 358], [23.5, 363], [32, 359], [25, 380], [19, 397], [11, 396], [7, 374]], [['soleus', null]]],
];
const ARMS = {
  front: [
    ['shoulders', DELT, [['delt-front', HALF_IN], ['delt-side', HALF_OUT]]],
    ['biceps', UPPER, [
      ['bicep', [[40, 105], [67, 105], [64.5, 126], [57.5, 165], [40, 165]]],
      ['brachialis', [[75, 105], [68.5, 105], [66, 126], [59, 165], [75, 165]]]]],
    ['forearms', FORE, [['fore-in', null]]],
  ],
  back: [
    ['shoulders', DELT, [['delt-rear', HALF_IN], ['delt-side', HALF_OUT]]],
    ['triceps', UPPER, [
      ['tri-long', [[40, 105], [53, 105], [61, 165], [40, 165]]],
      ['tri-side', [[54.5, 105], [75, 105], [75, 165], [62.5, 165]]]]],
    ['forearms', FORE, [['fore-out', null]]],
  ],
};
// Lijntjes die altijd te zien zijn: buikspieren, sleutelbeen, knie en vingers. true = op de arm
const LINES = {
  front: [[[0, 146], [16, 144]], [[0, 166.300], [17, 166.300]], [[0, 186], [14, 184]], [[3, 85.500], [20, 84], [33, 86]], [[14, 311], [19, 317], [25, 311]], [[80, 224], [81.500, 236], true], [[83, 222], [84.500, 232], true]],
  back: [[[2, 236], [9, 238], [18, 237.500]], [[12, 312], [19, 309], [26, 312]], [[80, 224], [81.500, 236], true], [[83, 222], [84.500, 232], true]],
};

// De vrouw heeft smallere schouders en taille, bredere heupen en slankere armen en benen.
const SHAPE = [[50, 0.840], [78, 0.880], [120, 0.840], [168, 0.820], [206, 1.050], [240, 1.030], [300, 0.940], [360, 0.900], [430, 0.880]];
function slim(points, onArm) {
  if (onArm) return points.map(([d, y]) => { const mid = 48 + Math.max(0, y - 90) * 0.210; return [mid - 7 + (d - mid) * 0.800, y]; });
  return points.map(([d, y]) => {
    const i = Math.max(1, SHAPE.findIndex(([h]) => h >= y));
    const [[y0, a], [y1, b]] = [SHAPE[i - 1], SHAPE[i]];
    return [d * (a + (b - a) * Math.max(0, (y - y0) / (y1 - y0))), y];
  });
}

const n = (v) => Math.round(v * 10) / 10;
// Vloeiende gesloten lijn door de punten
function curve(points) {
  const at = (i) => points[(i + points.length) % points.length];
  return `M${n(at(0)[0])} ${n(at(0)[1])}${points.map((p, i) => {
    const [a, b, c] = [at(i - 1), at(i + 1), at(i + 2)];
    return `C${n(p[0] + (b[0] - a[0]) / 6)} ${n(p[1] + (b[1] - a[1]) / 6)} ${n(b[0] - (c[0] - p[0]) / 6)} ${n(b[1] - (c[1] - p[1]) / 6)} ${n(b[0])} ${n(b[1])}`;
  }).join('')}Z`;
}
const straight = (points) => `M${points.map((p) => p.map(n).join(' ')).join('L')}`;
const mirror = (points) => points.map(([d, y]) => [-d, y]);
// Vorm die over het midden doorloopt, zoals hoofd en romp
const whole = (points) => curve([...points, ...mirror(points).reverse().filter(([d]) => d !== 0)]);
const both = (points, line = curve) => line(points) + line(mirror(points));

const shapesOn = (side) => [...(side === 'back' ? BACK : FRONT), ...ARMS[side]];
// Alle groepen en delen die aan deze kant te zien zijn
export const musclesOn = (side) => shapesOn(side).flatMap(([region, , parts]) => [region, ...parts.map(([id]) => id)]);

// selected is een groep of een deel. Alleen de gekozen groep wordt in delen getekend.
// mini: alleen een plaatje, zonder aantikbare spieren (voor het dashboard)
let drawn = 0;
export function drawBody(sex, side, selected, mini = false) {
  const fit = sex === 'f' ? slim : (p) => p;
  const key = `b${++drawn}`; // eigen namen, want er kunnen meer lichamen op een pagina staan
  const open = selected ? regionOf(selected) : '';
  const clips = [];
  const clip = (d) => { clips.push(`<clipPath id="${key}-${clips.length}"><path d="${d}"/></clipPath>`); return `clip-path="url(#${key}-${clips.length - 1})"`; };
  const torso = whole(fit(TORSO));
  const arm = both(fit(ARM, true));
  const button = (id, name) => (mini ? '' : ` data-act="muscle" data-id="${id}" role="button" tabindex="0" aria-label="${name}" aria-pressed="${id === selected}"`);
  const draw = (onArm) => ([region, points, parts]) => {
    const d = both(fit(points, onArm));
    const muscles = region !== open ? `<path class="part"${button(region, REGIONS[region][0])} d="${d}"/>`
      : parts.map(([id, area]) => `<path class="part ${selected === region || selected === id ? 'on' : 'near'}"${button(id, MUSCLES[id][0])}${area ? ` ${clip(both(fit(area, onArm), (p) => `${straight(p)}Z`))}` : ''} d="${d}"/>`).join('');
    return `${muscles}<path class="light" fill="url(#${key}-light)" d="${d}"/>`;
  };
  const lines = LINES[side].map((points) => {
    const onArm = points[points.length - 1] === true;
    return both(fit(points.filter(Array.isArray), onArm), straight);
  }).join('');
  const inTorso = clip(torso);
  const inArm = clip(arm);
  const parts = `<g ${inTorso}>${(side === 'back' ? BACK : FRONT).map(draw(false)).join('')}<path class="edge" filter="url(#${key}-blur)" d="${torso}"/></g>
    <g ${inArm}>${ARMS[side].map(draw(true)).join('')}<path class="edge" filter="url(#${key}-blur)" d="${arm}"/></g>`;
  return `<svg class="body" viewBox="-100 0 200 428" ${mini ? 'aria-hidden="true"' : `role="group" aria-label="${sex === 'f' ? 'Vrouw' : 'Man'}, ${side === 'back' ? 'achterkant' : 'voorkant'}"`}>
    <defs>${clips.join('')}<filter id="${key}-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
      <linearGradient id="${key}-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
    <path class="skin" d="${arm}"/><path class="skin" d="${torso}"/>
    ${parts}<path class="skin" d="${both(EAR)}"/><path class="skin" d="${whole(HEAD)}"/><path class="fold" d="${lines}"/></svg>`;
}