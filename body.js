// Het lichaam op de pagina Spieren: eigen tekening van een man en een vrouw, voor- en achterkant.
// Elke vorm is een rij punten [afstand tot het midden, hoogte] van één helft; de andere helft is gespiegeld.

// Groepen: naam, spiergroep voor eigen apparaten, de delen
export const REGIONS = {
  chest: ['Chest', 'Borst', ['chest-up', 'chest-mid', 'chest-low']],
  shoulders: ['Shoulders', 'Schouders', ['delt-front', 'delt-side', 'delt-rear']],
  traps: ['Traps', 'Rug', ['trap-up', 'trap-mid', 'trap-low']],
  back: ['Back', 'Rug', ['lat-up', 'lat-low', 'lower-back']],
  biceps: ['Biceps', 'Armen', ['biceps', 'brachialis']],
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
  biceps: ['Biceps', 'Voorkant van je bovenarm. Buigt je arm, handpalm omhoog.', ['Biceps Curl', 'Incline Dumbbell Curl', 'Preacher Curl'], ['Lat Pulldown', 'Seated Row', 'Close Grip Pulldown']],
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
export const regionOf = (id) => Object.keys(REGIONS).find((r) => REGIONS[r][2].includes(id));
const TORSO = [[0, 48], [11, 52], [12, 69], [24, 78], [41, 85], [46, 100], [41, 122], [37, 145], [32, 168], [33, 184], [38, 206], [40, 232], [38, 262], [32, 293], [28, 312], [30, 335], [29, 354], [23, 380], [19, 398], [21, 408], [29, 417], [25, 422], [12, 421], [9, 410], [10, 392], [9, 366], [8, 342], [10, 315], [7, 285], [3, 250], [0, 226]];
const ARM = [[38, 85], [51, 87], [59, 98], [62, 118], [65, 140], [70, 158], [75, 178], [77, 198], [82, 207], [86, 221], [84, 235], [78, 239], [73, 229], [71, 212], [68, 201], [61, 181], [55, 160], [50, 140], [45, 122], [38, 108]];
const ARMS = new Set([ARM]); // deze vormen worden bij de vrouw anders versmald
const arm = (points) => { ARMS.add(points); return points; };
const DELT_IN = arm([[39, 86], [47, 87.500], [50.500, 98], [50, 110.500], [47, 109], [42, 99]]);
const DELT_OUT = arm([[49, 88], [54, 90], [58, 98], [60, 113], [55, 118.500], [52, 112], [52.500, 98]]);
const FORE = arm([[57, 161], [63, 160], [69, 160], [74, 179], [76, 196], [70, 199], [63, 181]]);

const FRONT = [
  ['trap-up', [[12, 69], [24, 78.500], [37, 84], [22, 85.500], [10, 81]]],
  ['chest-up', [[2, 89], [20, 88], [36, 91], [40, 99], [22, 99], [2, 101]]],
  ['chest-mid', [[2, 103], [22, 101], [40.500, 101.500], [40.500, 111], [22, 113], [2, 113]]],
  ['chest-low', [[2, 115.500], [22, 115.500], [39, 114], [36, 121], [26, 126.500], [12, 127], [2, 123]]],
  ['obliques', [[20, 132], [33, 126], [36, 143], [31.500, 166], [32, 182], [34, 196], [25, 200], [20, 186], [20, 160]]],
  ['abs-up', [[1.500, 131], [13, 130], [17, 139], [17, 164], [1.500, 165]]],
  ['abs-low', [[1.500, 168], [17, 167], [16, 186], [10, 206], [1.500, 217]]],
  ['quad-out', [[34, 206], [39, 232], [37, 262], [31, 290], [28, 286], [30.500, 262], [31.500, 236], [30, 216]]],
  ['quad-mid', [[26, 217], [29, 236], [28, 262], [24.500, 284], [20.500, 270], [18, 250], [19.500, 232]]],
  ['quad-in', [[15.500, 250], [18, 268], [23, 288], [24, 300], [18, 298], [14, 284], [13.500, 266]]],
  ['adductors', [[3, 228], [19, 221], [13, 242], [11, 268], [8, 280], [4, 252]]],
  ['tibialis', [[20, 321], [28, 334], [28, 353], [22, 378], [17.500, 390], [16.500, 362], [17, 338]]],
  ['gastro', [[12, 325], [15, 338], [14.500, 360], [12.500, 371], [10, 346]]],
  ['delt-front', DELT_IN], ['delt-side', DELT_OUT],
  ['biceps', arm([[49, 115], [55, 122], [60, 120], [62, 134], [61.500, 147], [58, 154], [54, 146], [50, 132]])],
  ['brachialis', arm([[63.500, 130], [65.500, 140], [67.500, 153], [61, 157.500], [64, 146]])],
  ['fore-in', FORE],
];
const BACK = [
  ['trap-up', [[1.500, 62], [10, 66], [13, 72], [26, 80], [39, 86], [24, 93], [1.500, 96]]],
  ['trap-mid', [[1.500, 98.500], [23, 96], [19, 108], [15, 118], [1.500, 120]]],
  ['trap-low', [[1.500, 122.500], [13, 121], [7.500, 135], [1.500, 147]]],
  ['lat-up', [[25, 100], [36, 95], [42, 108], [40, 122], [37.500, 129], [14, 129], [19, 114]]],
  ['lat-low', [[13, 132], [37, 132], [35, 146], [31, 161], [18, 158], [7, 149]]],
  ['lower-back', [[1.500, 153], [9, 157], [20, 164], [31, 168], [31, 183], [18, 187], [1.500, 194]]],
  ['glute-med', [[8, 194], [20, 190], [32, 192], [38, 208], [25, 202]]],
  ['glute-max', [[1.500, 199], [12, 198], [25, 205], [38, 212], [37, 224], [26, 232], [10, 232], [1.500, 223]]],
  ['ham-in', [[4, 238], [19, 238], [20.500, 262], [19, 288], [12, 300], [7, 282]]],
  ['ham-out', [[22, 238], [37, 233], [38, 249], [35, 270], [30, 296], [25, 302], [22, 286], [23, 262]]],
  ['gastro', [[11, 319], [19, 314], [28, 324], [30, 341], [25, 353], [19, 349], [13, 353], [8, 342]]],
  ['soleus', [[13, 356], [19, 352.500], [25, 356], [23, 372], [18, 388], [14, 374]]],
  ['delt-rear', DELT_IN], ['delt-side', DELT_OUT],
  ['tri-long', arm([[49, 115], [54, 121], [57, 136], [58.500, 153], [54.500, 148], [50, 132]])],
  ['tri-side', arm([[56, 122.500], [61, 119], [64, 138], [67, 153], [61, 156], [59.500, 136]])],
  ['fore-out', FORE],
];const HEAD = [[0, 9], [13, 14], [17, 30], [15, 46], [8, 58], [0, 62]];
const HAIR = {
  m: { front: [[0, 6], [14, 10], [19, 24], [18, 34], [15, 26], [8, 20], [0, 21]], back: [[0, 6], [14, 10], [19, 24], [18, 38], [12, 50], [0, 52]] },
  f: { front: [[0, 6], [14, 10], [20, 28], [19, 42], [15, 30], [8, 20], [0, 15]], back: [[0, 6], [14, 10], [20, 28], [21, 52], [17, 72], [8, 80], [0, 82]] },
};
const FOLDS = [[147, 15], [184, 14]]; // lijntjes over de buik

// De vrouw heeft smallere schouders en taille, bredere heupen en slankere armen en benen.
const SHAPE = [[60, 0.850], [78, 0.880], [120, 0.840], [168, 0.800], [206, 1.050], [240, 1.030], [300, 0.930], [360, 0.900], [430, 0.880]];
function slim(points) {
  if (ARMS.has(points)) {
    return points.map(([d, y]) => { const mid = 48 + Math.max(0, y - 90) * 0.210; return [mid - 7 + (d - mid) * 0.800, y]; });
  }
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
const mirror = (points) => points.map(([d, y]) => [-d, y]);
// Vorm die over het midden doorloopt, zoals hoofd en romp
const whole = (points) => curve([...points, ...mirror(points).reverse().filter(([d]) => d !== 0)]);
const both = (points) => curve(points) + curve(mirror(points));

export const musclesOn = (side) => (side === 'back' ? BACK : FRONT).map(([id]) => id);

// mini: alleen een plaatje, zonder aantikbare spieren (voor het dashboard)
export function drawBody(sex, side, selected, mini = false) {
  const fit = sex === 'f' ? slim : (p) => p;
  const hair = `<path class="hair" d="${whole(HAIR[sex][side])}"/>`;
  const long = sex === 'f' && side === 'front' ? `<path class="hair" d="${whole(HAIR.f.back)}"/>` : '';
  const folds = side === 'front' ? `<path class="fold" d="${FOLDS.map(([y, w]) => `M${-w} ${y}H${w}`).join('')}"/>` : '';
  return `<svg class="body" viewBox="-100 0 200 428" ${mini ? 'aria-hidden="true"' : `role="group" aria-label="${sex === 'f' ? 'Vrouw' : 'Man'}, ${side === 'back' ? 'achterkant' : 'voorkant'}"`}>
    ${long}<path class="skin" d="${both(fit(ARM))}"/><path class="skin" d="${whole(fit(TORSO))}"/><path class="skin" d="${whole(HEAD)}"/>
    ${(side === 'back' ? BACK : FRONT).map(([id, points]) => `<path class="part${selected && regionOf(id) === regionOf(selected) ? ' near' : ''}"${mini ? '' : ` data-act="muscle" data-id="${id}" data-region="${regionOf(id)}" role="button" tabindex="0" aria-label="${MUSCLES[id][0]}" aria-pressed="${id === selected}"`} d="${both(fit(points))}"/>`).join('')}
    ${folds}${hair}</svg>`;
}
