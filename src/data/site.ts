/**
 * Zentrale Konfiguration von Zufluchtmodus (zufluchtmodus.de).
 * Alles, was sich nach Anmeldung der Konten ändert, steht hier.
 */
export const SITE = {
  name: 'Zufluchtmodus',
  url: 'https://zufluchtmodus.de',
  tagline: 'Vorsorge ohne Panik. Mit Plan.',
  description:
    'Der deutsche Ratgeber für Notfallvorsorge: Notvorrat-Liste für 10 Tage, Stromausfall und Blackout vorbereiten, Notfallrucksack, Trinkwasser, Hochwasser, Hitze und Kälte. Orientiert an den Empfehlungen des BBK, mit druckbaren Checklisten.',
  locale: 'de_DE',
  lang: 'de',
  social: {} as Record<string, string>,
  /** Datum der letzten allgemeinen redaktionellen Überprüfung */
  revisado: '2026-11-24',
};

/**
 * Amazon-PartnerNet (amazon.de): Partner-Tag (einzige Stelle). Alle Amazon-Links hängen es als ?tag= an.
 */
export const AMAZON_TAG = 'zufluchmodus-21'; // exakt so von Amazon vergeben (ohne „t“), NICHT korrigieren

export const AFFILIATE = {
  enabled: true,
  amazonTag: AMAZON_TAG,
  amazonDomain: 'www.amazon.de',
  rel: 'sponsored nofollow noopener',
  /** Pflichttext laut Partnerprogramm-Vertrag von Amazon (DE). */
  amazonDisclosure: 'Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.',
};

/** Google AdSense: deaktiviert, bis ein Konto freigeschaltet ist. */
export const ADS = {
  enabled: false,
  client: 'ca-pub-0000000000000000',
  slots: { inArticle: '0000000000', sidebar: '0000000000', footer: '0000000000' },
};

/** Google Analytics 4. Das gtag-Skript wird auf jeder Seite mit Consent Mode geladen (Standard: denied). Cookies erst nach ausdrücklicher Einwilligung. */
export const ANALYTICS = {
  enabled: true,
  measurementId: 'G-W6SM3N5D1K',
};

/** Newsletter: Anbieter noch offen (z. B. MailerLite oder Brevo; Double-Opt-in Pflicht). */
export const NEWSLETTER = {
  enabled: false,
  provider: 'OFFEN',
  action: '#',
  leadMagnet: '/pdf/stromausfall-basis-set.pdf',
};

/** Angaben für das Impressum (§ 5 DDG). */
export const OWNER = {
  nombre: 'Javier Gil Gomez',
  strasse: 'Avenida de Francia 12, 6-2',
  plz: '46023',
  ort: 'Valencia',
  land: 'Spanien',
  nif: '',
  email: 'hallo@zufluchtmodus.de',
};

/** Suchlink auf amazon.de. Tag nur anhängen, wenn gesetzt. Es werden bewusst KEINE ASINs erfunden. */
export function amazonSearchUrl(query: string) {
  const u = new URL(`https://${AFFILIATE.amazonDomain}/s`);
  u.searchParams.set('k', query);
  if (AFFILIATE.amazonTag) u.searchParams.set('tag', AFFILIATE.amazonTag);
  return u.toString();
}

/** Amazon-Link auf eine geprüfte ASIN (amazon.de) mit Partner-Tag. */
export function amazonAsinUrl(asin: string) {
  return `https://${AFFILIATE.amazonDomain}/dp/${asin}?tag=${AFFILIATE.amazonTag}`;
}

/** Weihnachtsaktion 2026. Blendet sich im Browser selbst aus (ab `hastaMs`), ohne neuen Build.
 *  Ende: 26.12.2026, 23:59 Uhr (Berlin, UTC+1). Zum früheren Abschalten `activa: false` setzen. */
export const PROMO = {
  activa: true,
  clave: 'zm-promo-weihnachten-2026',
  hastaMs: Date.parse('2026-12-27T00:00:00+01:00'),
  guia: '/ausruestung/geschenke-fuer-prepper-survival-weihnachten/',
  asin: 'B0H9WSX264',
};
