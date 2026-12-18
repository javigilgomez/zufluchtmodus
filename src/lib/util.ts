export const stepText = (s: string | { t: string; d?: string; critico?: boolean }) => (typeof s === 'string' ? { t: s } : s);
export const fmtDate = (d: Date) => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
export const strip = (s: string) => s.replace(/<[^>]+>/g, '');
/** „Vorsorge für ___“ in den Titeln von „Vorsorge nach Risiko“ */
export const PARA: Record<string, string> = {
  stromausfall: 'einen Stromausfall',
  hochwasser: 'Hochwasser und Starkregen',
  'sturm-unwetter': 'Sturm und Unwetter',
  hitzewelle: 'eine Hitzewelle',
  kaelte: 'Kälte, Eis und Schnee',
  trinkwasserausfall: 'einen Trinkwasserausfall',
  evakuierung: 'eine Evakuierung',
  cyberangriff: 'einen Cyberangriff',
  'internet-ausfall': 'einen großen Internet- und Mobilfunkausfall',
  pandemie: 'eine Pandemie',
  lieferengpaesse: 'Lieferengpässe und leere Regale',
  'kerntechnischer-unfall': 'einen kerntechnischen Unfall',
  chemieunfall: 'einen Chemieunfall',
  waldbrand: 'einen Wald- oder Vegetationsbrand',
  verteidigungsfall: 'Krisen- und Verteidigungsfall',
  sonnensturm: 'einen Sonnensturm',
};
export const kitItem = (x: string | { item: string }) => (typeof x === 'string' ? x : x.item);
