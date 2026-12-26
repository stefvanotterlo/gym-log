// De receptenverzinner: ingrediënten, recepten met wisselende onderdelen, en het passend maken op kcal.
// Voedingswaarden en prijzen zijn afgeronde schattingen.

export const DIETS = {
  all: ['Ik eet alles', 4], nopork: ['Geen varkensvlees', 3], fish: ['Geen vlees, wel vis', 2],
  vega: ['Vegetarisch', 1], vegan: ['Veganistisch', 0],
};
// kind: 0 plantaardig, 1 vegetarisch, 2 vis, 3 vlees, 4 varkensvlees
export const FOOD_GROUPS = { p: 'Vlees, vis en vervangers', d: 'Zuivel en ei', c: 'Brood en granen', v: 'Groente', f: 'Fruit', x: 'Extra' };

// id: [naam, groep, kind, kcal per 100 g, eiwit per 100 g, euro per 100 g, { gram per stuk, stuk, stuks, toelichting }]
const RAW = {
  kip: ['Kipfilet', 'p', 3, 110, 23, 1.1], gehakt: ['Mager rundergehakt', 'p', 3, 165, 21, 1.2], biefstuk: ['Biefstuk', 'p', 3, 120, 22, 2.6],
  varken: ['Varkenshaas', 'p', 4, 110, 22, 1.5], ham: ['Ham', 'p', 4, 110, 19, 1.5],
  zalm: ['Zalm', 'p', 2, 200, 20, 2.6], kabeljauw: ['Kabeljauw', 'p', 2, 80, 18, 1.9], tonijn: ['Tonijn', 'p', 2, 110, 25, 1.3, { note: 'uit blik, uitgelekt' }],
  garnalen: ['Garnalen', 'p', 2, 80, 18, 2.2], tofu: ['Tofu', 'p', 0, 130, 14, 0.9],
  kikkererwten: ['Kikkererwten', 'p', 0, 120, 7, 0.25, { note: 'uit blik, uitgelekt' }], linzen: ['Linzen', 'p', 0, 95, 8, 0.35, { note: 'uit blik, uitgelekt' }],
  kidneybonen: ['Kidneybonen', 'p', 0, 110, 8, 0.25, { note: 'uit blik, uitgelekt' }],
  ei: ['Ei', 'd', 1, 140, 12.5, 0.6, { piece: 50, one: 'ei', many: 'eieren' }],
  kwark: ['Magere kwark', 'd', 1, 55, 9, 0.3], sojayoghurt: ['Sojayoghurt', 'd', 0, 50, 4, 0.25],
  melk: ['Halfvolle melk', 'd', 1, 46, 3.4, 0.12], sojadrink: ['Sojadrink', 'd', 0, 40, 3.3, 0.15],
  kaas: ['30+ kaas', 'd', 1, 290, 29, 1.2], feta: ['Feta', 'd', 1, 265, 16, 1.1], mozzarella: ['Mozzarella', 'd', 1, 250, 18, 0.9], huttenkase: ['Hüttenkäse', 'd', 1, 95, 12, 0.5],
  havermout: ['Havermout', 'c', 0, 370, 13, 0.15], brood: ['Volkorenbrood', 'c', 0, 235, 11, 0.25, { piece: 35, one: 'sneetje', many: 'sneetjes' }],
  wrap: ['Volkoren wrap', 'c', 0, 300, 9, 0.5, { piece: 60, one: 'wrap', many: 'wraps' }],
  rijst: ['Zilvervliesrijst', 'c', 0, 350, 8, 0.25, { note: 'droog gewogen' }], pasta: ['Volkoren pasta', 'c', 0, 350, 13, 0.25, { note: 'droog gewogen' }],
  noedels: ['Rijstnoedels', 'c', 0, 355, 7, 0.45, { note: 'droog gewogen' }], couscous: ['Couscous', 'c', 0, 355, 12, 0.3, { note: 'droog gewogen' }],
  quinoa: ['Quinoa', 'c', 0, 365, 14, 0.8, { note: 'droog gewogen' }], aardappel: ['Aardappelen', 'c', 0, 85, 2, 0.15], zoeteaardappel: ['Zoete aardappel', 'c', 0, 90, 1.6, 0.25],
  broccoli: ['Broccoli', 'v', 0, 33, 3, 0.35], spinazie: ['Spinazie', 'v', 0, 23, 2.5, 0.6], tomaat: ['Tomaat', 'v', 0, 20, 0.8, 0.35], paprika: ['Paprika', 'v', 0, 28, 1, 0.5],
  courgette: ['Courgette', 'v', 0, 19, 1.3, 0.3], champignons: ['Champignons', 'v', 0, 20, 2.5, 0.6], wortel: ['Wortel', 'v', 0, 36, 0.8, 0.15], ui: ['Ui', 'v', 0, 37, 1.2, 0.12],
  komkommer: ['Komkommer', 'v', 0, 13, 0.7, 0.25], sla: ['Sla', 'v', 0, 14, 1.3, 0.8], sperziebonen: ['Sperziebonen', 'v', 0, 30, 2, 0.4], bloemkool: ['Bloemkool', 'v', 0, 25, 2, 0.3],
  mais: ['Mais', 'v', 0, 85, 3, 0.35], tomatenblokjes: ['Tomatenblokjes', 'v', 0, 25, 1.2, 0.15, { note: 'uit blik' }],
  banaan: ['Banaan', 'f', 0, 90, 1.1, 0.2, { piece: 120, one: 'banaan', many: 'bananen' }], appel: ['Appel', 'f', 0, 55, 0.3, 0.25, { piece: 130, one: 'appel', many: 'appels' }],
  bessen: ['Blauwe bessen', 'f', 0, 50, 0.7, 1.2], aardbeien: ['Aardbeien', 'f', 0, 32, 0.7, 1],
  avocado: ['Avocado', 'x', 0, 190, 2, 0.9], noten: ['Ongezouten noten', 'x', 0, 640, 17, 1.5], pindakaas: ['Pindakaas', 'x', 0, 640, 23, 0.8], hummus: ['Hummus', 'x', 0, 280, 7, 0.9],
  kokosmelk: ['Lichte kokosmelk', 'x', 0, 75, 0.8, 0.35], olie: ['Olijfolie', 'x', 0, 900, 0, 1],
  // Deze staan achteraan: ze komen op de smaakpagina erbij zodra je iets niet lekker vindt.
  kalkoen: ['Kalkoenfilet', 'p', 3, 105, 24, 1.3], tempeh: ['Tempeh', 'p', 0, 175, 18, 1.3], wittebonen: ['Witte bonen', 'p', 0, 100, 7, 0.25, { note: 'uit blik, uitgelekt' }],
  skyr: ['Skyr', 'd', 1, 60, 10.5, 0.45], geitenkaas: ['Zachte geitenkaas', 'd', 1, 290, 18, 1.5],
  prei: ['Prei', 'v', 0, 30, 1.7, 0.3], aubergine: ['Aubergine', 'v', 0, 22, 1, 0.4], snijbonen: ['Snijbonen', 'v', 0, 30, 2, 0.5],
  spruitjes: ['Spruitjes', 'v', 0, 43, 3.5, 0.35], andijvie: ['Andijvie', 'v', 0, 17, 1.3, 0.35], boerenkool: ['Boerenkool', 'v', 0, 40, 3.5, 0.35],
  peer: ['Peer', 'f', 0, 57, 0.4, 0.3, { piece: 150, one: 'peer', many: 'peren' }], kiwi: ['Kiwi', 'f', 0, 60, 1, 0.5, { piece: 75, one: 'kiwi', many: "kiwi's" }],
  mango: ['Mango', 'f', 0, 62, 0.7, 0.6], frambozen: ['Frambozen', 'f', 0, 40, 1.2, 1.5],
  pitten: ['Zonnebloempitten', 'x', 0, 600, 22, 0.6], amandelpasta: ['Amandelpasta', 'x', 0, 630, 22, 1.8],
};

// Overal waar de linker kan, kan ook de rechter. Deze groenten alleen in warme maaltijden.
const ALSO = {
  kip: ['kalkoen'], tofu: ['tempeh'], kikkererwten: ['wittebonen'], kwark: ['skyr'], feta: ['geitenkaas'], appel: ['peer'],
  aardbeien: ['kiwi', 'mango', 'frambozen'], noten: ['pitten'], pindakaas: ['amandelpasta'],
};
const ALSO_WARM = { champignons: ['prei'], courgette: ['aubergine'], sperziebonen: ['snijbonen'], bloemkool: ['spruitjes'], spinazie: ['andijvie', 'boerenkool'] };
export const FOODS = Object.fromEntries(Object.entries(RAW).map(([id, [name, group, kind, kcal, protein, price, extra]]) =>
  [id, { id, name, group, kind, kcal, protein, price, ...extra }]));

// Deel van je kcal per dag
export const MEALS = { breakfast: ['Ontbijt', 0.25], lunch: ['Lunch', 0.3], dinner: ['Avondeten', 0.35], snack: ['Tussendoor', 0.1] };

// Onderdelen: 'ingrediënt:gram', of een letter met keuzes waaruit de app er één kiest.
const VEG = ['broccoli', 'paprika', 'sperziebonen', 'courgette'];
export const RECIPES = [
  { id: 'havermout', meal: 'breakfast', time: 8, name: 'Havermoutpap met {f} en {x}', find: 'havermout {f}',
    items: ['havermout:60', { m: ['melk:200', 'sojadrink:200'] }, { f: ['banaan:120', 'appel:130', 'bessen:80', 'aardbeien:120'] }, { x: ['noten:15', 'pindakaas:15'] }],
    also: 'kaneel', steps: ['Breng {m} met de havermout aan de kook.', 'Laat het 5 minuten zacht koken en blijf roeren.', 'Doe {f} en {x} erop, met wat kaneel.'] },
  { id: 'ontbijtbowl', meal: 'breakfast', time: 5, name: 'Ontbijtkom met {m} en {f}', find: 'ontbijt {m}',
    items: [{ m: ['kwark:250', 'sojayoghurt:250'] }, { f: ['banaan:120', 'appel:130', 'bessen:100', 'aardbeien:150'] }, 'havermout:40', 'noten:15'],
    also: 'kaneel', steps: ['Schep {m} in een kom.', 'Snijd het fruit klein.', 'Doe {f}, de havermout en de noten erop.'] },
  { id: 'roerei', meal: 'breakfast', time: 10, name: 'Roerei met {v} op brood', find: 'roerei {v}',
    items: ['ei:100', 'brood:70', { v: ['tomaat:100', 'spinazie:80', 'champignons:100'] }, 'olie:5'],
    also: 'peper en bieslook', steps: ['Bak {v} 3 minuten in de olie.', 'Klop de eieren los en giet ze erbij.', 'Roer op laag vuur tot het ei gestold is.', 'Schep het op het brood.'] },
  { id: 'pindabrood', meal: 'breakfast', time: 5, name: 'Brood met pindakaas en {f}', find: 'pindakaas {f}',
    items: ['brood:70', 'pindakaas:25', { f: ['banaan:120', 'appel:130', 'aardbeien:100'] }],
    steps: ['Rooster het brood als je dat lekker vindt.', 'Smeer de pindakaas erop.', 'Leg {f} er in plakjes op.'] },
  { id: 'tofuscramble', meal: 'breakfast', time: 12, name: 'Gekruide tofu met {v} op brood', find: 'tofu scramble',
    items: ['tofu:130', 'brood:70', { v: ['tomaat:100', 'spinazie:80', 'champignons:100', 'paprika:80'] }, 'olie:5'],
    also: 'kurkuma en peper', steps: ['Prak de tofu met een vork.', 'Bak de tofu 5 minuten in de olie met kurkuma en peper.', 'Doe {v} erbij en bak nog 3 minuten.', 'Schep het op het brood.'] },
  { id: 'bananenpannenkoek', meal: 'breakfast', time: 12, name: 'Bananenpannenkoekjes met {m}', find: 'bananenpannenkoek havermout',
    items: ['banaan:120', 'ei:100', 'havermout:30', 'olie:5', { m: ['kwark:100', 'sojayoghurt:100'] }],
    also: 'kaneel', steps: ['Prak de banaan en meng hem met de eieren en de havermout.', 'Bak kleine pannenkoekjes in de olie, 2 minuten per kant.', 'Serveer met {m}.'] },

  { id: 'wrap', meal: 'lunch', time: 12, name: 'Wrap met {p}, {v} en {x}', find: 'wrap {p}',
    items: ['wrap:120', { p: ['kip:100', 'tonijn:80', 'tofu:100', 'ei:100', 'kikkererwten:100', 'zalm:80'] }, 'sla:30', { v: ['tomaat:80', 'paprika:80', 'komkommer:80'] }, { x: ['avocado:50', 'hummus:40', 'huttenkase:60'] }],
    also: 'peper en citroen', steps: ['{prep}', 'Smeer of verdeel {x} over de wraps.', 'Doe de sla, {v} en {p} erop en rol de wraps op.'] },
  { id: 'couscous', meal: 'lunch', time: 15, name: 'Couscoussalade met {p} en {v}', find: 'couscous salade {p}',
    items: ['couscous:65', { p: ['kikkererwten:120', 'feta:60', 'kip:110', 'tonijn:100', 'garnalen:120'] }, { v: ['komkommer:120', 'paprika:100', 'courgette:120'] }, 'tomaat:100', 'olie:8'],
    also: 'munt, citroen en peper', steps: ['Giet kokend water op de couscous en laat 5 minuten staan.', '{prep}', 'Snijd {v} en de tomaat klein.', 'Meng alles met de olie en wat citroen.'] },
  { id: 'soep', meal: 'lunch', time: 25, name: 'Tomatensoep met {p} en brood', find: 'tomatensoep {p}',
    items: ['tomatenblokjes:300', { p: ['linzen:150', 'kikkererwten:130', 'kidneybonen:130', 'gehakt:90'] }, 'ui:50', 'wortel:80', 'brood:70', 'olie:5'],
    also: 'bouillon met weinig zout en basilicum', steps: ['Bak de ui en wortel 5 minuten in de olie.< Bak {p} meteen mee tot het helemaal gaar is.>', 'Doe de tomatenblokjes en 200 ml bouillon erbij en kook 10 minuten.', 'Doe ook {p} in de pan en warm alles goed door.', 'Eet het brood erbij.'] },
  { id: 'belegd', meal: 'lunch', time: 5, name: 'Brood met {p} en {v}', find: 'broodje {p}',
    items: ['brood:105', { p: ['huttenkase:120', 'kaas:50', 'ham:70', 'tonijn:80', 'hummus:60', 'mozzarella:60', 'pindakaas:30'] }, { v: ['tomaat:100', 'komkommer:100', 'paprika:80', 'wortel:80'] }],
    also: 'peper', steps: ['Beleg het brood met {p}.', 'Snijd {v} en leg het erop of eet het erbij.'] },
  { id: 'omelet', meal: 'lunch', time: 12, name: 'Omelet met {v} en {x}', find: 'omelet {v}',
    items: ['ei:150', { v: ['champignons:120', 'spinazie:100', 'paprika:100', 'courgette:120', 'tomaat:120'] }, { x: ['kaas:25', 'feta:30', 'mozzarella:30'] }, 'brood:70', 'olie:5'],
    also: 'peper en peterselie', steps: ['Bak {v} 4 minuten in de olie.', 'Klop de eieren los en giet ze erover.', 'Doe {x} erop en bak zacht tot het ei gestold is.', 'Eet het brood erbij.'] },
  { id: 'quinoa', meal: 'lunch', time: 20, name: 'Quinoasalade met {p} en avocado', find: 'quinoa salade {p}',
    items: ['quinoa:55', { p: ['kidneybonen:120', 'kip:110', 'garnalen:120', 'feta:50', 'ei:100', 'tofu:110'] }, 'avocado:50', { v: ['tomaat:100', 'komkommer:120', 'mais:60'] }, 'sla:40'],
    also: 'citroen en peper', steps: ['Kook de quinoa 15 minuten en laat hem uitlekken.', '{prep}', 'Snijd de avocado en {v}.', 'Meng alles met de sla en wat citroen.'] },

  { id: 'wok', meal: 'dinner', time: 20, name: 'Wok met {p}, {v} en {c}', find: 'wok {p}',
    items: [{ p: ['kip:130', 'biefstuk:130', 'varken:130', 'tofu:150', 'garnalen:150'] }, { v: VEG.map((v) => `${v}:200`) }, 'ui:50', { c: ['rijst:75', 'noedels:75'] }, 'olie:10'],
    also: 'sojasaus met weinig zout, gember en knoflook', steps: ['Kook {c} volgens de verpakking.', 'Bak {p} in de helft van de olie< tot het helemaal gaar is> en haal het uit de pan.', 'Bak {v} en de ui 5 minuten op hoog vuur met gember en knoflook.', 'Doe {p} terug met een scheutje sojasaus en eet het met {c}.'] },
  { id: 'pastasaus', meal: 'dinner', time: 25, name: 'Pasta met tomatensaus, {p} en {v}', find: 'pasta {p} tomatensaus',
    items: ['pasta:80', { p: ['gehakt:110', 'linzen:150', 'kip:120', 'tonijn:110', 'tofu:120'] }, 'tomatenblokjes:200', { v: ['courgette:150', 'champignons:150', 'paprika:120', 'spinazie:120'] }, 'ui:50', 'olie:8'],
    also: 'knoflook en Italiaanse kruiden', steps: ['Kook de pasta gaar.', 'Bak de ui en {p} in de olie.< Zorg dat {p} helemaal gaar is.>', 'Doe {v} erbij en bak 4 minuten mee.', 'Doe de tomatenblokjes en kruiden erbij en laat 10 minuten zacht koken.', 'Meng de saus met de pasta.'] },
  { id: 'oven', meal: 'dinner', time: 40, name: '{p} uit de oven met {c} en {v}', find: '{p} oven {v}',
    items: [{ p: ['zalm:125', 'kabeljauw:160', 'kip:140', 'varken:140'] }, { c: ['aardappel:300', 'zoeteaardappel:280'] }, { v: ['broccoli:200', 'sperziebonen:200', 'bloemkool:200', 'wortel:200'] }, 'olie:10'],
    also: 'citroen, peper en tijm', steps: ['Verwarm de oven voor op 200 graden.', 'Snijd {c} in blokjes, meng met de olie en bak 15 minuten in de oven.', 'Leg {p} erbij en bak nog 15 tot 20 minuten, tot het helemaal gaar is.', 'Kook {v} tot het gaar is, ongeveer 8 minuten, en eet alles met citroen en peper.'] },
  { id: 'curry', meal: 'dinner', time: 25, name: 'Kokoscurry met {p} en {v}', find: 'curry {p}',
    items: [{ p: ['kip:130', 'kikkererwten:150', 'tofu:150', 'garnalen:150', 'linzen:150'] }, 'kokosmelk:120', { v: ['spinazie:150', 'bloemkool:200', 'paprika:150', 'sperziebonen:150', 'broccoli:180'] }, 'ui:60', 'rijst:70', 'olie:5'],
    also: 'kerriepoeder, gember en knoflook', steps: ['Kook de rijst gaar.', 'Bak de ui met kerriepoeder, gember en knoflook 3 minuten in de olie.', 'Doe {p} erbij< en bak rondom bruin>.', 'Doe de kokosmelk en {v} erbij en laat 10 tot 12 minuten zacht koken, tot alles gaar is.', 'Eet de curry met de rijst.'] },
  { id: 'chili', meal: 'dinner', time: 30, name: 'Chili met {p} en rijst', find: 'chili {p}',
    items: [{ p: ['gehakt:110', 'kip:120', 'linzen:120', 'tofu:130'] }, 'kidneybonen:90', 'tomatenblokjes:200', 'paprika:100', 'mais:50', 'ui:50', 'rijst:55', 'olie:5'],
    also: 'komijn, paprikapoeder en chilipoeder', steps: ['Kook de rijst gaar.', 'Bak de ui en {p} in de olie met de kruiden.< Zorg dat {p} helemaal gaar is.>', 'Doe de paprika en tomatenblokjes erbij en kook 10 minuten.', 'Doe de kidneybonen en mais erbij en warm 5 minuten door.', 'Eet de chili met de rijst.'] },
  { id: 'shakshuka', meal: 'dinner', time: 25, name: 'Shakshuka met {x} en brood', find: 'shakshuka',
    items: ['ei:150', 'tomatenblokjes:300', 'paprika:120', 'ui:60', { x: ['feta:35', 'avocado:60', 'kikkererwten:80'] }, 'brood:70', 'olie:8'],
    also: 'komijn, paprikapoeder en knoflook', steps: ['Bak de ui en paprika 5 minuten in de olie met de kruiden.', 'Doe de tomatenblokjes erbij en laat 8 minuten zacht koken.', 'Maak kuiltjes, breek de eieren erin en leg een deksel op de pan tot het ei gestold is.', 'Doe {x} erop en eet het met het brood.'] },
  { id: 'ovenschotel', meal: 'dinner', time: 45, name: 'Ovenschotel met {c}, {v} en {x}', find: 'ovenschotel {v}',
    items: [{ c: ['aardappel:320', 'zoeteaardappel:300'] }, { v: ['courgette:200', 'broccoli:200', 'bloemkool:200', 'spinazie:200'] }, { p: ['gehakt:90', 'kikkererwten:120', 'ham:80', 'linzen:120', 'kip:110'] }, { x: ['mozzarella:50', 'feta:45', 'kaas:40'] }, 'ui:50', 'olie:5'],
    also: 'nootmuskaat en peper', steps: ['Verwarm de oven voor op 200 graden.', 'Snijd {c} in dunne plakken en kook ze 8 minuten.', 'Bak de ui en {p} in de olie.< Zorg dat {p} helemaal gaar is.> Bak {v} kort mee.', 'Leg alles in een ovenschaal, doe {x} erop en bak 20 minuten in de oven.'] },
  { id: 'hutspot', meal: 'dinner', time: 35, name: 'Hutspot met {p}', find: 'hutspot {p}',
    items: ['aardappel:320', 'wortel:200', 'ui:100', { p: ['gehakt:120', 'kip:130', 'varken:130', 'kidneybonen:150', 'tofu:140'] }, 'olie:10'],
    also: 'mosterd en peper', steps: ['Kook de aardappelen, wortel en ui 20 minuten.', 'Bak {p} in de olie tot het goed warm< en helemaal gaar> is.', 'Giet de groente af, bewaar wat kookvocht en stamp alles fijn.', 'Breng op smaak met mosterd en peper.'] },

  { id: 'kom', meal: 'snack', time: 3, name: 'Kommetje {m} met {f}', find: '{m} {f}',
    items: [{ m: ['kwark:200', 'sojayoghurt:200'] }, { f: ['banaan:120', 'appel:130', 'bessen:100', 'aardbeien:150'] }],
    steps: ['Schep {m} in een kommetje.', 'Snijd {f} klein en doe het erop.'] },
  { id: 'fruitnoot', meal: 'snack', time: 3, name: '{f} met {x}', find: 'gezonde snack {f}',
    items: [{ f: ['banaan:120', 'appel:130', 'aardbeien:150'] }, { x: ['pindakaas:15', 'noten:20'] }],
    steps: ['Snijd {f} in stukken.', 'Eet er {x} bij.'] },
  { id: 'dip', meal: 'snack', time: 5, name: '{v} met hummus', find: 'groente hummus',
    items: [{ v: ['wortel:150', 'komkommer:150', 'paprika:150'] }, 'hummus:45'],
    steps: ['Snijd {v} in reepjes.', 'Dip ze in de hummus.'] },
  { id: 'snackbrood', meal: 'snack', time: 3, name: 'Boterham met {p}', find: 'broodje {p}',
    items: ['brood:35', { p: ['kaas:25', 'huttenkase:80', 'hummus:30', 'pindakaas:15', 'ham:40'] }],
    steps: ['Beleg het brood met {p}.'] },
  { id: 'eisnack', meal: 'snack', time: 10, name: 'Gekookt ei met {v}', find: 'gekookt ei',
    items: ['ei:100', { v: ['tomaat:120', 'komkommer:120', 'paprika:100'] }],
    steps: ['Kook de eieren 8 minuten.', 'Eet {v} erbij.'] },
];

const split = (text) => { const [id, grams] = text.split(':'); return { id, grams: Number(grams) }; };
const lower = (id) => FOODS[id].name.toLowerCase();

// Alle versies van een recept: elke mogelijke keuze voor elke letter.
function versions(recipe) {
  let list = [{ pick: {}, items: [] }];
  for (const item of recipe.items) {
    const [slot, base] = typeof item === 'string' ? ['', [item]] : Object.entries(item)[0];
    const options = !slot ? base : base.flatMap((o) => {
      const [id, grams] = o.split(':');
      const more = [...(ALSO[id] || []), ...(recipe.meal === 'dinner' && ALSO_WARM[id] || [])];
      return [o, ...more.filter((m) => !base.includes(m)).map((m) => `${m}:${grams}`)];
    });
    list = list.flatMap((v) => options.map((o) => {
      const part = split(o);
      return { pick: slot ? { ...v.pick, [slot]: part.id } : v.pick, items: [...v.items, part] };
    }));
  }
  return list.map((v) => ({ ...v, recipe, key: [recipe.id, ...Object.values(v.pick)].join('-') }));
}
const ALL = RECIPES.flatMap(versions);

// Maakt de porties groter of kleiner tot de kcal klopt. Groente wordt nooit minder dan normaal.
function fit(version, kcal) {
  let best = null;
  for (let k = 0.5; k <= 2.4; k += 0.05) {
    let total = 0;
    const items = version.items.map(({ id, grams }) => {
      const food = FOODS[id];
      const unit = food.piece || 5;
      const factor = food.group === 'v' ? Math.min(1.5, Math.max(1, k)) : k;
      const g = Math.max(unit, Math.round((grams * factor) / unit) * unit);
      total += (g * food.kcal) / 100;
      return { id, grams: g };
    });
    if (!best || Math.abs(total - kcal) < Math.abs(best.kcal - kcal)) best = { items, kcal: total };
  }
  const sum = (field) => best.items.reduce((n, i) => n + (i.grams * FOODS[i.id][field]) / 100, 0);
  return { ...version, ...best, protein: sum('protein'), price: sum('price') };
}

const allowed = (version, { diet, taste }) => version.items.every(({ id }) => FOODS[id].kind <= DIETS[diet][1] && taste[id] !== -1);

// Alles wat past bij smaak, eetstijl en kcal. Bewaard zolang die gelijk blijven, want dit is het meeste rekenwerk.
const memory = new Map();
function suits(meal, food, dayKcal) {
  const key = JSON.stringify([meal, dayKcal, food.diet, food.taste]);
  if (!memory.has(key)) {
    if (memory.size > 12) memory.clear();
    const goal = dayKcal * MEALS[meal][1];
    memory.set(key, ALL.filter((v) => v.recipe.meal === meal && allowed(v, food)).map((v) => fit(v, goal))
      .filter((v) => Math.abs(v.kcal - goal) <= goal * 0.15));
  }
  return memory.get(key);
}
function draw(list, weight) {
  let left = Math.random() * list.reduce((n, x) => n + weight(x), 0);
  return list.find((x) => (left -= weight(x)) <= 0) || list[list.length - 1];
}

// Verzint een maaltijd. Wat je lekker vindt en wat genoeg eiwit geeft komt vaker terug;
// het vorige recept liever niet meteen weer.
function invent(meal, food, day, previous, maxPrice) {
  let list = suits(meal, food, day.kcal).filter((v) => v.price <= maxPrice + 0.001);
  const old = previous.split('-')[0];
  const fresh = list.filter((v) => v.recipe.id !== old);
  const changed = list.filter((v) => v.key !== previous);
  list = fresh.length ? fresh : changed.length ? changed : list;
  if (!list.length) return '';
  const liked = (v) => v.items.filter(({ id }) => food.taste[id] === 1).length;
  // Meestal iets met een ingrediënt dat je lekker vindt, soms iets anders voor de afwisseling.
  const favourites = list.filter(liked);
  if (favourites.length && Math.random() < 0.75) list = favourites;
  const enough = (v) => Math.min(1, v.protein / (day.protein * MEALS[meal][1])) ** 4;
  const score = (v) => 4 ** liked(v) * enough(v);
  const best = (id) => Math.max(...list.filter((v) => v.recipe.id === id).map(score));
  const id = draw([...new Set(list.map((v) => v.recipe.id))], best);
  return draw(list.filter((v) => v.recipe.id === id), score).key;
}

export const PERIODS = { day: ['Dag', 'per dag', 1], week: ['Week', 'per week', 7], month: ['Maand', 'per maand', 30.4] };
export const dayBudget = ({ budget, period }) => budget / PERIODS[period][2];

const cheapest = (meal, food, kcal) => suits(meal, food, kcal).reduce((n, v) => Math.min(n, v.price), Infinity);
const priceOf = (meal, key, food, kcal) => suits(meal, food, kcal).find((v) => v.key === key)?.price ?? null;

// Wat het goedkoopste dagmenu kost dat bij je past (maaltijden zonder enkel recept tellen niet mee).
export const minimum = (food, day) => Object.keys(MEALS).reduce((n, meal) => {
  const price = cheapest(meal, food, day.kcal);
  return n + (Number.isFinite(price) ? price : 0);
}, 0);

// Verzint een hele dag binnen het budget. Elke maaltijd krijgt minstens het goedkoopste bedrag
// en een deel van wat er over is; het avondeten kiest eerst.
export function inventDay(food, day, menu) {
  let spare = dayBudget(food) - minimum(food, day);
  const next = {};
  for (const [meal, part] of [['dinner', 0.5], ['lunch', 0.6], ['breakfast', 0.6], ['snack', 1]]) {
    const low = cheapest(meal, food, day.kcal);
    next[meal] = spare < -0.001 || !Number.isFinite(low) ? '' : invent(meal, food, day, menu?.[meal] || '', low + spare * part);
    if (next[meal]) spare -= priceOf(meal, next[meal], food, day.kcal) - low;
  }
  return next;
}

// Eén maaltijd vervangen, met het geld dat de andere maaltijden overlaten.
export function inventOne(meal, food, day, menu) {
  const others = Object.keys(MEALS).filter((m) => m !== meal && menu[m])
    .reduce((n, m) => n + (priceOf(m, menu[m], food, day.kcal) || 0), 0);
  return invent(meal, food, day, menu[meal] || '', dayBudget(food) - others);
}

// Past het menu nog? Vervangt alleen wat niet meer kan; lukt dat niet binnen het budget, dan de hele dag.
export function repairDay(food, day, menu) {
  const total = (m) => Object.keys(MEALS).reduce((n, meal) => n + (m[meal] ? priceOf(meal, m[meal], food, day.kcal) || 0 : 0), 0);
  const possible = Object.keys(MEALS).filter((meal) => Number.isFinite(cheapest(meal, food, day.kcal)));
  const next = Object.fromEntries(Object.keys(MEALS).map((meal) => [meal, menu[meal] && priceOf(meal, menu[meal], food, day.kcal) !== null ? menu[meal] : '']));
  for (const meal of possible) if (!next[meal]) next[meal] = inventOne(meal, food, day, next);
  return total(next) <= dayBudget(food) + 0.005 && possible.every((meal) => next[meal]) ? next : inventDay(food, day, menu);
}

// Hoe je het gekozen ingrediënt klaarmaakt.
const COOKED = ['tonijn', 'ham'];
const isRaw = (id) => FOODS[id].kind >= 2 && !COOKED.includes(id);
function prepare(id) {
  if (isRaw(id)) return `Bak ${lower(id)} in een pan tot het helemaal gaar is.`;
  if (id === 'ei') return 'Kook de eieren 8 minuten en snijd ze in plakjes.';
  if (id === 'tofu' || id === 'tempeh') return `Snijd ${lower(id)} in blokjes en bak ze 5 minuten.`;
  if (id === 'feta' || id === 'geitenkaas') return `Verkruimel ${lower(id)}.`;
  if (id === 'tonijn') return 'Laat de tonijn uitlekken.';
  return `Spoel ${lower(id)} af en laat uitlekken.`;
}

// Het uitgewerkte recept bij een sleutel, of null als het niet meer past bij je smaak of kcal.
export function cook(meal, key, food, dayKcal) {
  const v = suits(meal, food, dayKcal).find((x) => x.key === key);
  if (!v) return null;
  // Tekst tussen < en > hoort alleen bij iets dat rauw is.
  const fill = (text) => text.replace(/<([^>]*)>/g, (_, part) => (isRaw(v.pick.p) ? part : ''))
    .replace('{prep}', () => prepare(v.pick.p)).replace(/\{(\w)\}/g, (_, slot) => lower(v.pick[slot]));
  const upper = (text) => text[0].toUpperCase() + text.slice(1);
  return {
    ...v, title: upper(fill(v.recipe.name)), steps: v.recipe.steps.map((s) => upper(fill(s))),
    time: v.recipe.time, also: v.recipe.also || '', search: fill(v.recipe.find),
  };
}

export const isRecipe = (meal, key) => ALL.some((v) => v.key === key && v.recipe.meal === meal);

export function amount({ id, grams }) {
  const f = FOODS[id];
  if (f.piece) { const n = grams / f.piece; return `${n} ${n === 1 ? f.one : f.many} (${grams} g)`; }
  if (id === 'olie') return `${grams} g (${grams <= 5 ? 'halve' : (grams / 10).toLocaleString('nl-NL')} eetlepel)`;
  return `${grams} ${['melk', 'sojadrink', 'kokosmelk'].includes(id) ? 'ml' : 'g'}`;
}

// Alle ingrediënten van een paar recepten bij elkaar opgeteld, voor een aantal dagen.
export function groceries(recipes, days) {
  const grams = {};
  for (const r of recipes) for (const i of r.items) grams[i.id] = (grams[i.id] || 0) + i.grams * days;
  return Object.entries(grams).map(([id, g]) => ({ id, grams: g, price: (g * FOODS[id].price) / 100 }));
}
export function shopAmount({ id, grams }) {
  const f = FOODS[id];
  if (f.piece) { const n = Math.ceil(grams / f.piece); return `${n} ${n === 1 ? f.one : f.many}`; }
  if (id === 'olie') { const n = Math.ceil(grams / 10); return `${n} ${n === 1 ? 'eetlepel' : 'eetlepels'}`; }
  const [small, big] = ['melk', 'sojadrink', 'kokosmelk'].includes(id) ? ['ml', 'liter'] : ['g', 'kg'];
  return grams >= 1000 ? `${(grams / 1000).toLocaleString('nl-NL', { maximumFractionDigits: 2 })} ${big}` : `${grams} ${small}`;
}

// Alleen de naam van het gerecht gaat mee in de link, nooit je eigen gegevens.
export const sites = (search) => [
  ['Jumbo', `https://www.jumbo.com/recepten/zoeken?searchTerms=${encodeURIComponent(search)}`],
  ['24Kitchen', `https://www.24kitchen.nl/recepten/zoeken?q=${encodeURIComponent(search)}`],
  ['Voedingscentrum', 'https://www.voedingscentrum.nl/nl/gezonde-recepten.aspx'],
];
