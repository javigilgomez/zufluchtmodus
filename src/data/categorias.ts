/** Die 12 Vorsorge-Kategorien. Jede hat eine Seite für Basis, Fortgeschritten und Prepper (src/content/preparate). */
export interface Categoria {
  id: string;
  nombre: string;
  icon: string; // lucide-Name (kebab-case)
  photo: string; // Schlüssel in data/photos.ts
  claim: string; // Kurzsatz für die Karten
}
export const CATEGORIAS: Categoria[] = [
  { id: 'wasser', nombre: 'Trinkwasser', icon: 'droplets', photo: 'agua', claim: 'Wie viel Sie lagern, wie Sie es austauschen und wie Wasser wieder trinkbar wird.' },
  { id: 'lebensmittel', nombre: 'Lebensmittel & Notvorrat', icon: 'wheat', photo: 'alimentos', claim: 'Ein Vorrat, der ohne Kühlschrank und mit wenig Kochen auskommt.' },
  { id: 'strom-licht', nombre: 'Strom & Licht', icon: 'zap', photo: 'energia', claim: 'Taschenlampen, Batterien, Powerbank und Powerstation.' },
  { id: 'kommunikation', nombre: 'Information & Kommunikation', icon: 'radio', photo: 'radio', claim: 'Kurbelradio, Warn-Apps und ein Plan für den Fall ohne Netz.' },
  { id: 'gesundheit', nombre: 'Hausapotheke & Erste Hilfe', icon: 'heart-pulse', photo: 'salud', claim: 'Verbandskasten, Dauermedikamente und Erste Hilfe im Notfall.' },
  { id: 'wohnung-hitze-kaelte', nombre: 'Wohnung, Hitze & Kälte', icon: 'house', photo: 'refugio', claim: 'Die Wohnung bewohnbar halten, auch ohne Heizung oder Klimaanlage.' },
  { id: 'hygiene', nombre: 'Hygiene & Sanitär', icon: 'hand-heart', photo: 'higiene', claim: 'Körperpflege, Müll und Notfall-Toilette, wenn kein Wasser fließt.' },
  { id: 'dokumente-bargeld', nombre: 'Dokumente & Bargeld', icon: 'file-lock-2', photo: 'documentos', claim: 'Bargeld, Kopien und Ihre Daten sicher aufbewahrt.' },
  { id: 'sicherheit-zuhause', nombre: 'Sicherheit zu Hause', icon: 'shield-check', photo: 'seguridad', claim: 'Brand, Gas, Kohlenmonoxid und ein Zuhause, das nicht zur Falle wird.' },
  { id: 'notfallrucksack', nombre: 'Notfallrucksack & Notgepäck', icon: 'backpack', photo: 'mochila', claim: 'Was Sie mitnehmen, wenn Ihnen 10 Minuten zum Verlassen der Wohnung bleiben.' },
  { id: 'haustiere', nombre: 'Haustiere', icon: 'paw-print', photo: 'mascotas', claim: 'Futter, Wasser, Papiere und Transportbox griffbereit.' },
  { id: 'familie', nombre: 'Kinder, Senioren & Pflegebedürftige', icon: 'users', photo: 'familia', claim: 'Babys, ältere Menschen und alle, die auf Strom oder Hilfe angewiesen sind.' },
];
export const catById = (id: string) => CATEGORIAS.find((c) => c.id === id)!;

export const GRUPOS_PLAYBOOK = {
  suministros: { nombre: 'Ausfall der Versorgung', icon: 'plug-zap', desc: 'Strom, Wasser, Internet, Lebensmittel: wenn wegfällt, was wir für selbstverständlich halten.' },
  naturaleza: { nombre: 'Naturgefahren & Wetter', icon: 'cloud-lightning', desc: 'Hochwasser, Sturm, Waldbrand, Hitze und Kälte, die in Deutschland immer häufiger werden.' },
  sociedad: { nombre: 'Technische & gesellschaftliche Krisen', icon: 'radiation', desc: 'Cyberangriffe, Chemie- und Kernkraftunfälle, Pandemie und der Krisen- und Verteidigungsfall.' },
} as const;
export type GrupoPlaybook = keyof typeof GRUPOS_PLAYBOOK;
