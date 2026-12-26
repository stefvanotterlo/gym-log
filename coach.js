// Uitleg per oefening, vervangende oefeningen en de schemamaker.

// naam: [zo doe je het, let op], stappen gescheiden door |
const HOW = {
  'Leg Press': ['Zet je voeten op heupbreedte midden op de plaat.|Laat de plaat rustig zakken tot je knieën ongeveer 90 graden gebogen zijn.|Duw terug met je hele voet.', 'Houd je onderrug en billen tegen het kussen.|Strek je knieën niet helemaal door.'],
  'Leg Extension': ['Zet je knieën gelijk met het draaipunt en het kussen net boven je voeten.|Strek je benen rustig tot ze bijna recht zijn.|Laat langzaam zakken.', 'Zwaai het gewicht niet omhoog.|Blijf met je rug tegen de leuning.'],
  'Leg Curl': ['Ga op je buik liggen met je knieën net over de rand.|Trek je hielen rustig naar je billen.|Laat langzaam terug zakken.', 'Houd je heupen op het kussen.|Laat het gewicht niet vallen.'],
  'Seated Leg Curl': ['Zet je knieën gelijk met het draaipunt en maak de bovenbeensteun vast.|Trek je hielen naar beneden en naar achteren.|Ga langzaam terug tot je benen bijna recht zijn.', 'Blijf met je rug tegen de leuning.|Maak de hele beweging, niet alleen het midden.'],
  'Hack Squat': ['Zet je schouders onder de kussens en je voeten op schouderbreedte.|Zak rustig tot je bovenbenen ongeveer gelijk met de plaat zijn.|Duw omhoog met je hele voet.', 'Laat je knieën niet naar binnen vallen.|Houd je rug tegen het kussen.'],
  'Smith Machine Squat': ['Leg de stang op je bovenrug, niet op je nek. Zet je voeten iets naar voren.|Zak rustig alsof je op een stoel gaat zitten.|Duw omhoog met je hele voet.', 'Houd je rug recht en je hielen op de grond.|Stel de veiligheidsstoppen in voordat je begint.'],
  'Calf Raise': ['Zet de voorkant van je voeten op de rand.|Laat je hielen zakken tot je rek voelt.|Duw jezelf zo hoog mogelijk en wacht 1 tel.', 'Veer niet op en neer.|Houd je knieën bijna gestrekt.'],
  'Hip Thrust': ['Steun met je bovenrug op de bank en leg de stang met een kussen op je heupen.|Duw je heupen omhoog tot je lichaam recht is.|Knijp je billen 1 tel samen en zak rustig.', 'Maak je onderrug bovenaan niet hol.|Houd je kin iets ingetrokken.'],
  'Hip Abduction': ['Ga rechtop zitten met de kussens tegen de buitenkant van je knieën.|Duw je knieën rustig naar buiten.|Ga langzaam terug.', 'Zwaai niet met je bovenlichaam.|Laat de gewichten niet op elkaar klappen.'],
  'Hip Adduction': ['Ga rechtop zitten met de kussens tegen de binnenkant van je knieën.|Duw je knieën rustig naar elkaar toe.|Ga langzaam terug tot je lichte rek voelt.', 'Zet de beginstand niet te wijd.|Laat je benen niet terugschieten.'],
  'Romanian Deadlift': ['Sta rechtop met het gewicht voor je bovenbenen en je knieën licht gebogen.|Duw je heupen naar achteren en laat het gewicht langs je benen zakken.|Kom omhoog zodra je rek in je achterbenen voelt.', 'Houd je rug recht, ook onderaan.|Houd het gewicht dicht bij je benen.'],
  'Bulgarian Split Squat': ['Leg één voet achter je op een bank en zet de andere ruim naar voren.|Zak recht naar beneden tot je voorste bovenbeen bijna vlak is.|Duw omhoog met je voorste voet. Doe daarna je andere been.', 'Laat je voorste knie niet naar binnen vallen.|Begin zonder gewicht tot je stabiel staat.'],
  'Glute Kickback': ['Maak de band vast om je enkel en houd het apparaat vast.|Duw je been rustig naar achteren.|Knijp je bil 1 tel samen en ga langzaam terug. Doe daarna je andere been.', 'Maak je onderrug niet hol.|Zwaai niet met je been.'],
  'Seated Calf Raise': ['Zet de voorkant van je voeten op de rand en het kussen op je bovenbenen.|Laat je hielen zakken tot je rek voelt.|Duw je hielen zo hoog mogelijk en wacht 1 tel.', 'Veer niet op en neer.|Maak de hele beweging.'],
  'Tibialis Raise': ['Leun met je rug tegen een muur en zet je voeten een stap naar voren.|Trek je tenen zo ver mogelijk omhoog.|Laat ze langzaam zakken.', 'Houd je knieën gestrekt.|Sta je te makkelijk, zet je voeten dan verder van de muur.'],
  'Chest Press': ['Stel de stoel zo in dat de handgrepen op borsthoogte zijn.|Trek je schouders naar achteren en duw rustig naar voren.|Ga langzaam terug tot je rek in je borst voelt.', 'Laat je schouders niet naar voren komen.|Blijf met je rug tegen de leuning.'],
  'Pec Fly': ['Stel de stoel zo in dat je handen op borsthoogte zijn.|Breng je armen met licht gebogen ellebogen naar elkaar toe.|Knijp je borst 1 tel samen en ga langzaam terug.', 'Ga niet verder naar achteren dan prettig voelt.|Buig en strek je ellebogen niet tijdens de beweging.'],
  'Incline Chest Press': ['Stel de stoel zo in dat de handgrepen bij je bovenborst zijn.|Duw rustig schuin omhoog.|Ga langzaam terug.', 'Trek je schouders niet op.|Houd je onderrug tegen de leuning.'],
  'Decline Chest Press': ['Stel de stoel zo in dat de handgrepen bij je onderborst zijn.|Duw rustig schuin naar beneden.|Ga langzaam terug.', 'Laat je schouders niet naar voren komen.|Strek je ellebogen niet met een klap.'],
  'Cable Crossover': ['Zet de katrollen hoog en doe een stap naar voren.|Breng je handen met licht gebogen ellebogen voor je lichaam bij elkaar.|Ga langzaam terug tot je rek in je borst voelt.', 'Zwaai niet met je lichaam.|Houd je ellebogen steeds even ver gebogen.'],
  'Low To High Cable Fly': ['Zet de katrollen laag en doe een stap naar voren.|Breng je handen schuin omhoog tot voor je bovenborst.|Ga langzaam terug.', 'Trek je schouders niet op.|Neem een licht gewicht, het is geen duwbeweging.'],
  'Lat Pulldown': ['Pak de stang iets breder dan je schouders en klem je bovenbenen vast.|Trek de stang rustig naar je bovenborst.|Laat langzaam omhoog tot je armen bijna gestrekt zijn.', 'Trek de stang niet achter je nek.|Leun niet ver naar achteren.'],
  'Close Grip Pulldown': ['Pak de smalle greep en klem je bovenbenen vast.|Trek je ellebogen langs je lichaam naar beneden.|Laat langzaam omhoog tot je rek voelt.', 'Trek met je rug, niet alleen met je armen.|Zwaai niet naar achteren.'],
  'Seated Row': ['Ga rechtop zitten met licht gebogen knieën.|Trek de greep naar je buik en knijp je schouderbladen samen.|Ga langzaam terug tot je armen gestrekt zijn.', 'Houd je rug recht.|Zwaai niet met je bovenlichaam.'],
  'T-Bar Row': ['Buig vanuit je heupen naar voren met een rechte rug.|Trek het gewicht naar je buik.|Laat het langzaam zakken.', 'Maak je rug niet bol.|Kom niet steeds verder omhoog tijdens de set.'],
  'Chest Supported Row': ['Leg je borst tegen het kussen en pak de handgrepen.|Trek je ellebogen naar achteren en knijp je schouderbladen samen.|Laat langzaam zakken.', 'Houd je borst op het kussen.|Trek je schouders niet op naar je oren.'],
  'Back Extension': ['Zet het kussen net onder je heupen, zodat je vrij kunt buigen.|Zak rustig naar voren met een rechte rug.|Kom omhoog tot je lichaam recht is.', 'Ga bovenaan niet verder dan recht.|Kom niet met een zwaai omhoog.'],
  Pullover: ['Stel de stoel zo in dat je schouders gelijk zijn met het draaipunt.|Trek de stang in een boog naar beneden.|Ga langzaam terug tot je rek in je rug voelt.', 'Maak je onderrug niet hol.|Ga niet verder naar achteren dan prettig voelt.'],
  'Straight Arm Pulldown': ['Sta een stap van de kabel en houd je armen bijna gestrekt.|Trek de stang in een boog naar je bovenbenen.|Ga langzaam terug tot schouderhoogte of iets hoger.', 'Buig je ellebogen niet verder tijdens de beweging.|Zwaai niet met je lichaam.'],
  Shrug: ['Sta rechtop met het gewicht naast je lichaam.|Trek je schouders recht omhoog.|Wacht 1 tel en laat langzaam zakken.', 'Draai niet met je schouders.|Houd je armen gestrekt.'],
  'Shoulder Press': ['Stel de stoel zo in dat de handgrepen op schouderhoogte zijn.|Duw rustig omhoog tot je armen bijna gestrekt zijn.|Laat langzaam zakken tot schouderhoogte.', 'Maak je onderrug niet hol.|Trek je schouders niet op naar je oren.'],
  'Lateral Raise': ['Begin met je armen naast je lichaam.|Breng je armen zijwaarts omhoog tot schouderhoogte.|Laat ze langzaam zakken.', 'Ga niet hoger dan je schouders.|Zwaait het gewicht, neem dan minder.'],
  'Rear Delt Fly': ['Ga met je borst tegen het kussen zitten en pak de handgrepen op schouderhoogte.|Breng je armen wijd naar achteren.|Ga langzaam terug.', 'Trek je schouders niet op.|Neem een licht gewicht en ga rustig.'],
  'Face Pull': ['Zet de kabel op ooghoogte en pak het touw met twee handen.|Trek het touw naar je gezicht met je ellebogen wijd.|Ga langzaam terug.', 'Leun niet naar achteren.|Houd je ellebogen hoog.'],
  'Cable Front Raise': ['Zet de kabel laag en sta met je rug naar het apparaat.|Breng je bijna gestrekte arm naar voren tot schouderhoogte.|Laat langzaam zakken.', 'Ga niet hoger dan je schouders.|Zwaai niet met je lichaam.'],
  'Biceps Curl': ['Houd je ellebogen naast je lichaam en je handpalmen omhoog.|Buig je armen rustig zo ver mogelijk.|Laat langzaam zakken tot je armen bijna gestrekt zijn.', 'Beweeg je ellebogen niet naar voren.|Zwaai niet met je rug.'],
  'Preacher Curl': ['Leg je bovenarmen plat op het kussen.|Buig je armen rustig omhoog.|Laat langzaam zakken tot je armen bijna gestrekt zijn.', 'Laat het gewicht onderaan niet vallen.|Houd je bovenarmen op het kussen.'],
  'Hammer Curl': ['Houd de gewichten vast met je duimen omhoog.|Buig je armen terwijl je ellebogen naast je lichaam blijven.|Laat langzaam zakken.', 'Draai je polsen niet.|Zwaai niet met je lichaam.'],
  'Incline Dumbbell Curl': ['Zet de bank schuin en laat je armen recht naar beneden hangen.|Buig je armen rustig omhoog.|Laat langzaam zakken tot je rek voelt.', 'Houd je ellebogen stil.|Neem minder gewicht dan bij een gewone curl.'],
  'Triceps Pushdown': ['Sta rechtop met je ellebogen naast je lichaam.|Duw de stang naar beneden tot je armen gestrekt zijn.|Ga langzaam terug tot je onderarmen vlak zijn.', 'Beweeg alleen je onderarmen.|Leun niet met je gewicht op de stang.'],
  'Triceps Extension': ['Leg je bovenarmen op het kussen en pak de handgrepen.|Strek je armen rustig.|Ga langzaam terug.', 'Houd je ellebogen op hun plek.|Laat het gewicht niet terugschieten.'],
  'Overhead Triceps Extension': ['Houd het gewicht met twee handen boven je hoofd.|Laat het achter je hoofd zakken door je ellebogen te buigen.|Strek je armen weer omhoog.', 'Houd je ellebogen dicht bij je hoofd.|Maak je onderrug niet hol.'],
  'Wrist Curl': ['Leg je onderarmen op een bank met je handpalmen omhoog.|Buig alleen je polsen omhoog.|Laat langzaam zakken.', 'Neem een licht gewicht.|Houd je onderarmen op de bank.'],
  'Reverse Wrist Curl': ['Leg je onderarmen op een bank met je handpalmen omlaag.|Trek je handen rustig omhoog.|Laat langzaam zakken.', 'Neem een heel licht gewicht.|Houd je onderarmen op de bank.'],
  'Abdominal Crunch': ['Ga zitten en pak de handgrepen vast.|Rol je bovenlichaam naar je heupen terwijl je uitademt.|Ga langzaam terug.', 'Trek niet met je armen.|Buig vanuit je buik, niet vanuit je heupen.'],
  'Cable Crunch': ['Kniel voor de kabel en houd het touw naast je hoofd.|Rol je borst naar je heupen terwijl je uitademt.|Kom langzaam terug.', 'Ga niet op je hielen zitten.|Trek niet met je armen.'],
  'Hanging Leg Raise': ['Hang aan een stang met gestrekte armen.|Trek je knieën omhoog en kantel je heupen iets naar voren.|Laat langzaam zakken.', 'Zwaai niet heen en weer.|Is het te zwaar, steun dan op je onderarmen in een rek.'],
  'Torso Rotation': ['Ga rechtop zitten en houd je heupen stil.|Draai je bovenlichaam rustig opzij.|Ga langzaam terug. Doe daarna de andere kant.', 'Draai niet verder dan prettig voelt.|Neem geen zwaar gewicht.'],
  'Cable Woodchopper': ['Zet de kabel hoog en sta er zijwaarts naast.|Trek de greep schuin omlaag naar je andere heup.|Ga langzaam terug. Doe daarna de andere kant.', 'Draai vanuit je romp, niet alleen met je armen.|Laat je achterste voet meedraaien.'],
};
export function howTo(name) {
  const text = HOW[name];
  return text ? { steps: text[0].split('|'), care: text[1].split('|') } : null;
}

// Oefeningen in één rij kunnen elkaar vervangen. Daarna per oefening wat er ook nog op lijkt.
const FAMILIES = [
  ['Chest Press', 'Incline Chest Press', 'Decline Chest Press'], ['Pec Fly', 'Cable Crossover', 'Low To High Cable Fly'],
  ['Leg Press', 'Hack Squat', 'Smith Machine Squat', 'Bulgarian Split Squat'], ['Leg Curl', 'Seated Leg Curl', 'Romanian Deadlift'],
  ['Calf Raise', 'Seated Calf Raise'], ['Hip Thrust', 'Glute Kickback'],
  ['Lat Pulldown', 'Close Grip Pulldown', 'Straight Arm Pulldown', 'Pullover'], ['Seated Row', 'Chest Supported Row', 'T-Bar Row'],
  ['Rear Delt Fly', 'Face Pull'], ['Biceps Curl', 'Preacher Curl', 'Hammer Curl', 'Incline Dumbbell Curl'],
  ['Triceps Pushdown', 'Triceps Extension', 'Overhead Triceps Extension'],
  ['Abdominal Crunch', 'Cable Crunch', 'Hanging Leg Raise'], ['Torso Rotation', 'Cable Woodchopper'],
];
const ALSO = {
  'Chest Press': ['Pec Fly'], 'Incline Chest Press': ['Low To High Cable Fly'], 'Decline Chest Press': ['Cable Crossover'],
  'Pec Fly': ['Chest Press'], 'Cable Crossover': ['Decline Chest Press'], 'Low To High Cable Fly': ['Incline Chest Press'],
  'Leg Press': ['Leg Extension'], 'Hack Squat': ['Leg Extension'], 'Leg Extension': ['Leg Press', 'Hack Squat', 'Smith Machine Squat'],
  'Hip Thrust': ['Bulgarian Split Squat', 'Romanian Deadlift'], 'Glute Kickback': ['Bulgarian Split Squat'],
  'Hip Abduction': ['Glute Kickback', 'Bulgarian Split Squat'], 'Hip Adduction': ['Bulgarian Split Squat', 'Leg Press'],
  'Back Extension': ['Romanian Deadlift'], 'Romanian Deadlift': ['Back Extension'], Shrug: ['Face Pull'],
  'Shoulder Press': ['Incline Chest Press', 'Cable Front Raise', 'Lateral Raise'], 'Lateral Raise': ['Shoulder Press'],
  'Cable Front Raise': ['Shoulder Press', 'Incline Chest Press'], 'Rear Delt Fly': ['Chest Supported Row'], 'Face Pull': ['Chest Supported Row'],
  'Wrist Curl': ['Hammer Curl'], 'Reverse Wrist Curl': ['Hammer Curl'],
};
export const alternatives = (name) => [...new Set([...(FAMILIES.find((f) => f.includes(name)) || []), ...(ALSO[name] || [])])].filter((n) => n !== name);

/* ---------- Schemamaker ---------- */

export const AIMS = { muscle: 'Meer spieren', strength: 'Sterker', fit: 'Fit en afvallen' };
export const LEVELS = { start: 'Beginner', more: 'Gevorderd' };
export const MAX_DAYS = 6;

// Belangrijkste oefening eerst: een beginner doet de eerste 5 of 6, een gevorderde alles.
const DAYS = {
  'Full Body A': ['Leg Press', 'Chest Press', 'Seated Row', 'Shoulder Press', 'Leg Curl', 'Abdominal Crunch', 'Biceps Curl'],
  'Full Body B': ['Smith Machine Squat', 'Lat Pulldown', 'Incline Chest Press', 'Seated Leg Curl', 'Lateral Raise', 'Torso Rotation', 'Triceps Pushdown'],
  'Full Body C': ['Leg Extension', 'Romanian Deadlift', 'Pec Fly', 'Chest Supported Row', 'Triceps Pushdown', 'Biceps Curl', 'Calf Raise'],
  Push: ['Chest Press', 'Shoulder Press', 'Incline Chest Press', 'Lateral Raise', 'Triceps Pushdown', 'Pec Fly', 'Overhead Triceps Extension'],
  Pull: ['Lat Pulldown', 'Seated Row', 'Rear Delt Fly', 'Biceps Curl', 'Back Extension', 'Chest Supported Row', 'Hammer Curl'],
  Legs: ['Leg Press', 'Seated Leg Curl', 'Leg Extension', 'Hip Thrust', 'Calf Raise', 'Abdominal Crunch', 'Hip Abduction'],
  'Upper A': ['Chest Press', 'Seated Row', 'Shoulder Press', 'Lat Pulldown', 'Triceps Pushdown', 'Biceps Curl', 'Face Pull'],
  'Lower A': ['Leg Press', 'Leg Curl', 'Leg Extension', 'Calf Raise', 'Abdominal Crunch', 'Hip Abduction', 'Hip Adduction'],
  'Upper B': ['Lat Pulldown', 'Incline Chest Press', 'Chest Supported Row', 'Lateral Raise', 'Pec Fly', 'Hammer Curl', 'Overhead Triceps Extension'],
  'Lower B': ['Smith Machine Squat', 'Romanian Deadlift', 'Hip Thrust', 'Seated Calf Raise', 'Torso Rotation', 'Leg Extension', 'Seated Leg Curl'],
};
const split = (n, level) => [
  ['Full Body A'], ['Full Body A', 'Full Body B'],
  level === 'start' ? ['Full Body A', 'Full Body B', 'Full Body C'] : ['Push', 'Pull', 'Legs'],
  ['Upper A', 'Lower A', 'Upper B', 'Lower B'], ['Push', 'Pull', 'Legs', 'Upper A', 'Lower B'],
  ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'],
][n - 1];

// Oefeningen met meer gewrichten tegelijk: zwaarder en met minder reps.
const BIG = ['Leg Press', 'Hack Squat', 'Smith Machine Squat', 'Bulgarian Split Squat', 'Romanian Deadlift', 'Hip Thrust', 'Chest Press', 'Incline Chest Press', 'Decline Chest Press',
  'Lat Pulldown', 'Close Grip Pulldown', 'Seated Row', 'T-Bar Row', 'Chest Supported Row', 'Shoulder Press'];
const AMOUNT = { // [sets, reps] voor grote en voor kleine oefeningen
  muscle: { start: [[3, 10], [3, 12]], more: [[4, 8], [3, 12]] },
  strength: { start: [[3, 8], [3, 10]], more: [[4, 5], [3, 10]] },
  fit: { start: [[3, 12], [2, 15]], more: [[3, 12], [3, 15]] },
};
export function amountFor(name, aim, level) {
  const [sets, reps] = AMOUNT[aim][level][BIG.includes(name) ? 0 : 1];
  return { sets, reps };
}

// Geeft de schema's en welk schema (plaats in de lijst) op elke gekozen weekdag komt.
export function makeWeek({ level, days }) {
  const names = split(days.length, level);
  const unique = [...new Set(names)];
  return {
    routines: unique.map((name) => ({ name, items: DAYS[name].slice(0, level === 'more' ? 7 : name.startsWith('Full') ? 6 : 5) })),
    plan: Array.from({ length: 7 }, (_, d) => (days.includes(d) ? unique.indexOf(names[days.indexOf(d)]) : -1)),
  };
}
