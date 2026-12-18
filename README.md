# Zufluchtmodus

Deutschsprachiger Ratgeber für Notfallvorsorge: [zufluchtmodus.de](https://zufluchtmodus.de).

Stack: [Astro](https://astro.build) + MDX, rein statisch (z. B. Netlify). Playwright erzeugt beim Build die A4-PDFs und die Open-Graph-Bilder.

## Aufbau

Drei Säulen in der Hauptnavigation:

| Säule | URL | Inhalt |
| --- | --- | --- |
| **Vorsorge** | `/vorsorge/` | 12 Bereiche, je Basis (`/vorsorge/<bereich>/`), Fortgeschritten (`/fortgeschritten/`) und Prepper (`/prepper/`). Auch nach Risiko: `/vorsorge/nach-risiko/<krise>/`. |
| **Krisen-Playbooks** | `/notfall/` | 16 Handlungsanleitungen für den Ernstfall (Stromausfall, Hochwasser, Hitzewelle …), mit Phasen, Checkliste und A4-PDF. |
| **Notvorrat-Rechner** | `/rechner/notvorrat-rechner/` | Das Flaggschiff-Werkzeug: Einkaufsliste nach BBK/BLE für Haushalt, Tage und Level (72 Stunden, Fortgeschritten, Prepper). Läuft komplett im Browser, Haken-Stand in `localStorage`. |

Weitere Bereiche: Ausrüstung (`/ausruestung/`), Downloads (`/downloads/`), Notrufnummern, Warn-Apps und Warntag (`/warn-apps/`), Notvorrat-Liste (`/notvorrat/`), Powerstation-Rechner, Einstieg (`/start/`), Rechtliches (Impressum, Datenschutz, Cookies, Affiliate-Hinweis).

Der Rechner liest seine Daten aus `src/lib/rechner.ts` (Posten, Mengenformeln, Level). Die Seite wird beim Build mit der Beispielliste vorgerendert und im Browser neu berechnet. Query-Parameter `?a=2&k=1&b=0&h=0&c=0&d=10&l=2` übernehmen einen Haushalt.

## Entwicklung

```bash
npm install
npm run dev
npm run build        # Seite, PDFs und OG-Bilder
npm run build:site   # nur die Seite (ohne Playwright)
```

## Konfiguration (vor dem Livegang)

Alles Veränderliche steht in `src/data/site.ts`:

- `AMAZON_TAG` ist `zufluchmodus-21` (exakt so von Amazon vergeben, ohne „t“; nicht korrigieren). Es gibt nur Suchlinks (`/s?k=…`), keine erfundenen ASINs.
- `ANALYTICS`: Property Zufluchtmodus, Mess-ID `G-W6SM3N5D1K`. GA4 lädt erst nach Einwilligung.
- `NEWSLETTER`: Anbieter offen (Double-Opt-in).
- `OWNER`: Angaben für das Impressum (§ 5 DDG).

Rechtstexte (Impressum, Datenschutzerklärung, Cookie-Banner mit gleichwertigem „Ablehnen“) sind Entwürfe nach bestem Wissen und sollten vor dem Livegang juristisch geprüft werden.

## Tarjetas Open Graph por pagina

- Cada pagina indexable tiene su tarjeta 1200x630 en public/og/<ruta-con-guiones>.png (Base.astro la usa si existe; si no, la prop image o /og/default.png).
- Tras anadir o retitular paginas: npm run build:site && python3 scripts/gen-og.py && npm run build:site (usa fuentes del sistema Bricolage Grotesque + Inter; registro en scripts/og-manifest.json). Playbooks, categorias y default.png los sigue generando scripts/postbuild.mjs.
