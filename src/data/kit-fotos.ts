/**
 * Echte Handyfotos von Basis-Kits (Wasser, Erste Hilfe, Taschenlampe, Radio …) für die Kaufberatungen.
 * So füllen: Fotos nach public/img/kit/ legen (z. B. public/img/kit/wasservorrat-kaesten.jpg, ca. 1200 px breit)
 * und hier unter dem Seitenpfad eintragen. Ohne Eintrag rendert <KitFotos> nichts.
 *
 * Beispiel:
 * '/ausruestung/wasser-lagern/': [
 *   { src: '/img/kit/wasservorrat-kaesten.jpg', alt: 'Sechs Kästen Mineralwasser im Kellerregal', text: 'Unser Wasservorrat für 10 Tage, 3 Personen' },
 * ],
 */
export interface KitFoto { src: string; alt: string; text?: string }
export const KIT_FOTOS: Record<string, KitFoto[]> = {};
