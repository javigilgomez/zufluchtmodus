import type { ImageMetadata } from 'astro';
import credits from './photo-credits.json';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
// Dateinamen auf Deutsch (eigene Dateien dieser Website); die internen Schlüssel bleiben gleich
const FILE_KEY: Record<string, string> = {"lieferengpass-leere-regale": "abastecimiento", "trinkwasser-vorrat": "agua", "wasserkanister-vorrat": "agua2", "lebensmittelvorrat": "alimentos", "stromausfall-wohnung": "apagon", "hitzewelle-stadt": "calor", "cyberangriff-it-ausfall": "ciber", "hochwasser-strasse": "dana", "bargeld-notfall": "dinero", "zivilschutz-krise": "disturbios", "wichtige-dokumente": "documentos", "notstrom-licht": "energia", "powerstation-notstrom": "energia2", "evakuierung": "evacuacion", "familie-vorsorge": "familia", "kaelte-winter": "frio", "notfallvorsorge-zuhause": "hero", "hygiene-vorrat": "higiene", "familie-stromausfall-altbau": "home", "waldbrand": "incendio", "internetausfall": "internet", "haustiere-vorsorge": "mascotas", "notfallrucksack": "mochila", "kerntechnischer-unfall": "nuclear", "pandemie": "pandemia", "produkt-wasserflaschen": "prod-agua", "produkt-wasserkanister": "prod-bidon", "produkt-co-melder": "prod-co", "produkt-notnahrung": "prod-comida", "produkt-powerstation": "prod-estacion", "produkt-feuerstahl": "prod-feuerstahl", "produkt-wasserfilter": "prod-filtro", "produkt-gaskartusche": "prod-gaskartusche", "produkt-gaskocher": "prod-gaskocher", "produkt-ausruestung": "prod-generico", "produkt-adventskalender": "prod-kalender", "produkt-taschenlampe": "prod-linterna", "produkt-multitool": "prod-multitool", "produkt-taschenmesser": "prod-navaja", "produkt-notfalltoilette": "prod-notfalltoilette", "produkt-powerbank": "prod-powerbank", "produkt-kurbelradio": "prod-radio", "chemieunfall": "quimico", "radio-kommunikation": "radio", "wohnung-hitze-kaelte": "refugio", "hausapotheke": "salud", "sicherheit-zuhause": "seguridad", "sonnensturm": "solar"};
const map: Record<string, ImageMetadata> = {};
for (const [p, mod] of Object.entries(files)) {
  const file = p.split('/').pop()!.replace(/\.(jpe?g|png|webp)$/, '');
  const key = FILE_KEY[file] ?? file;
  map[key] = mod.default;
}
export interface Credit { autor: string; autorUrl?: string; fuente: string; url: string; licencia: string; licenciaUrl?: string; alt: string }
const CR = credits as Record<string, Credit>;
const ALIAS: Record<string, string> = { stromausfall: 'apagon', hochwasser: 'dana', hitzewelle: 'calor', kaelte: 'frio', wasser: 'agua', lebensmittel: 'alimentos', 'sicherheit-zuhause': 'seguridad', haustiere: 'mascotas', familie: 'familia', evakuierung: 'evacuacion', waldbrand: 'incendio', cyberangriff: 'ciber', 'internet-ausfall': 'internet', 'kommunikation': 'radio', 'strom-licht': 'energia', gesundheit: 'salud', hygiene: 'higiene', 'dokumente-bargeld': 'documentos', notfallrucksack: 'mochila', 'wohnung-hitze-kaelte': 'refugio', lieferengpaesse: 'abastecimiento', 'kerntechnischer-unfall': 'nuclear', chemieunfall: 'quimico', sonnensturm: 'solar', verteidigungsfall: 'disturbios', pandemie: 'pandemia' };
export function photo(key: string): { src: ImageMetadata; alt: string; credit?: Credit } {
  key = ALIAS[key] ?? key;
  const src = map[key] ?? map['hero'] ?? Object.values(map)[0];
  if (!src) throw new Error('Keine Fotos in src/assets/photos');
  const credit = CR[key] ?? CR['hero'];
  return { src, alt: credit?.alt ?? '', credit };
}
export const allCredits = () => Object.entries(CR).filter(([k]) => map[k]);
