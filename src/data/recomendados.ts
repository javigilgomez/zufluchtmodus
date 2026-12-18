import { amazonAsinUrl } from './site';

/**
 * Kaufbare Produkte, die in Checklisten (Feld `rec` je Listenpunkt) erscheinen.
 * Regeln: KEINE erfundenen ASINs. Es gibt ausschließlich amazon.de-Suchlinks (Tag nur, wenn AMAZON_TAG gesetzt ist).
 * `href` = offizielle Seite (ohne Affiliate), hat Vorrang vor Amazon.
 */
export interface Rec {
  id: string;
  nombre: string;
  query: string;
  /** Verifizierte ASIN aus src/data/products.ts (nur bei konkretem Produkt) */
  asin?: string;
  page?: string;
  href?: string;
}

const G = {
  powerstation: '/ausruestung/powerstation/',
  radio: '/ausruestung/kurbelradio/',
  lampe: '/ausruestung/stirnlampen/',
  powerbank: '/ausruestung/powerbank/',
  filter: '/ausruestung/wasserfilter/',
  wasser: '/ausruestung/wasser-lagern/',
  nahrung: '/ausruestung/notnahrung/',
  kocher: '/ausruestung/campingkocher/',
  eh: '/ausruestung/erste-hilfe-set/',
  co: '/ausruestung/co-melder/',
};

export const RECOMENDADOS: Rec[] = [
  // Strom & Licht
  { id: 'powerstation', nombre: 'Powerstation', query: 'Powerstation LiFePO4 tragbar 300W', asin: 'B0BFQC1CNQ', page: G.powerstation },
  { id: 'powerbank', nombre: 'Powerbank', query: 'Powerbank 20000 mAh', asin: 'B0DSZKKJTK', page: G.powerbank },
  { id: 'stirnlampe', nombre: 'Stirnlampe', query: 'Stirnlampe LED wiederaufladbar', page: G.lampe },
  { id: 'taschenlampe', nombre: 'Taschenlampe', query: 'LED Taschenlampe wiederaufladbar' },
  { id: 'batterien', nombre: 'Batterien (AA/AAA)', query: 'Batterien AA AAA Lithium Vorratspack' },
  { id: 'akkus', nombre: 'Akkus + Ladegerät', query: 'Eneloop Akkus AA Ladegerät' },
  { id: 'campinglampe', nombre: 'LED-Campinglampe', query: 'LED Campinglampe wiederaufladbar' },
  { id: 'notlicht', nombre: 'Notlicht für die Steckdose', query: 'Notlicht Steckdose Stromausfall automatisch' },
  { id: 'solarpanel', nombre: 'Faltbares Solarpanel', query: 'faltbares Solarpanel 100W Powerstation' },
  { id: 'usv', nombre: 'USV für den Router', query: 'USV Router 12V Mini Unterbrechungsfreie Stromversorgung' },
  { id: 'kfz-ladegeraet', nombre: 'Kfz-Ladegerät (USB-C)', query: 'Kfz Ladegerät USB-C 65W' },
  { id: 'ladekabel', nombre: 'Ladekabel (USB-C, Lightning)', query: 'Ladekabel USB-C Lightning robust' },
  { id: 'sturmfeuerzeug', nombre: 'Stabkerzen/Sturmfeuerzeug', query: 'Sturmfeuerzeug' },
  { id: 'streichhoelzer', nombre: 'Sturmstreichhölzer', query: 'Sturmstreichhölzer wasserdicht' },
  { id: 'verteiler', nombre: 'Steckdosenleiste', query: 'Steckdosenleiste mit Überspannungsschutz' },
  { id: 'notstromaggregat', nombre: 'Inverter-Stromerzeuger', query: 'Inverter Stromerzeuger leise 2000W' },
  { id: 'umschalter', nombre: 'Einspeisedose / Umschalter', query: 'Einspeisedose Notstrom Umschalter' },
  // Kommunikation
  { id: 'kurbelradio', nombre: 'Kurbelradio', query: 'Kurbelradio DAB+ Notfallradio Solar', page: G.radio },
  { id: 'kw-radio', nombre: 'Weltempfänger (Kurzwelle)', query: 'Weltempfänger Kurzwelle Radio' },
  { id: 'walkie', nombre: 'PMR446-Funkgeräte', query: 'PMR446 Funkgerät Set' },
  { id: 'cb-funk', nombre: 'Meshtastic-Funkgerät', query: 'Meshtastic LoRa Funkgerät' },
  { id: 'pfeife', nombre: 'Signalpfeife', query: 'Signalpfeife Outdoor Notfall' },
  { id: 'karte', nombre: 'Wanderkarte / Straßenkarte', query: 'Straßenkarte Deutschland Papier Falk' },
  { id: 'kompass', nombre: 'Kompass', query: 'Kompass Outdoor Silva' },
  // Wasser
  { id: 'wasserkanister', nombre: 'Wasserkanister (Lebensmittel)', query: 'Wasserkanister 20 Liter Lebensmittelecht mit Hahn', asin: 'B00XW06RNE', page: G.wasser },
  { id: 'faltkanister', nombre: 'Faltkanister', query: 'Faltkanister Trinkwasser 10 Liter' },
  { id: 'notwasser', nombre: 'Notfall-Trinkwasser (lange haltbar)', query: 'Notfall Trinkwasser 5 Jahre haltbar Beutel' },
  { id: 'mineralwasser', nombre: 'Mineralwasser still', query: 'stilles Mineralwasser 12x1,5 Liter' },
  { id: 'wasserfilter', nombre: 'Wasserfilter', query: 'Outdoor Wasserfilter Sawyer Katadyn', asin: 'B071Y4F3JD', page: G.filter },
  { id: 'wassertabletten', nombre: 'Wasserentkeimungstabletten', query: 'Wasserentkeimung Tabletten Micropur' },
  { id: 'trinkflasche', nombre: 'Faltbare Trinkflasche', query: 'faltbare Trinkflasche 1 Liter' },
  { id: 'wasserhahn-kanister', nombre: 'Kanister für Grauwasser', query: 'Kanister 20 Liter Wasserhahn Camping' },
  { id: 'regentonne', nombre: 'Regentonne', query: 'Regentonne 200 Liter mit Deckel' },
  { id: 'handpumpe', nombre: 'Handpumpe für Wasser', query: 'Handpumpe Wasser Kanister Fasspumpe' },
  { id: 'ibc', nombre: 'IBC-Tank (Trinkwasser)', query: 'IBC Container 1000 Liter Lebensmittel gereinigt' },
  // Lebensmittel
  { id: 'notnahrung', nombre: 'Notnahrung / Notverpflegung', query: 'Notverpflegung Notration lange haltbar', page: G.nahrung },
  { id: 'trekkingnahrung', nombre: 'Trekkingnahrung', query: 'Trekkingnahrung Outdoor Gefriergetrocknet' },
  { id: 'dosenessen', nombre: 'Fertiggerichte in Dosen', query: 'Eintopf Dose Fertiggericht Vorrat' },
  { id: 'konserven', nombre: 'Konserven-Vorrat', query: 'Gemüse Konserven Vorratspack' },
  { id: 'huelsenfruechte', nombre: 'Hülsenfrüchte (Dose)', query: 'Kichererbsen Linsen Bohnen Dose' },
  { id: 'nudeln-reis', nombre: 'Nudeln & Reis', query: 'Reis Nudeln Vorratspack' },
  { id: 'haferflocken', nombre: 'Haferflocken', query: 'Haferflocken 3 kg' },
  { id: 'knaeckebrot', nombre: 'Knäckebrot', query: 'Knäckebrot Vorratspack' },
  { id: 'nuesse', nombre: 'Nüsse & Trockenobst', query: 'Nussmischung Trockenobst 1 kg' },
  { id: 'hartkaese-milch', nombre: 'H-Milch', query: 'H-Milch 1 Liter Karton' },
  { id: 'erdnussbutter', nombre: 'Erdnussbutter', query: 'Erdnussbutter 1 kg' },
  { id: 'speiseoel', nombre: 'Speiseöl', query: 'Rapsöl 1 Liter' },
  { id: 'dosenoeffner', nombre: 'Dosenöffner (manuell)', query: 'Dosenöffner manuell robust', asin: 'B000W9KPD6' },
  { id: 'besteck', nombre: 'Outdoor-Besteck', query: 'Outdoor Besteck Set' },
  { id: 'babynahrung', nombre: 'Säuglingsnahrung', query: 'Pre Milchnahrung Pulver' },
  { id: 'vitamine', nombre: 'Multivitamin', query: 'Multivitamin Tabletten Vorrat' },
  { id: 'vakuum', nombre: 'Vakuumierer', query: 'Vakuumiergerät Beutel' },
  { id: 'sauerstoffabsorber', nombre: 'Eimer & Sauerstoffabsorber', query: 'Vorratseimer Sauerstoffabsorber Mylarbeutel' },
  { id: 'getreidemuehle', nombre: 'Handmühle (Getreide)', query: 'Getreidemühle manuell' },
  { id: 'schnellkochtopf', nombre: 'Schnellkochtopf', query: 'Schnellkochtopf 6 Liter' },
  { id: 'saatgut', nombre: 'Saatgut (samenfest)', query: 'samenfestes Saatgut Gemüse Set' },
  { id: 'kuehlbox', nombre: 'Kühlbox', query: 'Kühlbox passiv 25 Liter' },
  { id: 'kuehlakkus', nombre: 'Kühlakkus', query: 'Kühlakkus groß' },
  // Kochen
  { id: 'campingkocher', nombre: 'Campingkocher', query: 'Campingkocher Gas Kartusche', asin: 'B09KNQL782', page: G.kocher },
  { id: 'gaskartuschen', nombre: 'Gaskartuschen', query: 'Gaskartusche Schraubventil 230g' },
  { id: 'brennholz', nombre: 'Brennholz & Anzünder', query: 'Kaminholz Anzünder' },
  // Gesundheit
  { id: 'verbandkasten', nombre: 'Verbandkasten (DIN 13157)', query: 'Verbandkasten DIN 13157 Erste Hilfe', page: G.eh },
  { id: 'pflaster', nombre: 'Pflaster & Wundverbände', query: 'Pflaster Sortiment Wundverband' },
  { id: 'desinfektion', nombre: 'Wunddesinfektion', query: 'Octenisept Wunddesinfektion' },
  { id: 'handschuhe-einmal', nombre: 'Einmalhandschuhe', query: 'Einmalhandschuhe Nitril' },
  { id: 'schere-pinzette', nombre: 'Verbandschere & Pinzette', query: 'Verbandschere Pinzette Set' },
  { id: 'fieberthermometer', nombre: 'Fieberthermometer', query: 'Fieberthermometer digital' },
  { id: 'schmerzmittel', nombre: 'Schmerz- und Fiebermittel (Apotheke)', query: 'Paracetamol Ibuprofen Hausapotheke' },
  { id: 'elektrolyte', nombre: 'Elektrolytlösung', query: 'Elektrolyt Pulver Durchfall Oralpaedon' },
  { id: 'rettungsdecke', nombre: 'Rettungsdecke', query: 'Rettungsdecke Gold Silber 10 Stück', asin: 'B0D81DLGXY' },
  { id: 'decke', nombre: 'Wolldecke', query: 'Wolldecke warm' },
  { id: 'schlafsack', nombre: 'Schlafsack (Komfort -5 °C)', query: 'Schlafsack Komfort -5 Grad Winter' },
  { id: 'biwaksack', nombre: 'Biwaksack', query: 'Biwaksack Notfall' },
  { id: 'ffp2', nombre: 'FFP2-Masken', query: 'FFP2 Masken CE 2163 Set' },
  { id: 'schutzbrille', nombre: 'Schutzbrille', query: 'Schutzbrille klar' },
  { id: 'pulsoximeter', nombre: 'Pulsoximeter', query: 'Pulsoximeter Finger' },
  { id: 'blutdruckmessgeraet', nombre: 'Blutdruckmessgerät', query: 'Blutdruckmessgerät Oberarm' },
  { id: 'jodtabletten', nombre: 'Informationen zu Jodtabletten (BBK)', query: 'Kaliumiodid Tabletten', href: 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Kerntechnische-Unfaelle/kerntechnische-unfaelle_node.html' },
  { id: 'zahnnotfall', nombre: 'Zahnnotfall-Set', query: 'Zahnnotfall Set Zahnfüllung' },
  // Kleidung
  { id: 'thermounterwaesche', nombre: 'Thermounterwäsche', query: 'Thermounterwäsche Merino Set' },
  { id: 'regenjacke', nombre: 'Regenjacke', query: 'Regenjacke wasserdicht Herren Damen' },
  { id: 'wanderschuhe', nombre: 'Wanderschuhe', query: 'Wanderschuhe wasserdicht' },
  { id: 'gummistiefel', nombre: 'Gummistiefel / Wathose', query: 'Gummistiefel hoch Watstiefel' },
  { id: 'arbeitshandschuhe', nombre: 'Arbeitshandschuhe', query: 'Arbeitshandschuhe schnittfest' },
  { id: 'warnweste', nombre: 'Warnweste', query: 'Warnweste EN ISO 20471' },
  // Hygiene
  { id: 'feuchttuecher', nombre: 'Feuchttücher', query: 'Feuchttücher Hygiene Großpackung' },
  { id: 'desinfektionsgel', nombre: 'Handdesinfektion', query: 'Händedesinfektion Gel 500 ml' },
  { id: 'seife', nombre: 'Seife', query: 'Seife Stück Vorrat' },
  { id: 'toilettenpapier', nombre: 'Toilettenpapier', query: 'Toilettenpapier Großpackung' },
  { id: 'taschentuecher', nombre: 'Taschentücher', query: 'Taschentücher Großpackung' },
  { id: 'damenhygiene', nombre: 'Damenhygiene-Artikel', query: 'Tampons Binden Vorratspack' },
  { id: 'windeln', nombre: 'Windeln', query: 'Windeln Großpackung' },
  { id: 'zahnpflege', nombre: 'Zahnpflege', query: 'Zahnbürste Zahnpasta Vorrat' },
  { id: 'notklo', nombre: 'Camping-Toilette / Eimer-WC', query: 'Campingtoilette Eimer Toilette Notfall', page: '/ausruestung/notfalltoilette/' },
  { id: 'toilettenbeutel', nombre: 'Toiletten-Beutel mit Granulat', query: 'Notfall Toilettenbeutel Gelierpulver' },
  { id: 'muellbeutel', nombre: 'Müllbeutel (stark)', query: 'Müllsäcke 120 Liter reißfest' },
  { id: 'chlorreiniger', nombre: 'Chlorreiniger', query: 'Chlorreiniger Desinfektion' },
  { id: 'solardusche', nombre: 'Solardusche', query: 'Campingdusche Solar 20 Liter' },
  { id: 'wascheimer', nombre: 'Handwaschmaschine', query: 'Handwaschmaschine Camping Eimer' },
  { id: 'waescheleine', nombre: 'Wäscheleine', query: 'Wäscheleine Camping' },
  { id: 'eimer', nombre: 'Eimer mit Deckel', query: 'Eimer mit Deckel 20 Liter' },
  { id: 'reinigungsmittel', nombre: 'Reinigungsmittel & Lappen', query: 'Reinigungsmittel Putzlappen Vorrat' },
  // Sicherheit
  { id: 'co-melder', nombre: 'CO-Melder', query: 'CO Melder Kohlenmonoxid Warnmelder', asin: 'B00Y8DOSXA', page: G.co },
  { id: 'rauchmelder', nombre: 'Rauchmelder (DIN 14604)', query: 'Rauchmelder 10 Jahre Batterie DIN 14604' },
  { id: 'feuerloescher', nombre: 'Feuerlöscher / Löschspray', query: 'Feuerlöscher 2 kg ABC Haushalt' },
  { id: 'loeschdecke', nombre: 'Löschdecke', query: 'Löschdecke Küche' },
  { id: 'fluchtleiter', nombre: 'Fluchtleiter', query: 'Brandschutz Fluchtleiter' },
  { id: 'sandsack', nombre: 'Sandsäcke / Hochwasserbarriere', query: 'Sandsäcke leer Hochwasserschutz' },
  { id: 'tauchpumpe', nombre: 'Schmutzwasser-Tauchpumpe', query: 'Schmutzwasserpumpe Tauchpumpe' },
  { id: 'rueckstauklappe', nombre: 'Rückstausicherung', query: 'Rückstauklappe Kellerfenster Schutz' },
  { id: 'schloss', nombre: 'Zusatzschloss / Türsicherung', query: 'Tür Zusatzschloss Türsicherung' },
  { id: 'alarm', nombre: 'Alarmanlage', query: 'Alarmanlage Funk Wohnung' },
  { id: 'kamera', nombre: 'Überwachungskamera', query: 'Überwachungskamera Akku Außen' },
  { id: 'bewegungsmelder', nombre: 'Solarlampe mit Bewegungsmelder', query: 'Solar Bewegungsmelder Außenlampe' },
  { id: 'tresor', nombre: 'Feuerfeste Dokumentenbox', query: 'feuerfeste Dokumentenbox' },
  { id: 'faraday', nombre: 'Faraday-Beutel', query: 'Faraday Tasche Beutel' },
  { id: 'verschluesselter-stick', nombre: 'Verschlüsselter USB-Stick', query: 'USB-Stick verschlüsselt Hardware AES' },
  { id: 'externe-festplatte', nombre: 'Externe Festplatte', query: 'externe Festplatte 2 TB' },
  { id: 'fido-key', nombre: 'FIDO2-Sicherheitsschlüssel', query: 'FIDO2 Sicherheitsschlüssel YubiKey' },
  // Rucksack & Ausrüstung
  { id: 'rucksack', nombre: 'Rucksack (40–50 l)', query: 'Trekkingrucksack 45 Liter' },
  { id: 'kinderrucksack', nombre: 'Kinderrucksack', query: 'Kinderrucksack 15 Liter' },
  { id: 'packsack', nombre: 'Wasserdichter Packsack', query: 'Packsack wasserdicht 20 Liter' },
  { id: 'taschenmesser', nombre: 'Taschenmesser / Multitool', query: 'Taschenmesser Victorinox', asin: 'B000IAZDEU' },
  { id: 'panzerband', nombre: 'Gewebeband', query: 'Gewebeband Duct Tape' },
  { id: 'kabelbinder', nombre: 'Kabelbinder', query: 'Kabelbinder Set' },
  { id: 'plane', nombre: 'Plane / Tarp', query: 'Tarp Plane Outdoor' },
  { id: 'werkzeug', nombre: 'Werkzeug-Set', query: 'Werkzeug Set kompakt' },
  { id: 'notizbuch', nombre: 'Notizbuch (wasserfest)', query: 'wasserfestes Notizbuch Bleistift' },
  { id: 'etiketten', nombre: 'Etiketten', query: 'Etiketten Aufkleber wasserfest' },
  // Tiere
  { id: 'futternapf', nombre: 'Faltnapf', query: 'Faltnapf Hund Reise' },
  { id: 'transportbox', nombre: 'Transportbox', query: 'Transportbox Katze Hund' },
  { id: 'tierfutter', nombre: 'Trockenfutter (Vorrat)', query: 'Hundefutter Katzenfutter Trocken Vorrat' },
  { id: 'katzenstreu', nombre: 'Katzenstreu', query: 'Katzenstreu 20 Liter' },
  { id: 'tier-apotheke', nombre: 'Erste-Hilfe-Set für Tiere', query: 'Erste Hilfe Set Hund Katze' },
  { id: 'tier-tag', nombre: 'Haustier-Aufkleber „Tier im Haus“', query: 'Aufkleber Tiere im Haus Notfall' },
  { id: 'tier-gps', nombre: 'GPS-Tracker für Haustiere', query: 'GPS Tracker Hund Katze' },
  // Familie / Pflege
  { id: 'spielzeug', nombre: 'Spiele & Bücher', query: 'Kartenspiele Brettspiele Kinder reisetauglich' },
  { id: 'gehstock', nombre: 'Ersatz-Gehhilfe', query: 'Gehstock Rollator Ersatz' },
  { id: 'schnuller-flaschen', nombre: 'Babyflaschen & Sauger', query: 'Babyflasche Sauger Ersatz' },
  // Prepper
  { id: 'kw-funk', nombre: 'Amateurfunk-Transceiver (KW)', query: 'Amateurfunk KW Transceiver' },
  { id: 'sdr', nombre: 'SDR-Empfänger', query: 'RTL-SDR Empfänger' },
  { id: 'satcom', nombre: 'Satelliten-Messenger', query: 'Garmin inReach Satelliten Kommunikator' },
  { id: 'solaranlage', nombre: 'Inselanlage Solar-Set', query: 'Solar Inselanlage Set Wechselrichter' },
  { id: 'lifepo4', nombre: 'LiFePO4-Akku', query: 'LiFePO4 Akku 12V 100Ah' },
  { id: 'wechselrichter', nombre: 'Wechselrichter (Sinus)', query: 'Sinus Wechselrichter 12V 1000W' },
  { id: 'laderegler', nombre: 'MPPT-Laderegler', query: 'MPPT Laderegler 12V 30A' },
  { id: 'kanister-sprit', nombre: 'Benzinkanister', query: 'Benzinkanister 10 Liter Metall' },
  { id: 'gasmaske', nombre: 'Atemschutz-Vollmaske', query: 'Vollmaske Atemschutz ABEK P3' },
  { id: 'dosimeter', nombre: 'Strahlungsmessgerät', query: 'Geigerzähler Strahlungsmessgerät' },
  { id: 'schutzanzug', nombre: 'Einweg-Schutzanzug', query: 'Schutzanzug Einweg Typ 5/6' },
  { id: 'hepa', nombre: 'HEPA-Luftreiniger', query: 'HEPA Luftreiniger H13' },
  { id: 'co2-messgeraet', nombre: 'CO₂-Messgerät', query: 'CO2 Messgerät Ampel' },
  { id: 'starlink', nombre: 'Starlink', query: 'Starlink Mini', href: 'https://www.starlink.com/de' },
  { id: 'wassertank', nombre: 'Wassertank', query: 'Wassertank 1000 Liter' },
  { id: 'akku-ventilator', nombre: 'Ventilator (12 V / Akku)', query: 'Akku Ventilator tragbar' },
  { id: 'sonnenschutz', nombre: 'Außenrollo / Sonnenschutz', query: 'Hitzeschutz Folie Fenster Außen' },
  { id: 'thermovorhang', nombre: 'Thermovorhänge', query: 'Thermovorhang Verdunkelung' },
  { id: 'dichtband', nombre: 'Dichtungsband für Fenster', query: 'Fensterdichtung Dichtband selbstklebend' },
  { id: 'notheizung', nombre: 'Gas-Heizstrahler (mit Sicherheitseinrichtung)', query: 'Gasheizer Innenraum Sauerstoffmangelsicherung' },
  { id: 'teppich', nombre: 'Teppich / Isoliermatten', query: 'Isomatte Boden Kälteschutz' },
  { id: 'dokumententasche', nombre: 'Wasserfeste Taschen für Papiere', query: 'wasserdichte Dokumententasche' },
  { id: 'thermoskanne', nombre: 'Thermoskanne (1 Liter)', query: 'Thermoskanne 1 Liter Edelstahl' },
  { id: 'kochgeschirr', nombre: 'Kochgeschirr-Set für den Campingkocher', query: 'Camping Kochgeschirr Set Edelstahl' },
  { id: 'stabkerzen', nombre: 'Stabkerzen und Kerzenhalter', query: 'Stabkerzen Set Kerzenhalter' },
  { id: 'notfallkerze', nombre: 'Langzeit-Notkerzen', query: 'Notkerze Langzeitkerze Brenndauer' },
  { id: 'wechselkleidung', nombre: 'Funktionskleidung und Wollsocken', query: 'Wollsocken Funktionsunterwäsche' },
  { id: 'sonnencreme', nombre: 'Sonnencreme LSF 50', query: 'Sonnencreme LSF 50' },
  { id: 'mueckenschutz', nombre: 'Insektenschutz', query: 'Insektenschutz Mückenspray' },
  { id: 'kuehltuch', nombre: 'Kühltuch / Kühlweste', query: 'Kühltuch Hitze' },
  { id: 'schneeschaufel', nombre: 'Schneeschaufel (Auto)', query: 'Schneeschaufel Auto Klappspaten' },
  { id: 'streusalz', nombre: 'Streugut (Splitt oder Streusalz)', query: 'Streugut Splitt Winter' },
  { id: 'eiskratzer', nombre: 'Eiskratzer & Enteiser', query: 'Eiskratzer Enteiser Auto' },
  { id: 'starthilfe', nombre: 'Starthilfegerät', query: 'Starthilfegerät Auto Powerbank' },
  { id: 'warndreieck', nombre: 'Warndreieck & Warnweste', query: 'Warndreieck Warnweste Set' },
  { id: 'kinderbuch', nombre: 'Spiele und Bücher ohne Strom', query: 'Kartenspiele Gesellschaftsspiele Kinder' },
  { id: 'kartenspiel', nombre: 'Kartenspiele', query: 'Kartenspiel Skat Mau Mau' },
  { id: 'tragetuch', nombre: 'Tragetuch / Kindertrage', query: 'Tragetuch Baby' },
  { id: 'schnuller', nombre: 'Schnuller & Fläschchen', query: 'Babyflasche Schnuller Set' },
];

const BY_ID: Record<string, Rec> = Object.fromEntries(RECOMENDADOS.map((r) => [r.id, r]));

/** Produkte zu einem Checklistenpunkt (Feld `rec`: ID oder Liste von IDs). Unbekannte IDs lassen den Build scheitern. */
export function recsById(ids?: string | string[]): Rec[] {
  if (!ids) return [];
  return (Array.isArray(ids) ? ids : [ids]).map((id) => {
    const r = BY_ID[id];
    if (!r) throw new Error(`Unbekannte Produkt-ID in rec: ${id}`);
    return r;
  });
}

/** Nur verifizierte /dp/ASIN-Links oder offizielle Seiten. Ohne ASIN: kein Amazon-Link (keine Suchlinks mehr, seit 17.12.2026). */
export function recAmazonHref(r: Rec): string | undefined {
  return r.href ?? (r.asin ? amazonAsinUrl(r.asin) : undefined);
}
export function recIsAffiliate(r: Rec) {
  return !r.href;
}
export function recRel(r?: Rec) {
  if (r && !recIsAffiliate(r)) return 'noopener noreferrer';
  return 'sponsored nofollow noopener';
}
