/**
 * Notvorrat-Rechner: Datenmodell und Rendering (läuft beim Build UND im Browser).
 * Mengen: BBK-Ratgeber (10 Tage) + BLE-Vorratstabelle, skaliert nach Haushalt, Tagen und Level.
 * Amazon: nur verifizierte /dp/ASIN-Links (RECHNER_ASIN, Produkte aus src/data/products.ts). Alltagsware
 * (Lebensmittel, Hygiene, Batterien …) bekommt bewusst KEINEN Amazon-Link: Supermarkt oder Drogerie genügt.
 */
import { amazonAsinUrl, AFFILIATE } from '../data/site';

/** Rechner-Position -> verifizierte ASIN (gleiche Produkte wie in den Kaufberatungen). */
export const RECHNER_ASIN: Record<string, string> = {
  'w-brauch': 'B00XW06RNE', // Hünersdorff Wasserkanister STANDARD 22 L mit Hahn
  'w-filter': 'B071Y4F3JD', // Sawyer Mini
  'h-eimer': 'B00UB2T1IE', // BranQ Campingtoilette 22 l
  'g-decke': 'B0D81DLGXY', // PURAHELP Rettungsdecke, 10 Stück
  'l-stirn': 'B09NQL4S1L', // Black Diamond Spot 400
  's-pb': 'B0DSZKKJTK', // Anker Zolo 20.000 mAh 45 W
  's-ps': 'B0CYLP7M8P', // Jackery Explorer 240 v2 (256 Wh, LiFePO4); RIVER-2-ASIN fuehrt seit 12/2026 auf RIVER 2 Max
  's-ps2': 'B0DFPW2Y2C', // EcoFlow DELTA 3 Plus (1.024 Wh)
  'i-radio': 'B0FLQ1B7GG', // ROCAM Kurbelradio DAB+/UKW
  'k-gas': 'B09KNQL782', // Campingaz Camp Bistro 3
  'k-kartusche': 'B00DYVUOYY', // IMEX Gaskartuschen MSF-1a, 4er-Pack
  'k-dose': 'B000W9KPD6', // WMF Dosenöffner
  'wo-decke': 'B07K5DTGLP', // Gipfelsport Winter-Mumienschlafsack
  'wo-thermo': 'B08ML7D3YJ', // SNOOZY Wärmflasche 2 L
  'si-co': 'B00Y8DOSXA', // Ei Electronics Ei208D
  'si-multi': 'B079ZXQ6RH', // Leatherman Wingman
  'd-usb': 'B09SBDYJVC', // Samsung T7 Shield 2 TB
};

export type Level = 1 | 2 | 3;
export const LEVELS: { id: Level; name: string; short: string; days: number; desc: string }[] = [
  { id: 1, name: '72 Stunden', short: 'Basis', days: 3, desc: 'Das Minimum: überbrückt 3 Tage (EU-Empfehlung) – Wasser, Essen, Licht, Radio, Hausapotheke.' },
  { id: 2, name: 'Fortgeschritten', short: 'BBK 10 Tage', days: 10, desc: 'Der BBK-Standard: 10 Tage Vorrat plus Notfallrucksack, Kochen ohne Strom und Wasseraufbereitung.' },
  { id: 3, name: 'Prepper', short: '14+ Tage', days: 14, desc: 'Für längere Ausfälle: Redundanz, Powerstation mit Solar, Funk, Langzeitnahrung und Selbsthilfe.' },
];

export interface State { A: number; K: number; B: number; H: number; C: number; D: number; lv: Level }
export const DEFAULT_STATE: State = { A: 2, K: 1, B: 0, H: 0, C: 0, D: 10, lv: 2 };

export const CATS: { id: string; name: string; icon: string; blurb: string }[] = [
  { id: 'wasser', name: 'Wasser', icon: 'droplets', blurb: 'BBK: 2 Liter pro Person und Tag (1,5 L trinken, 0,5 L kochen).' },
  { id: 'essen', name: 'Lebensmittel (BBK/BLE)', icon: 'wheat', blurb: 'Haltbar ohne Kühlung, ohne oder mit wenig Kochen. Rund 2.200 kcal pro Erwachsenem und Tag.' },
  { id: 'baby', name: 'Baby', icon: 'baby', blurb: 'Säuglinge brauchen eigene Vorräte. Sprechen Sie Nahrung und Medikamente mit der Kinderärztin oder dem Kinderarzt ab.' },
  { id: 'hygiene', name: 'Hygiene & Sanitär', icon: 'hand-heart', blurb: 'Wenn kein Wasser fließt, geht es um Händewaschen, Müll und eine Notfall-Toilette.' },
  { id: 'gesundheit', name: 'Hausapotheke & Erste Hilfe', icon: 'heart-pulse', blurb: 'Verbandkasten nach DIN 13157, Fieber, Durchfall, Dauermedikamente.' },
  { id: 'licht', name: 'Licht', icon: 'flashlight', blurb: 'Stirnlampen statt Kerzen: Hände frei, kein Brandrisiko.' },
  { id: 'strom', name: 'Strom & Energie', icon: 'battery-charging', blurb: 'Handy, Router und Licht am Laufen halten. Balkonkraftwerke liefern bei Netzausfall keinen Strom.' },
  { id: 'info', name: 'Radio & Kommunikation', icon: 'radio', blurb: 'Radio (DAB+/UKW), Warn-Apps und ein Plan, wenn das Netz ausfällt.' },
  { id: 'kochen', name: 'Kochen & Küche', icon: 'flame', blurb: 'Kochen ohne Strom – nur im Freien oder mit guter Belüftung.' },
  { id: 'wohnen', name: 'Wärme & Wohnung', icon: 'house', blurb: 'Gasheizung, Öl und Wärmepumpe brauchen Strom. Wärme und Schutz ohne Heizung.' },
  { id: 'sicherheit', name: 'Sicherheit & Werkzeug', icon: 'shield-check', blurb: 'Brandschutz, CO-Melder, Werkzeug.' },
  { id: 'dokumente', name: 'Dokumente & Bargeld', icon: 'file-lock-2', blurb: 'Kopien, Bargeld in kleinen Scheinen und ein Daten-Backup.' },
  { id: 'rucksack', name: 'Notfallrucksack', icon: 'backpack', blurb: 'Wenn Sie die Wohnung in 10 Minuten verlassen müssen.' },
  { id: 'kinder', name: 'Kinder', icon: 'users', blurb: 'Beschäftigung und eigene Ausrüstung.' },
  { id: 'tiere', name: 'Haustiere', icon: 'paw-print', blurb: 'Futter, Wasser, Transportbox und Papiere.' },
  { id: 'aufgaben', name: 'Aufgaben ohne Einkauf', icon: 'list-checks', blurb: 'Nichts zu kaufen, aber wichtig: kostenlos und in einem Nachmittag erledigt.' },
];

interface Ctx extends State { P: number; F: number; T: number }
export interface Item {
  id: string; cat: string; lv: Level; name: string;
  u?: [string, string];               // Einheit (Singular, Plural)
  q: (x: Ctx) => number;               // benötigte Anzahl (vor Aufrunden)
  note?: string; query?: string; href?: string; hrefLabel?: string;
  kg?: number; l?: number;             // Gewicht und Liter je Einheit (für die Zusammenfassung)
  eur?: boolean;                       // Menge ist ein Eurobetrag
  fixed?: number;                      // feste Menge
  show?: (x: Ctx) => boolean;
}
const c = Math.ceil;
const per = (x: Ctx) => x.P;
function food(id: string, name: string, kgPerPerson10: number, packKg: number, u: [string, string], query: string, note?: string): Item {
  return { id, cat: 'essen', lv: 1, name, u, q: (x) => (x.F * x.D / 10) * kgPerPerson10 / packKg, kg: packKg, note, query };
}
const one = (id: string, cat: string, lv: Level, name: string, query: string, note?: string, extra: Partial<Item> = {}): Item =>
  ({ id, cat, lv, name, u: ['Stück', 'Stück'], q: () => 1, query, note, ...extra });
const task = (id: string, lv: Level, name: string, note: string, href?: string, hrefLabel?: string): Item =>
  ({ id, cat: 'aufgaben', lv, name, q: () => 1, note, href, hrefLabel, fixed: 1 });

export const ITEMS: Item[] = [
  // ───────── Wasser
  { id: 'w-fl', cat: 'wasser', lv: 1, name: 'Mineralwasser still, 1,5-Liter-Flaschen', u: ['Flasche', 'Flaschen'], q: (x) => (x.P * 2 * x.D) / 1.5, l: 1.5, kg: 1.5, query: 'Mineralwasser still 1,5 L 6er Kasten', note: 'Trinken (1,5 L) und Kochen (0,5 L) pro Person und Tag. Ein Kasten hat 6 Flaschen.' },
  { id: 'w-tier', cat: 'wasser', lv: 1, name: 'Zusätzliches Wasser für Haustiere', u: ['Flasche', 'Flaschen'], q: (x) => (x.H * 1 + x.C * 0.25) * x.D / 1.5, l: 1.5, kg: 1.5, show: (x) => x.H + x.C > 0, query: 'Mineralwasser still 1,5 L 6er Kasten', note: 'Richtwert: Hund etwa 1 Liter, Katze etwa 0,25 Liter pro Tag.' },
  { id: 'w-brauch', cat: 'wasser', lv: 2, name: 'Brauchwasser (Hände, Geschirr, Toilette): Kanister mit Hahn, 20 Liter', u: ['Kanister', 'Kanister'], q: (x) => (x.P * 1 * x.D) / 20, l: 20, kg: 20, query: 'Wasserkanister 20 L lebensmittelecht mit Hahn', note: 'Rechnung: 1 Liter pro Person und Tag zusätzlich. Mieter: Badewanne vor einem angekündigten Ausfall füllen.' },
  { id: 'w-filter', cat: 'wasser', lv: 2, name: 'Wasserfilter (Hohlfaser, 0,1 µm)', u: ['Filter', 'Filter'], q: (x) => Math.max(1, x.P / 2), query: 'Wasserfilter Outdoor Sawyer Katadyn', note: 'Entfernt Bakterien und Parasiten. Viren: zusätzlich abkochen oder Chlordioxid.' },
  { id: 'w-tabs', cat: 'wasser', lv: 2, name: 'Wasserentkeimungs-Tabletten (Chlordioxid)', u: ['Packung', 'Packungen'], q: () => 1, query: 'Micropur Classic Wasserentkeimung Tabletten', note: 'Als Reserve für verunreinigtes Wasser.' },
  { id: 'w-datrex', cat: 'wasser', lv: 3, name: 'Notfall-Trinkwasser im Beutel, 125 ml (5 Jahre haltbar)', u: ['Beutel', 'Beutel'], q: (x) => x.P * 6, l: 0.125, kg: 0.13, query: 'Notfall Trinkwasser Beutel 125 ml 5 Jahre haltbar', note: 'Für Rucksack und Auto. Kein Ersatz für den Hauptvorrat.' },
  { id: 'w-fass', cat: 'wasser', lv: 3, name: 'Reserve: Faltkanister, 10 Liter', u: ['Kanister', 'Kanister'], q: (x) => Math.max(2, x.P / 2), l: 10, kg: 10, query: 'Faltkanister Wasser 10 Liter lebensmittelecht', note: 'Zum Befüllen bei einer Warnung, etwa vor einem Wasserausfall.' },
  // ───────── Lebensmittel (BLE-Vorratstabelle: Menge pro Person und 10 Tage)
  food('f-nudeln', 'Nudeln, 500 g', 1.0, 0.5, ['Packung', 'Packungen'], 'Nudeln 500g Vorratspackung'),
  food('f-reis', 'Reis, 500 g (Parboiled oder Vollkorn)', 0.8, 0.5, ['Packung', 'Packungen'], 'Reis 500g Parboiled'),
  food('f-haferfl', 'Haferflocken, 500 g', 0.5, 0.5, ['Packung', 'Packungen'], 'Haferflocken 500g'),
  food('f-knaecke', 'Knäckebrot, 250 g', 0.5, 0.25, ['Packung', 'Packungen'], 'Knäckebrot 250g Vollkorn', 'Alternativ: Vollkornbrot in der Dose oder Zwieback.'),
  food('f-zwieback', 'Dosenbrot oder Zwieback, 500 g', 0.5, 0.5, ['Packung', 'Packungen'], 'Vollkornbrot Dose haltbar 500g'),
  food('f-gemuese', 'Gemüsekonserven (Mais, Erbsen, Möhren, Rotkohl), 400 g', 2.0, 0.4, ['Dose', 'Dosen'], 'Gemüsekonserven Mais Erbsen Möhren 400g'),
  food('f-huelsen', 'Hülsenfrüchte (Linsen, Bohnen, Kichererbsen), Dose 400 g', 1.0, 0.4, ['Dose', 'Dosen'], 'Kichererbsen Kidneybohnen Dose 400g'),
  food('f-tomaten', 'Tomaten, stückig oder passiert, 500 g', 1.0, 0.5, ['Packung', 'Packungen'], 'Tomaten passiert 500g'),
  food('f-obst', 'Obstkonserven (Pfirsiche, Ananas, Birnen), 400 g', 1.2, 0.4, ['Dose', 'Dosen'], 'Obstkonserven Pfirsiche Birnen 400g'),
  food('f-trocken', 'Trockenobst (Aprikosen, Datteln, Rosinen), 500 g', 0.5, 0.5, ['Packung', 'Packungen'], 'Trockenobst Mix 500g'),
  food('f-nuesse', 'Nussmischung ungesalzen, 500 g', 0.4, 0.5, ['Packung', 'Packungen'], 'Nussmischung ungesalzen 500g'),
  food('f-apfelmus', 'Apfelmus im Glas, 700 g', 0.4, 0.7, ['Glas', 'Gläser'], 'Apfelmus Glas 700g'),
  food('f-hmilch', 'H-Milch, 1 Liter', 1.5, 1.0, ['Packung', 'Packungen'], 'H-Milch 1L 1,5% Vorrat', 'Alternativ: Hafer- oder Sojadrink (H-haltbar).'),
  food('f-kaese', 'Hartkäse oder Schmelzkäse in der Dose, 200 g', 0.5, 0.2, ['Stück', 'Stück'], 'Schmelzkäse Dose haltbar'),
  food('f-milchpulver', 'Milchpulver oder Kondensmilch', 0.5, 0.5, ['Packung', 'Packungen'], 'Milchpulver 500g Vollmilchpulver'),
  food('f-fisch', 'Fischkonserven (Thunfisch, Makrele, Sardinen), 150 g', 0.5, 0.15, ['Dose', 'Dosen'], 'Thunfisch Dose 150g Makrele Sardinen'),
  food('f-fleisch', 'Fleischkonserven oder Würstchen im Glas', 0.4, 0.4, ['Dose', 'Dosen'], 'Würstchen im Glas Fleischkonserve 400g'),
  food('f-wurst', 'Dauerwurst (Salami, Cabanossi)', 0.3, 0.2, ['Packung', 'Packungen'], 'Salami Dauerwurst ungekühlt'),
  food('f-oel', 'Speiseöl (Raps- oder Sonnenblumenöl), 1 Liter', 0.2, 1.0, ['Flasche', 'Flaschen'], 'Rapsöl 1L'),
  food('f-erdnuss', 'Erdnussbutter, 340 g', 0.13, 0.34, ['Glas', 'Gläser'], 'Erdnussbutter Glas'),
  { id: 'f-salz', cat: 'essen', lv: 1, name: 'Salz, Zucker, Gewürze (Grundset)', u: ['Set', 'Sets'], q: () => 1, query: 'Gewürzset Salz Pfeffer Zucker', note: 'Aldi, Lidl oder Rewe-Eigenmarken reichen völlig.' },
  { id: 'f-honig', cat: 'essen', lv: 1, name: 'Honig oder Marmelade im Glas', u: ['Glas', 'Gläser'], q: (x) => Math.max(1, x.F * x.D / 20), query: 'Honig Glas 500g', kg: 0.5 },
  { id: 'f-bruehe', cat: 'essen', lv: 1, name: 'Instant-Brühe (Pulver oder Würfel)', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.F * x.D / 30), query: 'Gemüsebrühe Pulver Instant' },
  { id: 'f-kaffee', cat: 'essen', lv: 1, name: 'Kaffee, Tee, Kakao (Genussmittel für die Moral)', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.A * x.D / 15), query: 'Instantkaffee Teebeutel Vorrat' },
  { id: 'f-schoko', cat: 'essen', lv: 1, name: 'Schokolade, Kekse, Müsliriegel', u: ['Packung', 'Packungen'], q: (x) => x.P * x.D / 6, query: 'Müsliriegel Multipack Schokolade Vorrat', note: 'Schnelle Energie und Trost, besonders für Kinder.' },
  { id: 'f-fertig', cat: 'essen', lv: 2, name: 'Fertiggerichte (Eintopf, Ravioli, Linsensuppe), Dose 800 g', u: ['Dose', 'Dosen'], q: (x) => x.F * x.D / 6, kg: 0.8, query: 'Linseneintopf Dose 800g Ravioli', note: 'Ohne Kochen essbar (kalt oder warm). Spart Gas und Zeit.' },
  { id: 'f-vitamin', cat: 'essen', lv: 2, name: 'Multivitamin- und Mineralstoff-Brausetabletten', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.P / 2), query: 'Multivitamin Brausetabletten Magnesium', note: 'Ergänzung bei einseitiger Ernährung; nicht als Ersatz für Essen.' },
  { id: 'f-notration', cat: 'essen', lv: 2, name: 'Notration 3.600 kcal (z. B. Datrex) für den Rucksack', u: ['Packung', 'Packungen'], q: (x) => x.A + x.K, query: 'Datrex Notration 3600 kcal', note: 'Leicht, lange haltbar, ohne Zubereitung. Ein Tag pro Person.' },
  { id: 'f-gefroren', cat: 'essen', lv: 3, name: 'Gefriergetrocknete Mahlzeiten (Outdoor/Langzeit)', u: ['Beutel', 'Beutel'], q: (x) => x.F * x.D / 3, query: 'Gefriergetrocknete Mahlzeiten Outdoor Trek n Eat', note: 'Laut Hersteller oft 10 bis 25 Jahre haltbar; zur Zubereitung genügt heißes Wasser.' },
  { id: 'f-langzeit', cat: 'essen', lv: 3, name: 'Langzeitlebensmittel in Eimern (Reis, Linsen, Haferflocken)', u: ['Eimer', 'Eimer'], q: (x) => Math.max(1, x.F * x.D / 14), query: 'Lagereimer Lebensmittel Langzeit 10 Liter Deckel', note: 'Mit Lagereimern (Lebensmittelqualität) und Sauerstoffabsorbern lagern.' },
  { id: 'f-vakuum', cat: 'essen', lv: 3, name: 'Vakuumierer mit Beuteln und Sauerstoffabsorbern', u: ['Set', 'Sets'], q: () => 1, query: 'Vakuumierer Beutel Sauerstoffabsorber Lebensmittel' },
  // ───────── Baby
  { id: 'b-milch', cat: 'baby', lv: 1, name: 'Anfangsnahrung (Pre), 500 g', u: ['Packung', 'Packungen'], q: (x) => (x.B * x.D * 0.1) / 0.5, show: (x) => x.B > 0, kg: 0.5, query: 'Anfangsnahrung Pre 500g', note: 'Richtwert: etwa 100 g Pulver pro Baby und Tag. Das nutzen Sie ohnehin auf.' },
  { id: 'b-brei', cat: 'baby', lv: 1, name: 'Babybrei oder Gläschen (ab Beikostalter)', u: ['Stück', 'Stück'], q: (x) => x.B * x.D / 2, show: (x) => x.B > 0, query: 'Babybrei Gläschen Obst Gemüse', note: 'Nur, wenn Ihr Kind schon Beikost isst.' },
  { id: 'b-wind', cat: 'baby', lv: 1, name: 'Windeln', u: ['Stück', 'Stück'], q: (x) => x.B * x.D * 6, show: (x) => x.B > 0, query: 'Windeln Größe Vorrat Pampers Dada', note: 'Etwa 6 pro Tag. Größe mit Reserve für ein Wachstum wählen.' },
  { id: 'b-tuecher', cat: 'baby', lv: 1, name: 'Feuchttücher für Babys, 56er-Packung', u: ['Packung', 'Packungen'], q: (x) => x.B * x.D * 4 / 56, show: (x) => x.B > 0, query: 'Feuchttücher Baby 56 Stück' },
  { id: 'b-flasche', cat: 'baby', lv: 1, name: 'Fläschchen mit Sauger, Reinigung und Sterilisation', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'Babyflasche Sterilisierlösung Milton', note: 'Ohne Strom: Abkochen oder Sterilisierlösung.' },
  { id: 'b-creme', cat: 'baby', lv: 1, name: 'Wundschutzcreme', u: ['Tube', 'Tuben'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'Wundschutzcreme Baby' },
  { id: 'b-thermo', cat: 'baby', lv: 2, name: 'Thermosflasche für warmes Wasser (Babynahrung zubereiten)', u: ['Stück', 'Stück'], q: () => 1, show: (x) => x.B > 0, query: 'Thermoskanne 1 L Edelstahl', note: 'Wasser vorher abkochen und in die Thermoskanne füllen.' },
  // ───────── Hygiene
  { id: 'h-klo', cat: 'hygiene', lv: 1, name: 'Toilettenpapier', u: ['Rolle', 'Rollen'], q: (x) => x.P * x.D * 0.3, query: 'Toilettenpapier 8 Rollen' },
  { id: 'h-tuecher', cat: 'hygiene', lv: 1, name: 'Feuchttücher (Hände und Körper), 80er-Packung', u: ['Packung', 'Packungen'], q: (x) => x.P * x.D / 8, query: 'Feuchttücher 80 Stück Erfrischungstücher', note: 'Für die Körperpflege ohne fließendes Wasser.' },
  { id: 'h-seife', cat: 'hygiene', lv: 1, name: 'Seife (Stück oder Flüssigseife)', u: ['Stück', 'Stück'], q: (x) => Math.max(1, x.P / 2), query: 'Flüssigseife Nachfüllpack' },
  { id: 'h-desinf', cat: 'hygiene', lv: 1, name: 'Handdesinfektionsmittel, 500 ml', u: ['Flasche', 'Flaschen'], q: (x) => Math.max(1, x.P / 4), query: 'Handdesinfektionsmittel 500ml' },
  { id: 'h-zahn', cat: 'hygiene', lv: 1, name: 'Zahnpasta und Zahnbürsten (Reserve)', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.P / 2), query: 'Zahnpasta Zahnbürste Reiseset' },
  { id: 'h-damen', cat: 'hygiene', lv: 1, name: 'Binden oder Tampons', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.A * x.D / 12), query: 'Binden Tampons Packung', note: 'Menge nach Bedarf anpassen.' },
  { id: 'h-muell', cat: 'hygiene', lv: 1, name: 'Müllbeutel 35–60 Liter (reißfest)', u: ['Rolle', 'Rollen'], q: (x) => Math.max(1, x.P * x.D / 40), query: 'Müllbeutel 60 Liter reißfest' },
  { id: 'h-notklo', cat: 'hygiene', lv: 1, name: 'Notfall-Toilettenbeutel mit Gel', u: ['Beutel', 'Beutel'], q: (x) => x.P * x.D * 2, query: 'Notfall Toilettenbeutel Gel Camping WC Beutel', note: 'Etwa 2 pro Person und Tag; sie passen auf jede Schüssel oder einen Eimer.' },
  { id: 'h-eimer', cat: 'hygiene', lv: 2, name: 'Eimer mit Deckel oder Campingtoilette', u: ['Stück', 'Stück'], q: () => 1, query: 'Campingtoilette Eimer WC mit Deckel' },
  { id: 'h-handsch', cat: 'hygiene', lv: 2, name: 'Einmalhandschuhe (Nitril), 100 Stück', u: ['Packung', 'Packungen'], q: () => 1, query: 'Einmalhandschuhe Nitril 100 Stück' },
  { id: 'h-reiniger', cat: 'hygiene', lv: 2, name: 'Flächendesinfektion und Spülmittel', u: ['Set', 'Sets'], q: () => 1, query: 'Flächendesinfektion Spülmittel Set' },
  { id: 'h-waschmittel', cat: 'hygiene', lv: 3, name: 'Reisewaschmittel und Wäscheleine', u: ['Set', 'Sets'], q: () => 1, query: 'Reisewaschmittel Wäscheleine Camping' },
  { id: 'h-schuessel', cat: 'hygiene', lv: 3, name: 'Faltschüssel zum Waschen', u: ['Stück', 'Stück'], q: () => 1, query: 'Faltschüssel Waschschüssel Camping' },
  // ───────── Hausapotheke & Erste Hilfe
  { id: 'g-kasten', cat: 'gesundheit', lv: 1, name: 'Verbandkasten nach DIN 13157', u: ['Stück', 'Stück'], q: () => 1, query: 'Verbandkasten DIN 13157', note: 'Inhalt und Ablaufdaten jährlich prüfen.' },
  { id: 'g-thermo', cat: 'gesundheit', lv: 1, name: 'Fieberthermometer (digital)', u: ['Stück', 'Stück'], q: () => 1, query: 'Fieberthermometer digital' },
  { id: 'g-schmerz', cat: 'gesundheit', lv: 1, name: 'Schmerz- und Fiebermittel (Paracetamol/Ibuprofen)', u: ['Packung', 'Packungen'], q: () => 1, note: 'Aus der Apotheke, Dosierung nach Packungsbeilage. Für Kinder altersgerechte Zubereitungen.', query: undefined },
  { id: 'g-elektro', cat: 'gesundheit', lv: 1, name: 'Elektrolytpulver gegen Durchfall', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.P / 2), query: 'Elektrolyte Durchfall Pulver Apotheke' },
  { id: 'g-wunde', cat: 'gesundheit', lv: 1, name: 'Wunddesinfektion und Pflaster-Sortiment', u: ['Set', 'Sets'], q: () => 1, query: 'Wunddesinfektion Spray Pflaster Sortiment' },
  { id: 'g-decke', cat: 'gesundheit', lv: 1, name: 'Rettungsdecke (Gold/Silber)', u: ['Stück', 'Stück'], q: (x) => x.P, query: 'Rettungsdecke Gold Silber 5 Stück' },
  { id: 'g-medis', cat: 'gesundheit', lv: 1, name: 'Persönliche Dauermedikamente (14 Tage Reserve)', u: ['Vorrat', 'Vorrat'], q: () => 1, note: 'Sprechen Sie mit Ihrer Arztpraxis oder Apotheke über einen Vorrat. Nicht bei Amazon.', query: undefined },
  { id: 'g-ffp2', cat: 'gesundheit', lv: 2, name: 'FFP2-Masken, 10er-Pack', u: ['Packung', 'Packungen'], q: (x) => Math.max(1, x.P / 2), query: 'FFP2 Maske 10 Stück CE' },
  { id: 'g-auto', cat: 'gesundheit', lv: 2, name: 'Verbandkasten Auto (DIN 13164)', u: ['Stück', 'Stück'], q: () => 1, query: 'Verbandkasten Auto DIN 13164' },
  { id: 'g-zecke', cat: 'gesundheit', lv: 2, name: 'Zeckenkarte, Insektenschutz und Sonnencreme', u: ['Set', 'Sets'], q: () => 1, query: 'Zeckenzange Insektenschutz Sonnencreme LSF 50' },
  { id: 'g-aug', cat: 'gesundheit', lv: 2, name: 'Augenspülung und Brandgel', u: ['Set', 'Sets'], q: () => 1, query: 'Augenspülung Brandgel Erste Hilfe' },
  { id: 'g-kurs', cat: 'gesundheit', lv: 2, name: 'Erste-Hilfe-Handbuch (Papier)', u: ['Stück', 'Stück'], q: () => 1, query: 'Erste Hilfe Handbuch DRK Notfall', note: 'Papier funktioniert ohne Akku.' },
  { id: 'g-tourni', cat: 'gesundheit', lv: 3, name: 'Druckverband / Tourniquet und Quellverband', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.A / 2), query: 'Israeli Bandage Druckverband Erste Hilfe', note: 'Nur mit Schulung anwenden.' },
  { id: 'g-jod', cat: 'gesundheit', lv: 3, name: 'Kaliumiodid-Tabletten (nur auf behördliche Anordnung)', u: ['Packung', 'Packungen'], q: () => 1, note: 'Apotheke. Nur einnehmen, wenn die Behörden es nach einem kerntechnischen Unfall anordnen.', query: undefined },
  { id: 'g-nahtstr', cat: 'gesundheit', lv: 3, name: 'Wundnaht-Streifen, Verbandschere und Verbandmaterial (Reserve)', u: ['Set', 'Sets'], q: () => 1, query: 'Wundnahtstreifen Verbandschere Set' },
  // ───────── Licht
  { id: 'l-stirn', cat: 'licht', lv: 1, name: 'Stirnlampe (LED)', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, query: 'Stirnlampe LED Petzl Black Diamond Ledlenser', note: 'Hände frei beim Kochen, Treppensteigen und Erste Hilfe.' },
  { id: 'l-laterne', cat: 'licht', lv: 1, name: 'LED-Campinglaterne (Raumlicht)', u: ['Stück', 'Stück'], q: (x) => Math.max(1, x.P / 3), query: 'LED Campinglaterne batteriebetrieben' },
  { id: 'l-aa', cat: 'licht', lv: 1, name: 'AA-Batterien, 24er-Pack', u: ['Packung', 'Packungen'], q: (x) => x.P * x.D / 16, query: 'AA Batterien 24 Stück Alkaline' },
  { id: 'l-aaa', cat: 'licht', lv: 1, name: 'AAA-Batterien, 24er-Pack', u: ['Packung', 'Packungen'], q: () => 1, query: 'AAA Batterien 24 Stück Alkaline' },
  { id: 'l-streich', cat: 'licht', lv: 1, name: 'Sturmstreichhölzer oder Sturmfeuerzeug', u: ['Packung', 'Packungen'], q: () => 1, query: 'Sturmstreichhölzer Sturmfeuerzeug', note: 'Kerzen nur in sicheren Haltern. Stirnlampen sind sicherer.' },
  { id: 'l-akku', cat: 'licht', lv: 2, name: 'Wiederaufladbare Akkus AA (8er-Pack) mit Ladegerät', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.P / 4), query: 'Eneloop AA Akku 8er Ladegerät' },
  { id: 'l-kurbel', cat: 'licht', lv: 2, name: 'LED-Laterne mit Kurbel oder Solar', u: ['Stück', 'Stück'], q: (x) => Math.max(1, x.P / 4), query: 'LED Laterne Solar Kurbel Powerbank' },
  { id: 'l-knick', cat: 'licht', lv: 2, name: 'Knicklichter (Leuchtstäbe), 12er-Pack', u: ['Packung', 'Packungen'], q: () => 1, query: 'Knicklichter Leuchtstäbe 12 Stück', note: 'Gut für Kinder und Markierungen.' },
  { id: 'l-reserve', cat: 'licht', lv: 3, name: 'Reserve-Stirnlampen (zweite Lichtquelle)', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, query: 'Stirnlampe LED wiederaufladbar' },
  { id: 'l-solar', cat: 'licht', lv: 3, name: 'Solar-Lichterkette oder Solarleuchten (Garten/Balkon)', u: ['Stück', 'Stück'], q: () => 2, query: 'Solarleuchte LED Balkon Akku' },
  // ───────── Strom & Energie
  { id: 's-pb', cat: 'strom', lv: 1, name: 'Powerbank 20.000 mAh (USB-C PD)', u: ['Stück', 'Stück'], q: (x) => Math.max(1, (x.A + x.K) / 2), query: 'Powerbank 20000mAh USB-C PD Anker', note: 'Monatlich nachladen. Prüfen, dass Sie Kabel für Ihr Handy haben.' },
  { id: 's-kabel', cat: 'strom', lv: 1, name: 'Ladekabel-Set (USB-C, Lightning, Micro-USB)', u: ['Set', 'Sets'], q: () => 1, query: 'Ladekabel Set USB-C Lightning Micro-USB' },
  { id: 's-auto', cat: 'strom', lv: 2, name: '12-V-Ladeadapter fürs Auto (USB-C)', u: ['Stück', 'Stück'], q: () => 1, query: 'KFZ Ladegerät USB-C PD 12V' },
  { id: 's-ps', cat: 'strom', lv: 2, name: 'Powerstation (ca. 300 Wh, LiFePO4)', u: ['Stück', 'Stück'], q: () => 1, query: 'Powerstation 300Wh LiFePO4 EcoFlow Jackery Bluetti', note: 'Für Router, Laptop und Licht. Ein Balkonkraftwerk lädt sie nur über einen separaten Solareingang.' },
  { id: 's-usv', cat: 'strom', lv: 2, name: 'Mini-USV für den Router (12 V DC)', u: ['Stück', 'Stück'], q: () => 1, query: 'Mini USV Router 12V DC Unterbrechungsfreie', note: 'Hält Internet am Router für mehrere Stunden. Netz selbst kann ausfallen.' },
  { id: 's-ps2', cat: 'strom', lv: 3, name: 'Große Powerstation (ca. 1 kWh) für Kühlschrank oder Medizingeräte', u: ['Stück', 'Stück'], q: () => 1, query: 'Powerstation 1000Wh LiFePO4 Anker SOLIX EcoFlow', note: 'Netzunabhängig nur mit Solarpanel.' },
  { id: 's-solar', cat: 'strom', lv: 3, name: 'Faltbares Solarpanel (100–200 W)', u: ['Stück', 'Stück'], q: () => 1, query: 'Faltbares Solarpanel 200W Powerstation', note: 'Passender Stecker (MC4/XT60/DC) prüfen.' },
  { id: 's-gen', cat: 'strom', lv: 3, name: 'Inverter-Stromerzeuger (nur im Freien, mit Abstand zu Fenstern)', u: ['Stück', 'Stück'], q: () => 1, query: 'Inverter Stromerzeuger 2 kW leise', note: 'Kohlenmonoxid-Gefahr: niemals im Haus, Keller oder Garage. Kein Anschluss an den Hausanschluss ohne Elektrofachkraft und Umschalter.' },
  { id: 's-kanister', cat: 'strom', lv: 3, name: 'Benzinkanister (UN-geprüft, 5 L) für Generator und Auto', u: ['Kanister', 'Kanister'], q: () => 1, query: 'Benzinkanister 5 Liter UN Stahlblech', note: 'In der Wohnung nicht lagern. Garage oder Gartenhaus, Menge begrenzen.' },
  // ───────── Radio & Kommunikation
  { id: 'i-radio', cat: 'info', lv: 1, name: 'Kurbel- oder Batterieradio (DAB+ und UKW)', u: ['Stück', 'Stück'], q: () => 1, query: 'Kurbelradio DAB+ UKW Notfallradio', note: 'BBK: Ein Radio mit Batterien oder Kurbel gehört zur Grundausstattung.' },
  { id: 'i-kontakt', cat: 'info', lv: 1, name: 'Notfallkontakte auf Papier (Wallet-Karte)', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, fixed: 0, href: '/downloads/', hrefLabel: 'PDF-Vorlage ansehen', note: 'Handy kann leer oder verloren sein.' },
  { id: 'i-karte', cat: 'info', lv: 2, name: 'Straßenkarte der Region oder Stadtplan', u: ['Stück', 'Stück'], q: () => 1, query: 'Straßenkarte Deutschland Falk Stadtplan' },
  { id: 'i-pmr', cat: 'info', lv: 2, name: 'PMR446-Funkgeräte (lizenzfrei), Paar', u: ['Paar', 'Paare'], q: () => 1, query: 'PMR446 Funkgerät Set lizenzfrei', note: 'Reichweite wenige hundert Meter in der Stadt, mehrere Kilometer im Freien.' },
  { id: 'i-welt', cat: 'info', lv: 3, name: 'Weltempfänger mit Kurzwelle (SSB)', u: ['Stück', 'Stück'], q: () => 1, query: 'Weltempfänger Kurzwelle DAB+ Tecsun Eton' },
  { id: 'i-antenne', cat: 'info', lv: 3, name: 'Reserve-Radio (zweites Gerät mit eigener Stromquelle)', u: ['Stück', 'Stück'], q: () => 1, query: 'Taschenradio DAB+ Batterie' },
  // ───────── Kochen
  { id: 'k-gas', cat: 'kochen', lv: 1, name: 'Gaskocher mit Schraubkartusche (EN 417)', u: ['Stück', 'Stück'], q: () => 1, query: 'Gaskocher Camping Schraubkartusche EN 417', note: 'Nur im Freien oder gut belüftet, nie im geschlossenen Raum.' },
  { id: 'k-kartusche', cat: 'kochen', lv: 1, name: 'Gaskartusche 230 g (EN 417)', u: ['Kartusche', 'Kartuschen'], q: (x) => (x.P * x.D * 0.04) / 0.23, kg: 0.37, query: 'Gaskartusche 230g EN 417 Schraubventil', note: 'Etwa 40 g Gas pro Person und Tag.' },
  { id: 'k-dose', cat: 'kochen', lv: 1, name: 'Dosenöffner (manuell)', u: ['Stück', 'Stück'], q: () => 1, query: 'Dosenöffner manuell', note: 'Ohne Strom entscheidend.' },
  { id: 'k-thermo', cat: 'kochen', lv: 1, name: 'Thermoskanne, 1 Liter', u: ['Stück', 'Stück'], q: (x) => Math.max(1, x.P / 3), query: 'Thermoskanne 1 Liter Edelstahl', note: 'Warmes Wasser nach einem Kochvorgang für mehrere Stunden.' },
  { id: 'k-geschirr', cat: 'kochen', lv: 1, name: 'Einweggeschirr und -besteck (Reserve)', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.P * x.D / 20), query: 'Einweggeschirr Besteck Set kompostierbar', note: 'Spart Abwaschwasser.' },
  { id: 'k-topf', cat: 'kochen', lv: 2, name: 'Campingtopf-Set mit Deckel', u: ['Set', 'Sets'], q: () => 1, query: 'Campingtopf Set Edelstahl Deckel' },
  { id: 'k-spiritus', cat: 'kochen', lv: 2, name: 'Spirituskocher (z. B. Trangia) und Brennspiritus', u: ['Set', 'Sets'], q: () => 1, query: 'Trangia Spirituskocher Brennspiritus', note: 'Zweite Kochmöglichkeit mit anderem Brennstoff.' },
  { id: 'k-alu', cat: 'kochen', lv: 2, name: 'Alufolie und Küchenpapier', u: ['Set', 'Sets'], q: () => 1, query: 'Alufolie Küchenrolle Set' },
  { id: 'k-esbit', cat: 'kochen', lv: 3, name: 'Hartspiritus-Tabletten (Esbit) für den Rucksack', u: ['Packung', 'Packungen'], q: () => 1, query: 'Esbit Trockenbrennstoff 20 Tabletten' },
  { id: 'k-holz', cat: 'kochen', lv: 3, name: 'Holzvergaser-Kocher (Outdoor, nur im Freien)', u: ['Stück', 'Stück'], q: () => 1, query: 'Holzvergaser Kocher Outdoor Biomasse' },
  // ───────── Wärme & Wohnung
  { id: 'wo-decke', cat: 'wohnen', lv: 1, name: 'Wolldecken oder Schlafsäcke', u: ['Stück', 'Stück'], q: (x) => x.P, query: 'Wolldecke Fleece Schlafsack Komfort 0 Grad' },
  { id: 'wo-thermo', cat: 'wohnen', lv: 2, name: 'Wärmflaschen', u: ['Stück', 'Stück'], q: (x) => x.P, query: 'Wärmflasche 2 Liter' },
  { id: 'wo-hand', cat: 'wohnen', lv: 2, name: 'Handwärmer und Thermo-Unterwäsche', u: ['Set', 'Sets'], q: (x) => x.A, query: 'Handwärmer Thermounterwäsche Merino' },
  { id: 'wo-ventil', cat: 'wohnen', lv: 2, name: 'Akku-Ventilator (Hitzewelle)', u: ['Stück', 'Stück'], q: () => 1, query: 'Akku Ventilator USB leise' },
  { id: 'wo-fenster', cat: 'wohnen', lv: 2, name: 'Fenster-Isolierfolie oder Thermovorhang (Kälte)', u: ['Set', 'Sets'], q: () => 1, query: 'Thermo Isolierfolie Fenster Rettungsdecke', note: 'Verhindert, dass die Wärme aus einem Raum entweicht.' },
  { id: 'wo-schlaf', cat: 'wohnen', lv: 2, name: 'Isomatten (Boden isolieren)', u: ['Stück', 'Stück'], q: (x) => Math.max(1, x.A + x.K), query: 'Isomatte selbstaufblasend Camping' },
  { id: 'wo-zelt', cat: 'wohnen', lv: 3, name: 'Zelt als Notraum im Wohnzimmer (kleiner Raum, mehr Wärme)', u: ['Stück', 'Stück'], q: () => 1, query: 'Zelt 3 Personen Campingzelt' },
  // ───────── Sicherheit & Werkzeug
  { id: 'si-co', cat: 'sicherheit', lv: 1, name: 'CO-Melder nach EN 50291', u: ['Stück', 'Stück'], q: () => 1, query: 'Kohlenmonoxid Melder EN 50291', note: 'Keine bundesweite Pflicht, aber empfohlen bei Gastherme, Ofen oder Kamin. Rauchmelder sind in Wohnungen Pflicht.' },
  { id: 'si-rauch', cat: 'sicherheit', lv: 1, name: 'Rauchmelder (Ersatz, mit 10-Jahres-Batterie)', u: ['Stück', 'Stück'], q: () => 1, query: 'Rauchmelder 10 Jahre Batterie VdS Q-Label', note: 'In Wohnungen Pflicht; Hausverwaltung/Vermieter klären Zuständigkeit.' },
  { id: 'si-feuer', cat: 'sicherheit', lv: 1, name: 'Feuerlöscher oder Löschspray (Schaum)', u: ['Stück', 'Stück'], q: () => 1, query: 'Feuerlöscher 2 kg ABC EN 3 Schaum Löschspray' },
  { id: 'si-loesch', cat: 'sicherheit', lv: 1, name: 'Löschdecke', u: ['Stück', 'Stück'], q: () => 1, query: 'Löschdecke EN 1869 Küche' },
  { id: 'si-multi', cat: 'sicherheit', lv: 1, name: 'Taschenmesser oder Multitool', u: ['Stück', 'Stück'], q: () => 1, query: 'Victorinox Taschenmesser Multitool' },
  { id: 'si-handsch', cat: 'sicherheit', lv: 2, name: 'Arbeitshandschuhe', u: ['Paar', 'Paare'], q: (x) => x.A, query: 'Arbeitshandschuhe schnittfest' },
  { id: 'si-pfeife', cat: 'sicherheit', lv: 2, name: 'Signalpfeife', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, query: 'Signalpfeife Notfall Trillerpfeife' },
  { id: 'si-tape', cat: 'sicherheit', lv: 2, name: 'Gewebeband (Panzertape) und Kabelbinder', u: ['Set', 'Sets'], q: () => 1, query: 'Gewebeband Panzertape Kabelbinder Set' },
  { id: 'si-schutz', cat: 'sicherheit', lv: 3, name: 'Schutzbrille und FFP3-Maske', u: ['Set', 'Sets'], q: (x) => x.A, query: 'Schutzbrille Arbeitsschutz FFP3 Maske' },
  { id: 'si-cord', cat: 'sicherheit', lv: 3, name: 'Paracord und Plane', u: ['Set', 'Sets'], q: () => 1, query: 'Paracord Plane Abdeckplane' },
  // ───────── Dokumente & Bargeld
  { id: 'd-mappe', cat: 'dokumente', lv: 1, name: 'Wasserdichte Dokumentenhülle oder -mappe', u: ['Stück', 'Stück'], q: () => 1, query: 'Wasserdichte Dokumentenmappe Dokumententasche', note: 'Kopien von Personalausweis, Reisepass, Geburts- und Heiratsurkunde, Versicherungspolicen, Impfpass.' },
  { id: 'd-bar', cat: 'dokumente', lv: 1, name: 'Bargeld in kleinen Scheinen (Richtwert)', u: ['€', '€'], q: (x) => x.P * 50, eur: true, fixed: 0, note: 'Bei Ausfall von Kartenzahlungen und Geldautomaten. Richtwert 50 € pro Person im Basis-Vorrat. Zuhause sicher verwahren.' },
  { id: 'd-tresor', cat: 'dokumente', lv: 2, name: 'Feuerfeste Dokumentenbox (Brand/Wasser)', u: ['Stück', 'Stück'], q: () => 1, query: 'Feuerfeste Dokumentenbox wasserdicht', note: 'Brand- und Wasserschutz nach Herstellerangabe prüfen.' },
  { id: 'd-usb', cat: 'dokumente', lv: 2, name: 'USB-Stick oder SSD für verschlüsselte Backups', u: ['Stück', 'Stück'], q: () => 1, query: 'USB Stick 128GB verschlüsselbar Samsung SSD', note: 'Scans der Dokumente, Passwortliste, Fotos. Verschlüsselt (VeraCrypt/BitLocker).' },
  { id: 'd-bar2', cat: 'dokumente', lv: 2, name: 'Bargeld in kleinen Scheinen (erweitert)', u: ['€', '€'], q: (x) => x.P * 150, eur: true, fixed: 0, note: 'Richtwert für das Fortgeschritten-Level: 150 € pro Person. Ersetzt den Wert aus dem Basis-Vorrat.' },
  { id: 'd-tresor2', cat: 'dokumente', lv: 3, name: 'Tresor (Gewicht über 20 kg, verankert)', u: ['Stück', 'Stück'], q: () => 1, query: 'Tresor Möbeltresor VdS', note: 'Verankerung beachten (Mietwohnung: Vermieter fragen).' },
  { id: 'd-bar3', cat: 'dokumente', lv: 3, name: 'Bargeld in kleinen Scheinen (Prepper)', u: ['€', '€'], q: (x) => x.P * 300, eur: true, fixed: 0, note: 'Richtwert 300 € pro Person. Ersetzt die niedrigeren Werte.' },
  // ───────── Notfallrucksack
  { id: 'r-ruck', cat: 'rucksack', lv: 2, name: 'Notfallrucksack 30–40 Liter (Erwachsene)', u: ['Stück', 'Stück'], q: (x) => x.A, query: 'Wanderrucksack 35L Trekkingrucksack', note: 'Griffbereit an der Wohnungstür. Details im Ratgeber „Notfallrucksack“.', href: '/vorsorge/notfallrucksack/', hrefLabel: 'Ratgeber Notfallrucksack' },
  { id: 'r-kind', cat: 'rucksack', lv: 2, name: 'Kinderrucksack 15–20 Liter', u: ['Stück', 'Stück'], q: (x) => x.K, show: (x) => x.K > 0, query: 'Kinderrucksack 18L' },
  { id: 'r-flasche', cat: 'rucksack', lv: 2, name: 'Trinkflasche 1 Liter (BPA-frei)', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, query: 'Trinkflasche 1 Liter Edelstahl BPA frei' },
  { id: 'r-poncho', cat: 'rucksack', lv: 2, name: 'Regenponcho oder Regenjacke', u: ['Stück', 'Stück'], q: (x) => x.A + x.K, query: 'Regenponcho Wanderponcho' },
  { id: 'r-kompass', cat: 'rucksack', lv: 2, name: 'Kompass, Notizblock und Stift', u: ['Set', 'Sets'], q: () => 1, query: 'Kompass Taschenkompass Notizbuch wasserfest' },
  { id: 'r-schuhe', cat: 'rucksack', lv: 2, name: 'Feste Schuhe und Wechselkleidung (im Rucksack)', u: ['Set', 'Sets'], q: (x) => x.A + x.K, fixed: 0, note: 'Wechselkleidung, Socken, Mütze, Handschuhe, Unterwäsche für 3 Tage.' },
  { id: 'r-filterrs', cat: 'rucksack', lv: 3, name: 'Zweiter Rucksack („Reserve“) mit Wasserfilter und Notration', u: ['Set', 'Sets'], q: (x) => x.A, query: 'Rucksack 40L Reserve Notfall', note: 'Falls ein Rucksack beschädigt wird oder Sie getrennt werden.' },
  // ───────── Kinder
  { id: 'ki-spiel', cat: 'kinder', lv: 1, name: 'Beschäftigung ohne Strom (Karten, Bücher, Malsachen)', u: ['Set', 'Sets'], q: (x) => Math.max(1, x.K), show: (x) => x.K > 0, query: 'Kinder Spielkarten Malbuch Buntstifte Set', note: 'Lange Stunden ohne Bildschirm sind für Kinder anstrengend.' },
  { id: 'ki-med', cat: 'kinder', lv: 1, name: 'Kinder-Schmerz- und Fiebermittel (altersgerecht)', u: ['Packung', 'Packungen'], q: () => 1, show: (x) => x.K > 0, note: 'Aus der Apotheke; Dosierung nach Packungsbeilage und ärztlicher Beratung.', query: undefined },
  { id: 'ki-kuschel', cat: 'kinder', lv: 2, name: 'Lieblings-Kuscheltier griffbereit und Kinder-Stirnlampe', u: ['Set', 'Sets'], q: (x) => x.K, show: (x) => x.K > 0, query: 'Kinder Stirnlampe LED', note: 'Vertrautes beruhigt, auch beim Aufbruch.' },
  // ───────── Haustiere
  { id: 't-hund', cat: 'tiere', lv: 1, name: 'Hundefutter (Trocken- oder Dosenfutter)', u: ['kg', 'kg'], q: (x) => x.H * x.D * 0.3, kg: 1, show: (x) => x.H > 0, query: 'Hundefutter Trockenfutter 10kg', note: 'Richtwert: 300 g pro Hund und Tag, je nach Größe.' },
  { id: 't-katze', cat: 'tiere', lv: 1, name: 'Katzenfutter (Nass- und Trockenfutter)', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.1, kg: 1, show: (x) => x.C > 0, query: 'Katzenfutter Trockenfutter Nassfutter Vorrat', note: 'Richtwert: 100 g pro Katze und Tag.' },
  { id: 't-streu', cat: 'tiere', lv: 1, name: 'Katzenstreu', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.15, kg: 1, show: (x) => x.C > 0, query: 'Katzenstreu 10kg' },
  { id: 't-kot', cat: 'tiere', lv: 1, name: 'Kotbeutel', u: ['Rolle', 'Rollen'], q: (x) => x.H * x.D * 2 / 15, show: (x) => x.H > 0, query: 'Kotbeutel Hund Rollen' },
  { id: 't-box', cat: 'tiere', lv: 1, name: 'Transportbox (IATA) und Leine/Geschirr', u: ['Stück', 'Stück'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'Hundetransportbox Katzenbox IATA' },
  { id: 't-napf', cat: 'tiere', lv: 2, name: 'Faltnapf (Wasser und Futter)', u: ['Stück', 'Stück'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'Faltnapf Hund Reise' },
  { id: 't-apo', cat: 'tiere', lv: 2, name: 'Tier-Erste-Hilfe-Set', u: ['Stück', 'Stück'], q: () => 1, show: (x) => x.H + x.C > 0, query: 'Erste Hilfe Set Hund Katze' },
  { id: 't-medis', cat: 'tiere', lv: 2, name: 'Medikamente und Impfpass des Tieres (Kopie)', u: ['Vorrat', 'Vorrat'], q: () => 1, show: (x) => x.H + x.C > 0, note: 'Tierarzt fragen: Dauermedikamente für 14 Tage.', query: undefined },
  { id: 't-chip', cat: 'tiere', lv: 2, name: 'Adressanhänger und Tier-Chip registrieren (z. B. Tasso, FindeFix)', u: ['Stück', 'Stück'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'Adressanhänger Hund Katze Edelstahl' },
  // ───────── Aufgaben
  task('a-nina', 1, 'Warn-Apps installieren (NINA, Katwarn) und Cell Broadcast prüfen', 'NINA und Katwarn liefern amtliche Warnungen. Auf dem Handy: Cell Broadcast aktivieren (Systemeinstellungen, „Notfall-Benachrichtigungen“).', '/warn-apps/', 'Warn-Apps und Warntag'),
  task('a-nr', 1, 'Notrufnummern notieren (112, 110, 116 117, 0800 111 0 111)', 'Auch ausdrucken: Das Handy kann ausfallen.', '/notrufnummern/', 'Notrufnummern'),
  task('a-absperr', 1, 'Haupthähne und Sicherungen finden: Wasser, Gas, Strom', 'Wissen, wo sie liegen und wie sie bedient werden. Mieter: Hausverwaltung fragen.'),
  task('a-doks', 1, 'Dokumente kopieren und scannen: Ausweis, Policen, Verträge, Impfpass', 'Kopien in die Dokumentenmappe, Scans verschlüsselt sichern.', '/vorsorge/dokumente-bargeld/', 'Ratgeber Dokumente und Bargeld'),
  task('a-apotheke', 1, 'Hausapotheke prüfen: Ablaufdaten kontrollieren', 'Jährlich, zum Beispiel beim Wechsel der Uhr im Herbst.'),
  task('a-kuehl', 1, 'Plan für Kühlschrank und Tiefkühler bei Stromausfall', 'Geschlossen halten; Verderbliches zuerst essen. Siehe Playbook Stromausfall.', '/notfall/stromausfall/', 'Playbook Stromausfall'),
  task('a-treff', 2, 'Treffpunkt und Notfallplan für die Familie vereinbaren', 'Wo treffen wir uns, wenn Handy und Netz ausfallen? Mit Zweitort außerhalb des Viertels.', '/start/72-stunden-kit/', 'Das 72-Stunden-Kit'),
  task('a-nachbarn', 2, 'Nachbarschaft kennenlernen und Unterstützung absprechen', 'Gerade für Ältere und Menschen mit Pflegebedarf. Nachbarschaft ist Ihre erste Hilfe.'),
  task('a-kurs', 2, 'Erste-Hilfe-Kurs besuchen (DRK, ASB, Johanniter, Malteser)', 'Auffrischen alle 2 Jahre. Viele Kurse gibt es für den Führerschein oder als Wiederholung.'),
  task('a-rot', 2, 'Vorrat rotieren: „First in, first out“', 'Ältestes zuerst verbrauchen, Neues hinten einsortieren. Kalender-Erinnerung alle 6 Monate.'),
  task('a-versich', 2, 'Versicherungsschutz prüfen (Hausrat, Elementarschaden)', 'Hochwasser, Starkregen und Überschwemmung sind nicht in jeder Police enthalten.', '/notfall/hochwasser/', 'Playbook Hochwasser'),
  task('a-heiz', 2, 'Heizung ohne Strom: Was geht, was nicht?', 'Gas-, Öl-, Fernwärme- und Wärmepumpenheizungen benötigen Strom. Alternative Wärmequelle klären.', '/notfall/kaelte/', 'Playbook Kälte'),
  task('a-balkon', 2, 'Balkonkraftwerk: Notstromfunktion prüfen', 'Ohne Netz schaltet sich die Anlage ab. Nur mit Speicher mit Notstromsteckdose gibt es Strom.', '/vorsorge/strom-licht/', 'Ratgeber Strom und Licht'),
  task('a-flucht', 2, 'Fluchtweg und Rucksack-Notfall einmal üben', 'Probe in 10 Minuten: Rucksack, Papiere, Tiere, Wohnung abschließen.'),
  task('a-medis14', 2, 'Dauermedikamente: Vorrat für 14 Tage besprechen', 'Mit Arztpraxis oder Apotheke; nicht alle Medikamente lassen sich bevorraten.'),
  task('a-gemein', 3, 'Netzwerk in der Nachbarschaft aufbauen (gemeinsame Vorräte, Notfallplan)', 'Absprachen sind stabiler als jedes Einzelregal.'),
  task('a-jahr', 3, 'Jahresplan für Rotation, Tests und Wartung', 'Quartalsweise: Radios, Akkus, Powerstation laden, Kocher testen, Filter reinigen.'),
  task('a-funk', 3, 'Funk üben: PMR446-Test mit dem Partner, optional Amateurfunk-Lizenz', 'Reichweite testen; Kanalplan festlegen.'),
  task('a-verteilt', 3, 'Vorräte an mehreren Orten lagern (Wohnung, Keller, Auto, Familie)', 'Ein Wasserschaden oder Brand darf nicht alles vernichten.'),
  task('a-solar', 3, 'Solarbetrieb testen: Powerstation mit Panel laden', 'Vor dem Notfall ausprobieren: Winkel, Ladezeit, Stecker.'),
];

export function ctxOf(s: State): Ctx {
  const P = s.A + s.K + s.B;
  return { ...s, P, F: s.A + 0.7 * s.K, T: s.D };
}
export interface Row { item: Item; n: number; label: string }
function fmtN(n: number) { return n.toLocaleString('de-DE'); }
export function rows(s: State): Row[] {
  const x = ctxOf(s);
  const out: Row[] = [];
  // Bargeld: nur der höchste aktive Eintrag
  const hasBar3 = s.lv >= 3, hasBar2 = s.lv >= 2;
  for (const it of ITEMS) {
    if (it.lv > s.lv) continue;
    if (it.show && !it.show(x)) continue;
    if (it.id === 'd-bar' && hasBar2) continue;
    if (it.id === 'd-bar2' && hasBar3) continue;
    if (it.id === 'i-kontakt') { out.push({ item: it, n: x.A + x.K, label: `${x.A + x.K} Karten` }); continue; }
    if (it.fixed === 1) { out.push({ item: it, n: 1, label: '' }); continue; }
    if (it.fixed === 0 && !it.eur) { out.push({ item: it, n: 1, label: 'je Person' }); continue; }
    if (x.P === 0 && !it.eur) { /* keine Personen: nur Tier- oder feste Posten */ }
    let n = it.q(x);
    if (!(n > 0)) continue;
    if (it.eur) { out.push({ item: it, n, label: `${fmtN(Math.round(n))} €` }); continue; }
    n = Math.ceil(n - 1e-9);
    const u = it.u ?? ['Stück', 'Stück'];
    const extra = it.id === 'w-fl' ? ` (≈ ${Math.ceil(n / 6)} Kästen à 6)` : '';
    out.push({ item: it, n, label: `${fmtN(n)} ${n === 1 ? u[0] : u[1]}${extra}` });
  }
  return out;
}

export interface Summary { water: number; kcal: number; kg: number; items: number; dayLabel: string }
export function summarize(s: State, rs: Row[]): Summary {
  let water = 0, kg = 0, items = 0;
  for (const r of rs) {
    if (r.item.cat !== 'aufgaben' && !r.item.eur) items++;
    if (r.item.l) water += r.item.l * r.n;
    if (r.item.kg) kg += r.item.kg * r.n;
  }
  const kcal = Math.round((s.A * 2200 + s.K * 1540) * s.D);
  return { water: Math.round(water), kcal, kg: Math.round(kg), items, dayLabel: `${s.D} Tag${s.D === 1 ? '' : 'e'}` };
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** HTML einer Kategorie-Liste (wird beim Build und im Browser verwendet). */
export function renderRows(rs: Row[], cat: string, checked: Record<string, boolean> = {}): string {
  return rs.filter((r) => r.item.cat === cat).map((r) => {
    const it = r.item;
    const on = !!checked[it.id];
    const asin = RECHNER_ASIN[it.id];
    const link = asin && AFFILIATE.enabled
      ? `<a class="rz-buy" href="${esc(amazonAsinUrl(asin))}" target="_blank" rel="${AFFILIATE.rel}">Bei Amazon ansehen<span class="rz-ad">Werbelink*</span></a>`
      : it.href ? `<a class="rz-buy rz-buy--int" href="${esc(it.href)}">${esc(it.hrefLabel ?? 'Mehr erfahren')}</a>` : '';
    const qty = r.label ? `<span class="rz-qty">${esc(r.label)}</span>` : '';
    return `<li class="rz-row${on ? ' is-done' : ''}" data-id="${it.id}"><label class="rz-chk"><input type="checkbox" data-chk="${it.id}"${on ? ' checked' : ''}><span class="rz-box" aria-hidden="true"></span><span class="rz-txt"><span class="rz-name">${esc(it.name)}</span>${it.note ? `<span class="rz-note">${esc(it.note)}</span>` : ''}</span></label><div class="rz-side">${qty}${link}</div></li>`;
  }).join('');
}

/** Text zum Kopieren/Drucken. */
export function toText(s: State, rs: Row[], checked: Record<string, boolean>): string {
  const lv = LEVELS.find((l) => l.id === s.lv)!;
  const head = [`Notvorrat-Einkaufsliste (Zufluchtmodus)`, `${s.A} Erwachsene, ${s.K} Kinder, ${s.B} Babys, ${s.H} Hunde, ${s.C} Katzen · ${s.D} Tage · Level: ${lv.name}`, ''];
  const body: string[] = [];
  for (const cat of CATS) {
    const list = rs.filter((r) => r.item.cat === cat.id);
    if (!list.length) continue;
    body.push(cat.name.toUpperCase());
    for (const r of list) body.push(`${checked[r.item.id] ? '[x]' : '[ ]'} ${r.label ? r.label + ' · ' : ''}${r.item.name}`);
    body.push('');
  }
  body.push('zufluchtmodus.de/rechner/notvorrat-rechner/');
  return head.concat(body).join('\n');
}
