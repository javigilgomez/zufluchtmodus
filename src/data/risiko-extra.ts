/**
 * Eigener Inhalt für die Vorsorge-Seiten /vorsorge/nach-risiko/<risiko>/.
 * Ziel: jede Seite beantwortet "Was bereithalten, BEVOR es passiert?" und unterscheidet sich vom Krisen-Playbook
 * (/notfall/<risiko>/ = "Was tun, wenn es passiert?"). Keine erfundenen Zahlen; Quellen stehen auf der Seite.
 * Risiken ohne Eintrag hier zeigen per canonical auf ihr Playbook und stehen nicht in der Sitemap (CANONICAL_TO_PLAYBOOK).
 */
export interface RisikoExtra {
  title?: string;
  description?: string;
  sections: { h2: string; html: string }[];
  faq: { q: string; a: string }[];
  /** Datum der letzten inhaltlichen Änderung dieser Seite (Standard: reviewed). */
  updated?: string;
}

/** Dünne Seiten, die inhaltlich im Playbook aufgehen: canonical auf das Playbook, nicht in der Sitemap. */
export const CANONICAL_TO_PLAYBOOK = ['chemieunfall', 'kerntechnischer-unfall', 'pandemie', 'sonnensturm', 'waldbrand'];

export const RISIKO_EXTRA: Record<string, RisikoExtra> = {
  hitzewelle: {
    sections: [
      {
        h2: 'Notfallkühlung: bei Hitzschlag und wenn der Strom ausfällt',
        html: `<p><strong>Notfallkühlung bei Hitzschlag oder Hitzeerschöpfung:</strong> Bei Verwirrtheit, Bewusstseinstrübung, heißer trockener Haut oder Krampfanfällen sofort die <a href="/notrufnummern/">112</a> rufen. Bis der Rettungsdienst kommt: die Person in den Schatten oder einen kühlen Raum bringen, enge Kleidung öffnen, Haut mit feuchten Tüchern kühlen und Luft zufächeln. Ist die Person bei Bewusstsein und kann schlucken, kühles (nicht eiskaltes) Wasser in kleinen Schlucken geben. Bei Bewusstlosigkeit mit normaler Atmung: stabile Seitenlage.</p>
<p><strong>Was Sie dafür vorher bereithalten:</strong> Kühlakkus im Gefrierfach, eine Sprühflasche, Tücher, einen batteriebetriebenen Ventilator und ein Thermometer. Für Säuglinge, Ältere und chronisch Kranke lohnt ein Hitzeplan mit der Hausarztpraxis, besonders wenn Medikamente den Wasserhaushalt beeinflussen.</p>
<p><strong>Notfallkühlung bei Stromausfall:</strong> Kühlschrank und Gefriertruhe geschlossen halten, dann bleiben sie noch einige Stunden kalt (Details im Ratgeber <a href="/notfall/stromausfall/kuehlschrank-gefriertruhe/">Kühlschrank bei Stromausfall</a>). Eine Kühlbox mit vorgefrorenen Kühlakkus überbrückt Medikamente wie Insulin. Wie lange eine <a href="/rechner/powerstation-rechner/">Powerstation</a> einen Kühlschrank versorgt, rechnen Sie mit unserem Rechner aus. Alles Weitere steht im <a href="/notfall/hitzewelle/">Hitzewelle-Ratgeber</a>.</p>`,
      },
      {
        h2: 'Ab wann der Deutsche Wetterdienst vor Hitze warnt',
        html: `<p>Der Deutsche Wetterdienst (DWD) warnt nicht nach der Lufttemperatur, sondern nach der <strong>gefühlten Temperatur</strong>: Eine Warnung vor starker Wärmebelastung gibt es bei einer gefühlten Temperatur ab 32 °C, vor extremer Wärmebelastung ab 38 °C. Das berücksichtigt auch Sonne, Wind und Luftfeuchte. Die Warnungen kommen über die <a href="/warn-apps/">Warn-Apps</a> und die Warn-App des DWD. Besonders gefährdet sind Säuglinge, Ältere, chronisch Kranke und Menschen, die im Freien arbeiten.</p>`,
      },
    ],
    faq: [
      { q: 'Was ist Notfallkühlung bei einem Hitzschlag?', a: 'Notfallkühlung heißt, die Körpertemperatur so schnell wie möglich zu senken, bis der Rettungsdienst da ist: 112 rufen, Person in den Schatten bringen, Kleidung öffnen, Haut mit feuchten Tüchern kühlen und Luft zufächeln. Kühles Wasser nur geben, wenn die Person bei Bewusstsein ist und schlucken kann.' },
      { q: 'Was brauche ich zu Hause für die Notfallkühlung?', a: 'Kühlakkus im Gefrierfach, Tücher, eine Sprühflasche, einen Ventilator mit Batterie oder Akku und ein Fieberthermometer. Für Medikamente, die gekühlt werden müssen, eine Kühlbox.' },
      { q: 'Ab wann warnt der DWD vor Hitze?', a: 'Bei einer gefühlten Temperatur ab 32 °C vor starker und ab 38 °C vor extremer Wärmebelastung. Entscheidend ist also nicht allein die Lufttemperatur.' },
    ],
  },

  stromausfall: {
    title: 'Stromausfall Vorsorge: Checkliste und was man wirklich braucht',
    description: 'Was braucht man bei einem Stromausfall? Checkliste nach Zeitraum (erste Stunden, 3 Tage, 10 Tage), was zu Hause ausfällt und womit Sie vorsorgen. Mit BBK-Quellen.',
    sections: [
      {
        h2: 'Was bei einem Stromausfall zu Hause ausfällt',
        html: `<p>Ein Stromausfall betrifft mehr als das Licht. Je länger er dauert, desto mehr Geräte fehlen, die man sonst nicht bemerkt:</p>
<ul>
<li><strong>Heizung:</strong> Auch Gas-, Öl- und Pelletheizungen brauchen Strom für Pumpe und Steuerung.</li>
<li><strong>Wasser:</strong> In höheren Gebäuden sorgen Druckerhöhungspumpen für den Wasserdruck. Fallen sie aus, kommt oben irgendwann nichts mehr an.</li>
<li><strong>Kühlung:</strong> Kühlschrank und Gefriertruhe halten die Kälte nur für Stunden (<a href="/notfall/stromausfall/kuehlschrank-gefriertruhe/">Tabelle und Tipps</a>).</li><li><strong>Wärme im Winter:</strong> ein Raum, Schichten, Schlafsack und CO-Melder (<a href="/notfall/stromausfall/heizen-ohne-strom-winter/">Heizen ohne Strom</a>).</li><li><strong>Notstrom:</strong> wie viel Wh Sie brauchen (<a href="/notfall/stromausfall/powerstation-stromausfall-kaufberatung/">Powerstation-Kaufberatung</a>).</li><li><strong>Wissen ohne Netz:</strong> Karten, Erste Hilfe und Anleitungen auf einer eigenen Platte (<a href="/notfall/stromausfall/offline-notfall-festplatte/">Offline-Notfall-Festplatte, Prepper-Level</a>).</li>
<li><strong>Kommunikation:</strong> Router, schnurlose Telefone und die Mobilfunknetze fallen je nach Dauer aus oder sind überlastet. Mit einem <a href="/ausruestung/kurbelradio/">Batterie- oder Kurbelradio</a> bleiben Sie informiert.</li>
<li><strong>Bezahlen und Tanken:</strong> Kartenzahlung, Geldautomaten und Zapfsäulen funktionieren ohne Strom nicht. Etwas <a href="/vorsorge/dokumente-bargeld/">Bargeld in kleinen Scheinen</a> hilft.</li>
<li><strong>Elektrische Türen und Aufzüge:</strong> Garagentore, Türöffner und Aufzüge lassen sich ohne Notstrom nicht bedienen.</li>
</ul>`,
      },
      {
        h2: 'Checkliste nach Dauer: Was braucht man wann?',
        html: `<p>Die Tabelle ordnet die Vorsorge nach der Dauer des Ausfalls. Wer die erste Zeile erledigt hat, ist für die häufigsten Fälle gerüstet. Die BBK-Empfehlung für Lebensmittel und Wasser orientiert sich an 10 Tagen (<a href="/notvorrat/">Notvorrat-Liste</a>).</p>
<table>
<thead><tr><th>Dauer</th><th>Was Sie brauchen</th><th>Mehr dazu</th></tr></thead>
<tbody>
<tr><td>Erste Stunden</td><td>Stirnlampe pro Person, Batterien, geladenes Handy und Powerbank, Bargeld</td><td><a href="/ausruestung/stirnlampen/">Stirnlampen</a>, <a href="/ausruestung/powerbank/">Powerbank</a></td></tr>
<tr><td>Ein Tag</td><td>Radio ohne Strom, Wasser (2 Liter pro Person), Essen ohne Kochen, Decken</td><td><a href="/ausruestung/kurbelradio/">Kurbelradio</a></td></tr>
<tr><td>Drei Tage</td><td>Kochmöglichkeit im Freien oder mit guter Belüftung, Hygiene, Medikamente, CO-Melder</td><td><a href="/ausruestung/campingkocher/">Campingkocher</a>, <a href="/ausruestung/co-melder/">CO-Melder</a></td></tr>
<tr><td>Bis 10 Tage</td><td>Wasser 20 Liter pro Person, Lebensmittelvorrat, Notfalltoilette, Powerstation für Router, Handy und Kühlbox</td><td><a href="/ausruestung/powerstation/">Powerstation</a>, <a href="/ausruestung/notfalltoilette/">Notfalltoilette</a></td></tr>
</tbody>
</table>
<p>Wie lange eine <a href="/rechner/powerstation-rechner/">Powerstation</a> bei Ihren Geräten reicht, zeigt der Rechner. Das fertige Set zum Abhaken finden Sie im Bereich <a href="/downloads/">Downloads</a> (PDF Stromausfall-Basis-Set).</p>`,
      },
      {
        h2: 'Wie wahrscheinlich ist ein längerer Stromausfall?',
        html: `<p>Das deutsche Stromnetz zählt zu den zuverlässigsten in Europa. Nach der Bundesnetzagentur lag die durchschnittliche Nichtverfügbarkeit von Strom 2024 bei 11,7 Minuten je Letztverbraucher. Dieser Wert enthält jedoch keine Ereignisse höherer Gewalt wie extreme Unwetter und sagt nichts über einzelne Gebiete. Die Vorsorge gilt deshalb nicht dem Durchschnitt, sondern dem seltenen, regionalen Ausfall über viele Stunden oder Tage, etwa nach Sturm, Hochwasser, Kabelschäden oder Sabotage.</p>`,
      },
    ],
    faq: [
      { q: 'Was braucht man bei einem Stromausfall mindestens?', a: 'Licht (Stirn- oder Taschenlampe), ein Radio ohne Netzstrom, eine geladene Powerbank, Trinkwasser, Essen, das Sie nicht kochen müssen, Bargeld und für Warnungen ein geladenes Handy. Danach folgen Kochen ohne Strom, Hygiene und Medikamente.' },
      { q: 'Wie oft fällt in Deutschland der Strom aus?', a: 'Nach den Zahlen der Bundesnetzagentur waren Letztverbraucher 2024 im Durchschnitt 11,7 Minuten ohne Strom, im Jahr davor 12,8 Minuten. Das ist ein Durchschnittswert ohne Ereignisse höherer Gewalt. Einzelne Gebiete können deutlich länger betroffen sein.' },
      { q: 'Wie lange sollte ich für einen Stromausfall vorsorgen?', a: 'Das BBK empfiehlt einen Vorrat an Lebensmitteln und Wasser für zehn Tage, als Minimum gelten drei Tage. Für Licht, Radio und Handy reichen Batterien und Powerbank, für längere Ausfälle lohnt eine Powerstation.' },
    ],
    updated: '2026-12-17',
  },

  trinkwasserausfall: {
    title: 'Trinkwasserausfall Vorsorge: Checkliste und Wasservorrat im Haus',
    description: 'So bereiten Sie sich auf einen Trinkwasserausfall vor: Checkliste für Vorrat, Behälter, Aufbereitung und Hygiene, was Kommunen im Ernstfall organisieren und wie Sie Ihre Notwasserquelle finden.',
    sections: [
      {
        h2: 'Vorsorge im Haus: Was Sie vor einem Ausfall regeln',
        html: `<p>Was bei einem Ausfall oder einem Abkochgebot zu tun ist, steht im Ratgeber <a href="/notfall/trinkwasserausfall/">Trinkwasser im Notfall</a>. Diese Seite zeigt, was Sie <strong>vorher</strong> erledigen:</p>
<ol>
<li><strong>Vorrat anlegen:</strong> Das BBK empfiehlt 2 Liter pro Person und Tag zum Trinken und Kochen, für zehn Tage also 20 Liter. Die Mengen und Behälter erklärt der Ratgeber <a href="/vorsorge/wasser/">Wasservorrat anlegen</a>.</li>
<li><strong>Wasserhahn und Hauptabsperrhahn finden:</strong> Wissen Sie, wo Ihr Hauptabsperrhahn sitzt? Bei einem Rohrbruch oder einer Verunreinigung drehen Sie damit das Haus ab.</li>
<li><strong>Behälter vorbereiten:</strong> Zwei bis drei saubere, lebensmittelechte Kanister oder Wasserbehälter reichen, um bei einer Warnung noch schnell Wasser einzufüllen. Wie Sie sie reinigen und wie lange das Wasser hält, steht unter <a href="/ausruestung/wasser-lagern/">Wasser lagern: Kanister und Haltbarkeit</a>.</li>
<li><strong>Aufbereitung ohne Strom:</strong> Ein <a href="/ausruestung/wasserfilter/">Wasserfilter</a> oder Chlordioxid-Tabletten ergänzen das Abkochen, falls Kocher oder Gas ausfallen.</li>
<li><strong>Hygiene sichern:</strong> Feuchttücher, Seife, Desinfektionsgel und eine <a href="/ausruestung/notfalltoilette/">Notfalltoilette</a> sparen Wasser.</li>
</ol>`,
      },
      {
        h2: 'Was Kommune und Wasserversorger im Ernstfall vorsehen',
        html: `<p>Fällt die öffentliche Versorgung länger aus, sind Kommunen und Wasserversorger auf Notversorgung vorbereitet. Das kann zum Beispiel die Verteilung über Tankwagen, Wasserbeutel oder Verteilstellen sein. Zur Notwasserversorgung gehören in vielen Orten außerdem Notbrunnen. Wo es bei Ihnen Verteilstellen oder Notbrunnen gibt, erfahren Sie bei Ihrer Gemeinde oder dem Wasserversorger, und im Ernstfall über <a href="/warn-apps/">Warn-Apps</a> und Radio. Notieren Sie sich die Adresse im Voraus auf Papier, denn mit leerem Akku hilft Ihnen die Website nicht.</p>
<p>Für den Alltag lohnt sich außerdem: Nach einem Ausfall oder längerem Stillstand das Wasser im Haus kurz ablaufen lassen, bevor Sie es trinken, wenn der Versorger nichts anderes sagt. Folgen Sie immer den Hinweisen des Wasserversorgers, etwa einem Abkochgebot.</p>`,
      },
      {
        h2: 'Wie viel Wasser brauchen Sie für was?',
        html: `<table>
<thead><tr><th>Zweck</th><th>Richtwert pro Person und Tag</th></tr></thead>
<tbody>
<tr><td>Trinken</td><td>etwa 1,5 Liter</td></tr>
<tr><td>Kochen</td><td>etwa 0,5 Liter</td></tr>
<tr><td>Zusammen (BBK-Empfehlung)</td><td>2 Liter, für 10 Tage 20 Liter</td></tr>
<tr><td>Hygiene (Hände, Zähne, WC-Spülung)</td><td>zusätzlich, je nach Lage 2 bis 5 Liter oder Brauchwasser</td></tr>
</tbody>
</table>
<p>Die 2 Liter stammen vom BBK. Für Hygiene und Spülung geben wir einen Richtwert an, den Sie mit Brauchwasser (Regentonne, Badewanne vorab gefüllt) decken können. Brauchwasser ist kein Trinkwasser.</p>`,
      },
    ],
    faq: [
      { q: 'Wie bereite ich mich auf einen Trinkwasserausfall vor?', a: 'Legen Sie einen Vorrat von 2 Litern pro Person und Tag an (für zehn Tage 20 Liter), halten Sie saubere Behälter bereit, kennen Sie Ihren Hauptabsperrhahn und planen Sie Aufbereitung (Abkochen, Filter, Chlordioxid) und Hygiene ohne Leitungswasser ein.' },
      { q: 'Wo bekomme ich Wasser, wenn die Leitung ausfällt?', a: 'Kommunen und Wasserversorger richten bei längeren Ausfällen Verteilstellen ein oder liefern per Tankwagen. Wo, erfahren Sie über Radio, Warn-Apps, die Website der Gemeinde oder des Wasserversorgers. Fragen Sie vorab, ob es in Ihrer Nähe Notbrunnen gibt.' },
      { q: 'Was ist der Unterschied zwischen Trinkwasserausfall und Abkochgebot?', a: 'Beim Ausfall kommt kein Wasser aus der Leitung. Beim Abkochgebot fließt es, darf aber nur nach Abkochen getrunken oder zum Kochen verwendet werden, weil Keime möglich sind. Im Ratgeber Trinkwasserausfall steht, wie Sie es richtig machen.' },
    ],
    updated: '2026-12-17',
  },

  evakuierung: {
    title: 'Evakuierung vorbereiten: Checkliste, Notgepäck und Familienplan',
    description: 'Evakuierung vorbereiten: Was Sie vorab festlegen (Treffpunkt, Ziel, Kontakte), Notgepäck-Checkliste mit Dokumenten, Haustiere und Pflege, und wie ein Evakuierungsplan für die Familie aussieht.',
    sections: [
      {
        h2: 'Vorbereitung vor der Evakuierung: Das legen Sie vorher fest',
        html: `<p>Bei einer Evakuierung bleibt oft wenig Zeit. Entscheidungen, die Sie vorher getroffen haben, sparen im Ernstfall Minuten. Klären Sie mit allen im Haushalt:</p>
<ul>
<li><strong>Wohin?</strong> Ein erstes Ziel (Verwandte oder Freunde außerhalb des Gefahrengebiets) und ein zweites, falls die Route gesperrt ist. Die Behörden nennen im Ernstfall zusätzlich Sammelstellen und Notunterkünfte.</li>
<li><strong>Wo treffen wir uns?</strong> Ein Treffpunkt in der Nähe der Wohnung und einer im Stadtteil, falls das Haus nicht mehr erreichbar ist.</li>
<li><strong>Wer ruft wen an?</strong> Eine Kontaktperson außerhalb Ihrer Region, bei der sich alle melden. Die Nummern stehen auf Papier im Notgepäck.</li>
<li><strong>Wer nimmt was?</strong> Wer packt die Dokumente, wer holt Kinder, wer kümmert sich um Haustiere oder Angehörige mit Pflegebedarf?</li>
<li><strong>Wie kommen wir weg?</strong> Auto mit mindestens halbem Tank, Fahrräder oder ÖPNV als Alternative, falls Straßen blockiert sind. Wer kein Auto hat, spricht mit Nachbarn über Mitfahrgelegenheiten.</li>
</ul>
<p>Wie Sie das als Familie durchspielen, zeigt der Ratgeber <a href="/notfall/evakuierung/evakuierungsuebung/">Evakuierungsübung und Evakuierungsplan für zu Hause</a>.</p>`,
      },
      {
        h2: 'Notgepäck: Dokumente und Wichtiges im Detail',
        html: `<p>Der Notfallrucksack enthält Wasser, Essen, Kleidung und Hygiene, die Liste finden Sie unter <a href="/vorsorge/notfallrucksack/">Notfallrucksack</a>. Für die Dokumente empfiehlt sich eine wasserdichte Mappe, die Sie im Ernstfall in einem Griff haben:</p>
<ul>
<li>Personalausweis oder Reisepass, Geburts- und Heiratsurkunde (Kopien), Impfpass</li>
<li>Versicherungsnachweise (Hausrat, Kranken- und Haftpflichtversicherung) und Bankkarten</li>
<li>Medikamentenplan, Rezepte und der Medikamentenvorrat für mindestens eine Woche</li>
<li>Bargeld in kleinen Scheinen, Notizzettel mit Telefonnummern</li>
<li>Ein USB-Stick mit Scans der Unterlagen (verschlüsselt, falls möglich)</li>
</ul>
<p>Mehr dazu unter <a href="/vorsorge/dokumente-bargeld/">Dokumente und Bargeld</a>.</p>`,
      },
      {
        h2: 'Wann Evakuierungen in Deutschland typisch sind',
        html: `<p>Evakuierungen sind in Deutschland selten groß, aber nicht ungewöhnlich. Typische Anlässe sind die Entschärfung von Weltkriegsbomben (meist für wenige Stunden), Hochwasser, Großbrände, Chemie- oder Gefahrstoffunfälle und Gasaustritt. Bei einer Bombenentschärfung dürfen Sie meist nach Freigabe zurück. Bei Hochwasser kann es Tage dauern. Entsprechend verschieden ist das Gepäck: Für einen Tag reicht die Mappe mit Dokumenten und Medikamenten, für mehrere Tage brauchen Sie den Rucksack.</p>`,
      },
    ],
    faq: [
      { q: 'Wie bereite ich mich auf eine Evakuierung vor?', a: 'Legen Sie Ziel, Treffpunkt und Kontaktperson fest, packen Sie einen Notfallrucksack und eine Dokumentenmappe, halten Sie das Auto mindestens halb voll und üben Sie einmal im Jahr, wie Sie in zehn Minuten das Haus verlassen.' },
      { q: 'Was gehört ins Notgepäck für eine Evakuierung?', a: 'Dokumente (Ausweis, Versicherungen, Impfpass), Medikamente mit Plan, Bargeld, Wasser und Essen für den ersten Tag, warme Kleidung, Powerbank, Radio, Taschenlampe und Hygieneartikel. Für Kinder und Haustiere kommt eigenes Gepäck dazu.' },
      { q: 'Wie lange dauert eine Evakuierung?', a: 'Das hängt vom Anlass ab: Bei einer Bombenentschärfung meist wenige Stunden, bei Hochwasser oder einem Großbrand können es Tage sein. Gehen Sie erst zurück, wenn die Behörden das Gebiet freigeben.' },
    ],
  },

  verteidigungsfall: {
    title: 'Vorbereitung auf Krieg und Krise zu Hause: Checkliste ohne Panik',
    description: 'Wie bereite ich mich zu Hause auf eine Kriegs- oder Krisenlage vor? Sachliche Checkliste nach BBK: Warnung, Schutz suchen, Notvorrat, Bargeld, Information und ein ruhiger Umgang mit Sorgen.',
    sections: [
      {
        h2: 'Was „Verteidigungsfall“ bedeutet und was nicht',
        html: `<p>Der Verteidigungsfall ist ein rechtlicher Begriff: Er wird nach Artikel 115a des Grundgesetzes vom Bundestag mit Zweidrittelmehrheit festgestellt, wenn Deutschland mit Waffengewalt angegriffen wird oder ein solcher Angriff unmittelbar droht. Dass Behörden und das BBK heute zur Vorsorge raten, ist keine Vorhersage, sondern Vorsicht: Dieselben Vorräte und Pläne helfen auch bei Stromausfall, Cyberangriff oder Naturkatastrophe. Wer vorbereitet ist, kann ruhiger bleiben.</p>`,
      },
      {
        h2: 'Checkliste: Vorbereitung auf eine Krisenlage zu Hause',
        html: `<ol>
<li><strong>Gewarnt werden:</strong> <a href="/warn-apps/">NINA, Cell Broadcast und Radio</a> einrichten. Sirenensignale kennen: Ein auf- und abschwellender Heulton von einer Minute bedeutet „Gefahr, Radio einschalten und Informationen beachten“.</li>
<li><strong>Informiert bleiben:</strong> Ein <a href="/ausruestung/kurbelradio/">Radio ohne Strom</a>, geladene Powerbank, Papier mit wichtigen Nummern.</li>
<li><strong>Vorrat:</strong> Lebensmittel und Wasser für zehn Tage laut BBK, Medikamente, Hygiene (<a href="/notvorrat/">Notvorrat-Liste</a>, <a href="/rechner/notvorrat-rechner/">Notvorrat-Rechner</a>).</li>
<li><strong>Geld und Dokumente:</strong> Bargeld in kleinen Scheinen, Dokumentenmappe (<a href="/vorsorge/dokumente-bargeld/">Dokumente und Bargeld</a>).</li>
<li><strong>Schutz suchen:</strong> Überlegen Sie, welcher Raum in Ihrer Wohnung oder Ihrem Haus am besten schützt: möglichst innenliegend, ohne Fenster, im Keller oder unteren Geschoss. Das BBK erklärt unter „Schutz suchen“, worauf es ankommt.</li>
<li><strong>Zusammen planen:</strong> Treffpunkte, Kontaktperson, Aufgaben (<a href="/vorsorge/familie/">Vorsorge für die Familie</a>).</li>
</ol>`,
      },
      {
        h2: 'Schutzräume und Bunker: Was Sie wissen sollten',
        html: `<p>Die Schutzräume aus dem Kalten Krieg sind in Deutschland größtenteils nicht mehr in Betrieb, der Bund arbeitet an einem neuen Schutzraumkonzept. Für Privatpersonen heißt das: Planen Sie nicht mit einem Bunker, sondern mit dem Schutz, den Ihr Haus bietet, und mit der Anweisung der Behörden. Informieren Sie sich bei Ihrer Kommune und beim BBK über den aktuellen Stand.</p>
<p>Auch die Psyche gehört zur Vorsorge: Das BBK hat eine Seite zum Umgang mit Ängsten und Sorgen. Nachrichten in Maßen, ein Plan und Gespräche mit anderen helfen mehr als dauerndes Grübeln.</p>`,
      },
    ],
    faq: [
      { q: 'Wie bereite ich mich zu Hause auf einen Kriegsfall vor?', a: 'Mit denselben Schritten wie für jede große Krise: Warn-Apps und Radio einrichten, Vorrat für zehn Tage anlegen, Bargeld und Dokumente bereithalten, Treffpunkte vereinbaren und einen geeigneten Schutzraum im Haus bestimmen. Folgen Sie im Ernstfall den Anweisungen der Behörden.' },
      { q: 'Gibt es in Deutschland noch Bunker für alle?', a: 'Nein. Die öffentlichen Schutzräume aus dem Kalten Krieg sind überwiegend außer Dienst gestellt, und der Bund arbeitet an einem neuen Konzept. Aktuelle Hinweise gibt das BBK.' },
      { q: 'Wie gehe ich mit Angst vor Krieg um?', a: 'Begrenzen Sie Nachrichtenkonsum, handeln Sie mit einem konkreten Plan und sprechen Sie mit Familie und Freunden. Das BBK bietet Hinweise zum Umgang mit Ängsten und Sorgen. Bei starker Belastung hilft die Telefonseelsorge unter 0800 111 0 111.' },
    ],
    updated: '2026-12-17',
  },

  'internet-ausfall': {
    title: 'Internetausfall und Mobilfunkausfall: Notfallplan und Vorsorge',
    description: 'Notfallplan bei Internet- und Mobilfunkausfall: Wie Sie informiert bleiben (UKW/DAB+), Notruf absetzen, Familie erreichen und mit Router und Powerstation überbrücken. Checkliste zum Ausdrucken.',
    sections: [
      {
        h2: 'Notfallplan bei Internetausfall: Die vier Fragen',
        html: `<ol>
<li><strong>Wie erfahre ich, was los ist?</strong> Über das Radio. UKW und DAB+ senden auch, wenn das Internet gestört ist. Ein <a href="/ausruestung/kurbelradio/">Batterie- oder Kurbelradio</a> gehört zu jeder Grundausstattung.</li>
<li><strong>Wie rufe ich Hilfe?</strong> Die 112 funktioniert, wenn Mobilfunk verfügbar ist, bei Notrufen auch über andere Netze als Ihr eigenes. Ist alles tot, gehen Sie zu Feuerwehr, Polizei oder einer Anlaufstelle der Kommune.</li>
<li><strong>Wie erreiche ich meine Familie?</strong> Mit Papierliste der Nummern, festen Treffpunkten und der Absprache, wann man sich meldet. SMS gehen bei überlasteten Netzen oft noch durch, wenn Anrufe nicht klappen.</li>
<li><strong>Wie bezahle ich?</strong> Mit Bargeld. Kartenzahlungen setzen Datenverbindungen voraus. Mehr dazu unter <a href="/vorsorge/dokumente-bargeld/">Dokumente und Bargeld</a>.</li>
</ol>`,
      },
      {
        h2: 'Internetausfall überbrücken: Technik im Haushalt',
        html: `<p>Bei einem reinen Stromausfall lässt sich der Router mit wenig Aufwand weiterbetreiben. Er braucht meist 10 bis 20 Watt, das schafft eine kleine USV oder <a href="/ausruestung/powerstation/">Powerstation</a> viele Stunden lang (Rechner: <a href="/rechner/powerstation-rechner/">Powerstation-Rechner</a>). Das nützt aber nur, solange auch das Netz des Anbieters läuft.</p>
<ul>
<li><strong>Zweiter Zugang:</strong> Eine SIM-Karte eines anderen Netzbetreibers oder ein Mobilfunk-Router als Reserve.</li>
<li><strong>Offline vorbereiten:</strong> Offline-Karten auf dem Handy, Papierkarte der Region, wichtige Dokumente und Kontakte lokal gespeichert und auf Papier. Wie Sie eine ganze Wissens-SSD aufbauen, zeigt der Prepper-Level-Ratgeber <a href="/notfall/stromausfall/offline-notfall-festplatte/">Offline-Notfall-Festplatte</a>.</li>
<li><strong>PMR-Funk:</strong> Kleine Funkgeräte, die ohne Netz über wenige Kilometer funktionieren, helfen in der Nachbarschaft.</li>
<li><strong>Strom für das Handy:</strong> <a href="/ausruestung/powerbank/">Powerbank</a> geladen halten, Handy im Sparmodus betreiben.</li>
</ul>`,
      },
      {
        h2: 'Warum Netze ausfallen können',
        html: `<p>Ursachen sind Stromausfälle (Sendemasten haben nur begrenzte Reservestrom-Zeit), Kabelschäden bei Bauarbeiten, Unwetter, Störungen bei Anbietern und gezielte Angriffe. Die Bundesnetzagentur beaufsichtigt den Telekommunikationsmarkt und veröffentlicht Informationen zur Netzqualität. Wichtig für Sie: Rechnen Sie in einer Krisenlage damit, dass Telefon und Internet zeitweise fehlen, und sorgen Sie für Alternativen.</p>`,
      },
    ],
    faq: [
      { q: 'Was tun bei Internetausfall und Mobilfunkausfall?', a: 'Radio einschalten (UKW oder DAB+), Nachbarn und Familie über feste Absprachen kontaktieren, Bargeld nutzen, Powerbank sparsam einsetzen und bei Notfällen die 112 versuchen oder eine Wache aufsuchen. Prüfen Sie außerdem die Störungsseite Ihres Anbieters über ein anderes Netz.' },
      { q: 'Funktioniert der Notruf 112 bei Netzausfall?', a: 'Notrufe können in Mobilfunknetzen auch über ein anderes verfügbares Netz abgesetzt werden, wenn Ihr eigenes ausfällt. Sind alle Netze gestört, hilft nur der Gang zur nächsten Feuerwehr, Polizei oder Anlaufstelle. Mehr unter Notrufnummern.' },
      { q: 'Wie bleibe ich ohne Internet informiert?', a: 'Mit einem Radio mit Batterie oder Kurbel. Rundfunk sendet auch, wenn das Internet gestört ist, und Behörden geben im Ernstfall Hinweise über das Radio durch.' },
    ],
  },

  lieferengpaesse: {
    title: 'Lieferengpässe und leere Regale: So bereiten Sie sich ohne Hamstern vor',
    description: 'Lieferengpass, leere Regale, Preisschock: wie Sie ohne Hamsterkäufe vorsorgen. Einkaufsplan in 8 Wochen, Vorrat rotieren, Medikamente, Tierfutter, Transport und Tauschwege.',
    sections: [
      {
        h2: 'Lieferengpass oder leere Regale: Was wirklich passiert',
        html: `<p>Der Lebensmittelhandel arbeitet mit schlanken Lagern: Ware wird oft täglich geliefert. Stockt die Lieferkette, etwa durch Streiks, Cyberangriffe auf Logistik, Extremwetter oder gesperrte Strecken, sind einzelne Produkte zuerst weg, nicht alle auf einmal. Typisch sind Lücken bei Nudeln, Mehl, Speiseöl, Toilettenpapier, Konserven und Wasser, wenn viele zugleich hamstern. Ein ruhiger, kleiner Vorrat ist deshalb die beste Absicherung, und er hilft, nicht in die Hamsterwelle einzusteigen.</p>`,
      },
      {
        h2: 'Einkaufsplan in 8 Wochen: Vorrat ohne Hamstern aufbauen',
        html: `<p>Statt auf einmal viel zu kaufen, kaufen Sie bei jedem Einkauf ein bis zwei Dinge mehr. Das verteilt die Kosten und verhindert, dass Ware verdirbt. Ziel ist ein Vorrat für zehn Tage nach der BBK-Empfehlung (<a href="/notvorrat/">Notvorrat-Liste</a>).</p>
<table>
<thead><tr><th>Woche</th><th>Was dazukommt</th></tr></thead>
<tbody>
<tr><td>1 bis 2</td><td>Wasser (2 Liter pro Person und Tag), Nudeln, Reis, Konserven</td></tr>
<tr><td>3 bis 4</td><td>Speiseöl, Mehl, Haferflocken, Hülsenfrüchte, Salz, Zucker</td></tr>
<tr><td>5 bis 6</td><td>Obst und Gemüse in Dosen oder Gläsern, Nüsse, haltbare Milch</td></tr>
<tr><td>7 bis 8</td><td>Hygiene, Tierfutter, Babynahrung, Medikamente für zwei Wochen (nach Absprache), Batterien</td></tr>
</tbody>
</table>
<p>Die genauen Mengen für Ihren Haushalt berechnet der <a href="/rechner/notvorrat-rechner/">Notvorrat-Rechner</a>. Wie lange die Lebensmittel halten, steht im Ratgeber <a href="/notvorrat/haltbarkeit/">Notvorrat-Haltbarkeit</a>.</p>`,
      },
      {
        h2: 'Vorrat rotieren: Was Sie essen, kaufen Sie nach',
        html: `<p>Der wichtigste Trick gegen Verschwendung heißt <strong>First in, first out</strong>: Neue Ware nach hinten, ältere nach vorn. Essen Sie Ihren Vorrat im Alltag und ersetzen Sie ihn laufend. Prüfen Sie zweimal im Jahr die Haltbarkeitsdaten und lagern Sie kühl, trocken und dunkel.</p>
<p>Denken Sie außerdem an die Dinge, die bei Engpässen besonders fehlen können und nicht ersetzbar sind: Dauermedikamente (sprechen Sie mit Arzt oder Apotheke über einen Vorrat), Babynahrung, Tierfutter und Hygieneartikel. Für den Transport schwerer Einkäufe sind Rucksack, Bollerwagen oder Lastenrad eine Alternative, wenn Sprit knapp ist. Halten Sie das Auto möglichst halb voll.</p>`,
      },
    ],
    faq: [
      { q: 'Wie bereite ich mich auf Lieferengpässe vor, ohne zu hamstern?', a: 'Kaufen Sie bei jedem Einkauf ein bis zwei haltbare Produkte mehr und bauen Sie so in einigen Wochen einen Vorrat für zehn Tage auf. Essen Sie Ältestes zuerst und füllen Sie nach, damit nichts verdirbt.' },
      { q: 'Was fehlt bei Lieferengpässen zuerst?', a: 'Meist Produkte, die viele auf Vorrat kaufen: Nudeln, Mehl, Speiseöl, Konserven, Wasser und Toilettenpapier. Frische Ware ist oft schneller von Verzögerungen betroffen als haltbare Ware.' },
      { q: 'Wie lange sollte der Vorrat reichen?', a: 'Das BBK empfiehlt einen Vorrat an Lebensmitteln und Getränken für zehn Tage. Als Einstieg gelten drei Tage.' },
    ],
  },

  cyberangriff: {
    title: 'Cyberangriff und Cyber-Notfall: Vorsorge für Privatpersonen (BSI-Checkliste)',
    description: 'Cyber-Notfall privat: Wie Sie sich auf einen Cyberangriff vorbereiten (Backups, Passwörter, Offline-Plan), was nach einem Cybervorfall sofort zu tun ist und was Sie bei Ausfall von Banken oder Behörden brauchen.',
    sections: [
      {
        h2: 'Zwei Arten von Cyber-Notfall: Sie sind betroffen, oder das System ist es',
        html: `<p>Ein Cyber-Notfall kann Sie direkt treffen (gehacktes Konto, Erpressungssoftware auf dem Rechner) oder indirekt (Ausfall von Bank, Behörde, Krankenhaus oder Versorger). Die Vorsorge ist verschieden: Im ersten Fall schützen Backups und Passwörter, im zweiten Bargeld, Papierunterlagen und Radio.</p>`,
      },
      {
        h2: 'Checkliste: Digitale Vorsorge nach BSI-Empfehlung',
        html: `<ul>
<li><strong>Datensicherung nach 3-2-1:</strong> drei Kopien, auf zwei Arten von Speichern, eine davon getrennt vom Rechner oder außer Haus. Prüfen Sie ab und zu, ob sich die Sicherung wiederherstellen lässt.</li>
<li><strong>Updates automatisch:</strong> Betriebssystem, Browser, Router und Apps aktuell halten.</li>
<li><strong>Starke, einmalige Passwörter</strong> mit Passwortmanager und Zwei-Faktor-Anmeldung für E-Mail, Online-Banking und Cloud.</li>
<li><strong>Notfall-Zugang:</strong> Wiederherstellungscodes der wichtigsten Konten ausdrucken und sicher aufbewahren.</li>
<li><strong>Nummern auf Papier:</strong> Bank, Sperr-Notruf 116 116, Versicherung, Hausarzt.</li>
</ul>
<p>Für den Fall, dass Systeme ausfallen: <a href="/vorsorge/dokumente-bargeld/">Bargeld und Dokumente auf Papier</a>, ein <a href="/ausruestung/kurbelradio/">Radio ohne Strom</a> und ein <a href="/vorsorge/kommunikation/">Plan, wie Sie erreichbar bleiben</a>.</p>`,
      },
      {
        h2: 'Sofortmaßnahmen nach einem Cybervorfall',
        html: `<ol>
<li><strong>Gerät vom Netz trennen:</strong> WLAN ausschalten und das Netzwerkkabel ziehen, damit sich Schadsoftware nicht ausbreitet.</li>
<li><strong>Passwörter ändern</strong> – von einem sauberen Gerät aus, zuerst E-Mail, Bank und Cloud.</li>
<li><strong>Bank informieren</strong> und bei Missbrauch Karten sperren lassen (116 116).</li>
<li><strong>Nicht auf Forderungen eingehen:</strong> Bei Erpressungssoftware raten Polizei und BSI in der Regel davon ab zu zahlen. Eine Garantie, dass die Daten zurückkommen, gibt es nicht.</li>
<li><strong>Anzeige erstatten</strong> bei der Polizei, auch online über die Internetwache Ihres Bundeslandes.</li>
<li><strong>Aus der Sicherung wiederherstellen</strong>, nachdem das Gerät sauber neu aufgesetzt wurde.</li>
</ol>
<p>Das BSI bietet für Privatpersonen ausführliche Hinweise und Warnungen (siehe Quellen unten).</p>`,
      },
      {
        h2: 'Backups nach der 3-2-1-Regel: so setzen Sie sie im Alltag um',
        html: `<p>Eine Datensicherung nützt nur, wenn sie aktuell ist und sich wiederherstellen lässt. Die 3-2-1-Regel ist dafür ein einfacher Rahmen: <strong>drei Kopien</strong> Ihrer wichtigen Daten, auf <strong>zwei verschiedenen Arten</strong> von Speichermedien, davon <strong>eine getrennt</strong> vom Rechner oder außer Haus. Getrennt heißt: Die Festplatte wird nach der Sicherung abgezogen oder das Sicherungskonto ist nicht dauerhaft mit dem Rechner verbunden. Sonst kann eine Erpressungssoftware auch die Sicherung verschlüsseln.</p>
<table>
<thead><tr><th>Daten</th><th>Wie oft sichern?</th><th>Wohin?</th><th>Hinweis</th></tr></thead>
<tbody>
<tr><td>Dokumente, Scans, Fotos</td><td>Monatlich und nach größeren Änderungen</td><td>Externe Festplatte oder USB-Stick, zusätzlich Cloud</td><td>Festplatte nach der Sicherung trennen</td></tr>
<tr><td>Steuer- und Versicherungsunterlagen</td><td>Einmal im Jahr und bei neuen Bescheiden</td><td>Externe Festplatte, Papierkopie der wichtigsten Dokumente</td><td>Siehe <a href="/vorsorge/dokumente-bargeld/">Dokumente und Bargeld</a></td></tr>
<tr><td>Passwortmanager-Export oder Wiederherstellungscodes</td><td>Bei jeder Änderung</td><td>Ausdruck oder verschlüsselter USB-Stick</td><td>Sicher und getrennt aufbewahren</td></tr>
<tr><td>Handy-Kontakte und Fotos</td><td>Automatisch oder monatlich</td><td>Cloud oder Computer</td><td>Prüfen, ob die Sicherung wirklich läuft</td></tr>
<tr><td>Berufliche Daten auf privaten Geräten</td><td>Nach Absprache mit dem Arbeitgeber</td><td>Nach Vorgaben des Arbeitgebers</td><td>Datenschutz beachten</td></tr>
</tbody>
</table>
<p>Testen Sie mindestens einmal im Jahr, ob Sie eine Datei aus der Sicherung zurückholen können. Eine Sicherung, die sich nicht wiederherstellen lässt, ist keine Sicherung. Wie Sie eine Offline-Kopie sinnvoll aufbauen, erklärt der Ratgeber <a href="/notfall/stromausfall/offline-notfall-festplatte/">Offline-Notfall-Festplatte</a>.</p>`,
      },
      {
        h2: 'Konten absichern: Passwörter, Zwei-Faktor-Anmeldung und E-Mail',
        html: `<p>Das E-Mail-Konto ist der Schlüssel zu fast allen anderen Konten, weil darüber Passwörter zurückgesetzt werden. Sichern Sie es deshalb besonders gut. Ein <strong>Passwortmanager</strong> erzeugt und speichert für jedes Konto ein eigenes, langes Passwort. So bleibt ein Datenleck bei einem Anbieter auf dieses eine Konto beschränkt.</p>
<ul>
<li><strong>Zwei-Faktor-Anmeldung</strong> für E-Mail, Online-Banking, Cloud und soziale Netzwerke aktivieren. Eine Authenticator-App oder ein Sicherheitsschlüssel ist sicherer als eine SMS.</li>
<li><strong>Wiederherstellungscodes</strong> ausdrucken und mit den Dokumenten aufbewahren.</li>
<li><strong>Updates</strong> für Betriebssystem, Browser, Apps und Router automatisch installieren lassen. Viele Angriffe nutzen bekannte Lücken, für die es längst Updates gibt.</li>
<li><strong>Router prüfen:</strong> Standardpasswort ändern, aktuelle Firmware, WPA2 oder WPA3 für das WLAN.</li>
<li><strong>Getrennte Benutzerkonten:</strong> Für den Alltag ein Konto ohne Administratorrechte nutzen, damit Schadsoftware weniger Schaden anrichten kann.</li>
</ul>`,
      },
      {
        h2: 'Betrug erkennen: Phishing, falsche Anrufe und Schockanrufe',
        html: `<p>Viele Cybervorfälle beginnen nicht mit Technik, sondern mit Täuschung. Betrüger geben sich als Bank, Paketdienst, Behörde oder sogar als Familienmitglied aus. Typische Warnzeichen sind:</p>
<ul>
<li>Zeitdruck: „Ihr Konto wird heute gesperrt.“</li>
<li>Aufforderung, Links anzuklicken, Anhänge zu öffnen oder Zugangsdaten einzugeben.</li>
<li>Bitte um Überweisungen, Gutscheine oder Herausgabe von TANs.</li>
<li>Anrufe, bei denen jemand behauptet, ein Angehöriger sei in Not und brauche sofort Geld.</li>
<li>Fernwartungsprogramme, die ein angeblicher Support installieren möchte.</li>
</ul>
<p>Die beste Regel: <strong>Legen Sie auf und rufen Sie selbst zurück</strong>, über eine Nummer, die Sie selbst nachgeschlagen haben, nicht über die Nummer aus der Nachricht. Banken fragen niemals per E-Mail oder Telefon nach PINs oder TANs. Sprechen Sie diese Regeln auch mit älteren Angehörigen durch, die besonders häufig Ziel solcher Anrufe sind.</p>`,
      },
      {
        h2: 'Wenn Banken, Behörden oder Geschäfte ausfallen',
        html: `<p>Ein Cyberangriff kann auch Dienstleister treffen, auf die wir uns täglich verlassen: Banken, Kartenzahlungen, Arztpraxen, Krankenhäuser, Stadtverwaltungen oder Versorger. Dann funktionieren vielleicht Kartenzahlung, Online-Banking oder Terminvergaben für einige Zeit nicht. Für diesen Fall gilt die gleiche Vorsorge wie bei anderen Ausfällen:</p>
<ul>
<li><strong>Bargeld</strong> in kleinen Scheinen zu Hause, damit Sie Lebensmittel und Alltagseinkäufe bezahlen können.</li>
<li><strong>Papierkopien</strong> wichtiger Dokumente, Versicherungsnummern und Verträge.</li>
<li><strong>Kontaktliste auf Papier</strong> mit Bank, Sperr-Notruf 116 116, Versicherung, Hausarzt und Angehörigen. Alle wichtigen Nummern finden Sie unter <a href="/notrufnummern/">Notrufnummern</a>.</li>
<li><strong>Lebensmittel- und Wasservorrat</strong> für den Fall, dass Lieferketten oder Kassen ausfallen. Grundlage ist die <a href="/notvorrat/">Notvorrat-Liste nach BBK</a>.</li>
<li><strong>Radio</strong>, um Informationen zu erhalten, wenn Websites und Apps nicht erreichbar sind. Empfehlungen gibt die Kaufberatung <a href="/ausruestung/kurbelradio/">Kurbelradio</a>.</li>
</ul>
<p>Was im Moment eines Cyberangriffs zu tun ist, beschreibt Schritt für Schritt das Krisen-Playbook <a href="/notfall/cyberangriff/">Cyberangriff: Was tun</a>. Wie Sie erreichbar bleiben, wenn Netze ausfallen, steht unter <a href="/vorsorge/kommunikation/fortgeschritten/">Kommunikation für Fortgeschrittene</a>.</p>`,
      },
      {
        h2: 'Notfallmappe für den Cyber-Notfall',
        html: `<p>Legen Sie eine Mappe oder einen Ordner an, der ohne Computer lesbar ist. Er sollte enthalten:</p>
<ul>
<li>Liste der wichtigen Konten mit Hinweis, wo die Zugangsdaten sicher hinterlegt sind (nicht die Passwörter selbst offen notieren, wenn die Mappe leicht zugänglich ist)</li>
<li>Wiederherstellungscodes</li>
<li>Telefonnummern von Bank, Sperr-Notruf, Internetanbieter und Polizei</li>
<li>Hinweis, wo die Datensicherung liegt und wie man sie wiederherstellt</li>
<li>Seriennummern und Kaufbelege wichtiger Geräte für Versicherung und Anzeige</li>
</ul>
<p>Bewahren Sie die Mappe an einem festen Ort auf, den erwachsene Haushaltsmitglieder kennen. So kann auch eine andere Person im Notfall handeln, wenn Sie nicht da sind.</p>`,
      },
      {
        h2: 'Checkliste: einmal im Quartal prüfen',
        html: `<ul>
<li>Datensicherung durchgeführt und Stichprobe wiederhergestellt</li>
<li>Updates auf allen Geräten und dem Router installiert</li>
<li>Zwei-Faktor-Anmeldung für E-Mail und Bank aktiv</li>
<li>Wiederherstellungscodes aktuell und ausgedruckt</li>
<li>Bargeld und Papierunterlagen vollständig</li>
<li>Radio und Batterien funktionsfähig</li>
<li>Familie kennt die Regeln gegen Betrugsanrufe</li>
</ul>`,
      },
    ],
    faq: [
      { q: 'Wie bereite ich mich privat auf einen Cyberangriff vor?', a: 'Mit Datensicherung nach der 3-2-1-Regel, automatischen Updates, starken Passwörtern mit Passwortmanager, Zwei-Faktor-Anmeldung und ausgedruckten Wiederherstellungscodes. Dazu Papierunterlagen und etwas Bargeld für den Fall, dass Banken oder Behörden ausfallen.' },
      { q: 'Welche technischen Sofortmaßnahmen sind nach einem Cybervorfall nötig?', a: 'Das betroffene Gerät vom Netz nehmen (WLAN aus, Kabel ziehen), Passwörter von einem sauberen Gerät aus ändern, Bank und Provider informieren, Anzeige erstatten und danach aus einer sauberen Sicherung wiederherstellen.' },
      { q: 'Was gehört in eine Offline-Datensicherung?', a: 'Wichtige Dokumente, Scans von Ausweisen und Verträgen, Fotos, Steuer- und Versicherungsunterlagen sowie die Wiederherstellungscodes der wichtigsten Konten. Speichern Sie sie auf einer externen Festplatte oder einem USB-Stick, der nach der Sicherung vom Rechner getrennt wird, und prüfen Sie regelmäßig, ob sich die Daten wiederherstellen lassen.' },
      { q: 'Woran erkenne ich eine Phishing-Mail?', a: 'An Zeitdruck und Drohungen, an Aufforderungen, Links anzuklicken oder Zugangsdaten einzugeben, an unpersönlichen Anreden und an Absenderadressen, die nicht zum angeblichen Absender passen. Klicken Sie keine Links an, sondern öffnen Sie die Website oder App des Anbieters selbst.' },
      { q: 'Was mache ich, wenn Kartenzahlung und Online-Banking ausfallen?', a: 'Nutzen Sie Bargeld, das Sie zu Hause bereithalten. Informieren Sie sich über das Radio oder offizielle Kanäle über die Lage und bewahren Sie Belege auf. Prüfen Sie später über die offizielle Website oder Telefonnummer Ihrer Bank, ob Ihr Konto betroffen ist.' },
      { q: 'Soll ich bei einer Erpressung mit Schadsoftware zahlen?', a: 'Polizei und BSI raten in der Regel davon ab. Es gibt keine Garantie auf Entschlüsselung, und Zahlungen finanzieren weitere Angriffe. Sichern Sie Beweise und erstatten Sie Anzeige.' },
    ],
    updated: '2026-12-17',
  },

  hochwasser: {
    title: 'Hochwasser Vorsorge: Checkliste für Haus und Familie vor dem Pegelanstieg',
    description: 'Hochwasser vorsorgen: Gefahr prüfen (Hochwassergefahrenkarten), Haus schützen (Rückstauklappe, Öltank, Strom), Versicherung, Sandsäcke, Notgepäck. Checkliste vor Hochwasser und Starkregen.',
    sections: [
      {
        h2: 'Prüfen Sie zuerst, ob Ihr Haus gefährdet ist',
        html: `<p>Hochwasser betrifft nicht nur Flüsse. Starkregen kann überall zu Überflutungen führen, auch fern vom Wasser. Informieren Sie sich:</p>
<ul>
<li><strong>Hochwassergefahrenkarten</strong> der Länder zeigen, welche Gebiete bei seltenem, mittlerem oder häufigem Hochwasser betroffen sind (<a href="https://www.hochwasserzentralen.de/" rel="noopener" target="_blank">Hochwasserzentralen</a>).</li>
<li><strong>Aktuelle Pegel:</strong> <a href="https://www.pegelonline.wsv.de/" rel="noopener" target="_blank">Pegelonline</a> zeigt Wasserstände an den Bundeswasserstraßen.</li>
<li><strong>Starkregen:</strong> Viele Kommunen veröffentlichen Starkregen-Gefahrenkarten. Fragen Sie dort nach.</li>
</ul>`,
      },
      {
        h2: 'Haus und Keller vorbereiten',
        html: `<table>
<thead><tr><th>Maßnahme</th><th>Wofür</th></tr></thead>
<tbody>
<tr><td>Rückstauklappe oder -verschluss im Abwasserrohr</td><td>Verhindert, dass Wasser aus der Kanalisation in den Keller drückt. Lassen Sie den Einbau vom Fachbetrieb prüfen und regelmäßig warten.</td></tr>
<tr><td>Öltank gegen Auftrieb sichern</td><td>Ein leerer Tank schwimmt auf, Heizöl kann auslaufen. Auftriebssicherung und Tankschutz klären Sie mit dem Fachbetrieb.</td></tr>
<tr><td>Elektrik nach Stockwerken trennen</td><td>Der Keller lässt sich abschalten, der Rest des Hauses bleibt versorgt. Nur vom Elektriker.</td></tr>
<tr><td>Wertvolles und Wichtiges nach oben</td><td>Dokumente, Erinnerungen, Elektronik und Gefahrstoffe im Obergeschoss lagern.</td></tr>
<tr><td>Sandsäcke, Dammbalken, Folie</td><td>Fragen Sie bei der Kommune nach Sandsäcken und Hilfsmitteln. Der Schutz lässt sich oft nur mit Vorlauf aufbauen.</td></tr>
<tr><td>Elementarschadenversicherung</td><td>Hochwasser und Starkregen sind in der Wohngebäude- und Hausratversicherung nur mit Zusatz „Elementarschäden“ versichert. Viele Versicherer haben Wartezeiten, schließen Sie nicht erst bei der Warnung ab.</td></tr>
</tbody>
</table>
<p>Eine Notfalltasche mit <a href="/vorsorge/dokumente-bargeld/">Dokumenten</a>, <a href="/ausruestung/stirnlampen/">Lampen</a>, Radio und Powerbank gehört an einen Platz im Obergeschoss. Wie Sie sich bei einer Evakuierung verhalten, steht unter <a href="/vorsorge/nach-risiko/evakuierung/">Evakuierung vorbereiten</a>.</p>`,
      },
      {
        h2: 'Warnstufen und was Sie dann tun',
        html: `<p>Die Hochwasserzentralen der Länder arbeiten mit Meldestufen, die je nach Pegel steigen. Ab einer gewissen Stufe sind Straßen oder Keller bedroht. Lernen Sie, welche Stufe an Ihrem Pegel bedeutet, dass Sie handeln sollten, und richten Sie <a href="/warn-apps/">Warn-Apps</a> mit Ihrem Wohnort ein. Wenn es soweit ist, führt Sie der Ratgeber <a href="/notfall/hochwasser/">Hochwasser: Was tun</a> durch die ersten Stunden.</p>`,
      },
    ],
    faq: [
      { q: 'Wie schütze ich mein Haus vor Hochwasser?', a: 'Gefährdung prüfen (Gefahrenkarten), Rückstauklappe einbauen, Öltank sichern, Elektrik trennen, Wertsachen nach oben bringen, Sandsäcke organisieren und eine Elementarschadenversicherung abschließen.' },
      { q: 'Ist Hochwasser durch die Hausratversicherung gedeckt?', a: 'Nur wenn Sie den Zusatz Elementarschäden vereinbart haben. Prüfen Sie Ihren Vertrag und die Wartezeit, bevor Sie eine Gefahr sehen.' },
      { q: 'Wo sehe ich aktuelle Pegelstände?', a: 'Bei Pegelonline der Wasserstraßen- und Schifffahrtsverwaltung und den Hochwasserzentralen der Länder. Warnungen erhalten Sie zusätzlich über Warn-Apps und das Radio.' },
    ],
  },

  kaelte: {
    title: 'Winter-Vorsorge: Kälte, Schnee und Heizungsausfall Checkliste',
    description: 'Vorsorge für Kälte, Glatteis und Schnee: Checkliste für Wohnung (warm bleiben ohne Strom), Auto, Wasserleitungen und Gesundheit. Was bei Heizungsausfall hilft und was gefährlich ist.',
    sections: [
      {
        h2: 'Warm bleiben bei Heizungsausfall: Was funktioniert',
        html: `<p>Fällt die Heizung im Winter aus, kühlt eine Wohnung je nach Dämmung über Stunden bis Tage aus. Ziel ist nicht, die ganze Wohnung zu heizen, sondern einen Raum warm zu halten:</p>
<ul>
<li><strong>Einen Raum wählen:</strong> möglichst klein, innenliegend, mit wenig Fenstern. Türen schließen, Vorhänge zu, Fensterritzen abdichten.</li>
<li><strong>Schichten statt Heizen:</strong> mehrere Lagen Kleidung, Mütze, Wollsocken, Schlafsack, Decken. Wärmflaschen mit heißem Wasser.</li>
<li><strong>Isolieren:</strong> Boden mit Teppich oder Isomatte, Fenster mit Decken verhängen.</li>
<li><strong>Bewegung und warme Getränke:</strong> Thermoskanne vorab füllen.</li>
</ul>
<p>Gefährlich sind Grill, Gasherd, Heizpilz oder Campingkocher zum Heizen in geschlossenen Räumen. Es besteht <strong>Vergiftungsgefahr durch Kohlenmonoxid</strong> (CO) und Brandgefahr. Ein <a href="/ausruestung/co-melder/">CO-Melder</a> warnt, wenn Sie mit Gas oder Holz heizen oder kochen. Mehr dazu in der Checkliste <a href="/vorsorge/strom-licht/">Strom und Licht</a>.</p>`,
      },
      {
        h2: 'Checkliste Winter: Wohnung, Auto und Gesundheit',
        html: `<table>
<thead><tr><th>Bereich</th><th>Was Sie bereithalten</th></tr></thead>
<tbody>
<tr><td>Wohnung</td><td>Decken, Schlafsäcke, Wärmflaschen, Thermoskanne, Kerzen nur mit Vorsicht, Lampen, Radio, Kocher mit Gas für draußen oder bei Belüftung</td></tr>
<tr><td>Wasserleitungen</td><td>Leitungen in unbeheizten Räumen und Außenhähne vor Frost schützen. Bei Dauerfrost und Heizungsausfall Wasser sparsam laufen lassen oder abstellen und Leitungen entleeren, wenn Sie lange abwesend sind.</td></tr>
<tr><td>Schnee und Glätte</td><td>Schneeschaufel, Streugut (Sand, Splitt). Beachten Sie die Räum- und Streupflicht Ihrer Gemeinde.</td></tr>
<tr><td>Auto</td><td>Winterreifen (bei winterlichen Verhältnissen vorgeschrieben), Eiskratzer, Decke, Warnweste, Warndreieck, Taschenlampe, Thermoskanne, Powerbank, Schaufel. Tank mindestens halb voll halten.</td></tr>
<tr><td>Gesundheit</td><td>Medikamente für zwei Wochen, warme Kleidung. Gefährdet sind Ältere, Kinder, Obdachlose und Menschen mit Vorerkrankungen. Schauen Sie nach Nachbarn.</td></tr>
</tbody>
</table>
<p>Zur Abstimmung auf den Stromausfall, der Schnee und Eis oft folgt, lesen Sie die Seite <a href="/vorsorge/nach-risiko/stromausfall/">Stromausfall Vorsorge</a> und den Ratgeber <a href="/notfall/kaelte/">Kälte und Schnee: Was tun</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Wie bleibe ich bei Heizungsausfall im Winter warm?', a: 'Heizen Sie einen kleinen Raum oder konzentrieren Sie sich auf Kleidung in Schichten, Decken, Schlafsack und Wärmflaschen. Dichten Sie Fenster ab und bewegen Sie sich. Heizen Sie niemals mit Grill, Gasherd oder Campingkocher in geschlossenen Räumen.' },
      { q: 'Was gehört in die Winter-Notfallausrüstung fürs Auto?', a: 'Decke, Eiskratzer, Schaufel, Warnweste, Warndreieck, Taschenlampe, Thermoskanne mit heißem Getränk, Powerbank und Verbandskasten. Tanken Sie bei Winterwetter rechtzeitig nach.' },
      { q: 'Wie schütze ich Wasserleitungen vor Frost?', a: 'Leitungen in unbeheizten Räumen dämmen, Außenhähne absperren und entleeren, Heizung auf Frostschutz stellen. Bei längerer Abwesenheit Wasser abstellen und Leitungen entleeren.' },
    ],
  },

  'sturm-unwetter': {
    title: 'Sturm und Unwetter Vorsorge: DWD-Warnstufen und Checkliste für Haus und Garten',
    description: 'Sturm, Gewitter, Hagel, Starkregen: Was die DWD-Warnstufen bedeuten, was Sie vor einem Unwetter sichern (Garten, Dach, Keller) und was in die Unwetter-Notfalltasche gehört.',
    sections: [
      {
        h2: 'DWD-Warnstufen: Was die Farben bedeuten',
        html: `<p>Der Deutsche Wetterdienst (DWD) warnt in vier Stufen. Je höher die Stufe, desto mehr sollten Sie vorbereitet sein:</p>
<table>
<thead><tr><th>Stufe</th><th>Farbe</th><th>Bedeutung</th><th>Was Sie tun</th></tr></thead>
<tbody>
<tr><td>1</td><td>Gelb</td><td>Wetterwarnung</td><td>Lage beobachten, Gartenmöbel und Fahrräder sichern</td></tr>
<tr><td>2</td><td>Orange</td><td>Markante Wetterwarnung</td><td>Fenster und Türen schließen, lose Gegenstände sichern, Wege im Freien meiden</td></tr>
<tr><td>3</td><td>Rot</td><td>Unwetterwarnung</td><td>Im Haus bleiben, Autos nicht unter Bäumen parken, Akkus laden</td></tr>
<tr><td>4</td><td>Violett</td><td>Extreme Unwetterwarnung</td><td>Schutz suchen, Anweisungen der Behörden befolgen</td></tr>
</tbody>
</table>
<p>Warnungen erhalten Sie über <a href="/warn-apps/">Warn-Apps</a>, die Warn-App des DWD und das Radio.</p>`,
      },
      {
        h2: 'Vor dem Unwetter: Haus, Garten und Keller sichern',
        html: `<ul>
<li><strong>Garten und Balkon:</strong> Möbel, Sonnenschirme, Mülltonnen und Blumenkübel festbinden oder ins Haus holen.</li>
<li><strong>Haus:</strong> Dachziegel, Antennen und Markisen prüfen, Fenster und Rollläden schließen, Regenrinnen reinigen.</li>
<li><strong>Bäume:</strong> Morsche Äste vom Fachbetrieb entfernen lassen, bevor der Sturm kommt.</li>
<li><strong>Keller und Starkregen:</strong> Rückstauklappe prüfen, Abflüsse freihalten, Wertsachen nach oben. Mehr unter <a href="/vorsorge/nach-risiko/hochwasser/">Hochwasser Vorsorge</a>.</li>
<li><strong>Auto:</strong> nicht unter Bäumen oder Masten parken.</li>
<li><strong>Technik:</strong> Handy und <a href="/ausruestung/powerbank/">Powerbank</a> laden, <a href="/ausruestung/stirnlampen/">Lampen</a> bereitlegen. Unwetter führen oft zu Stromausfällen.</li>
</ul>`,
      },
      {
        h2: 'Während und nach dem Unwetter: kurze Sicherheitsregeln',
        html: `<p>Bei Gewitter gilt: aus dem Freien ins Gebäude oder Auto, nicht unter einzelnen Bäumen stehen, Wasser meiden. Nach einem Sturm bleiben Sie von umgestürzten Bäumen, Strommasten und herabhängenden Leitungen fern und melden Gefahren über die 112. Betreten Sie beschädigte Gebäude nicht. Was im Notfall zu tun ist, erklärt der Ratgeber <a href="/notfall/sturm-unwetter/">Sturm und Unwetter: Was tun</a>.</p>`,
      },
    ],
    faq: [
      { q: 'Was bedeuten die DWD-Warnstufen?', a: 'Gelb: Wetterwarnung, Orange: markante Wetterwarnung, Rot: Unwetterwarnung, Violett: extreme Unwetterwarnung. Je höher die Stufe, desto größer das Risiko und desto wichtiger die Vorbereitung.' },
      { q: 'Was sichere ich vor einem Sturm?', a: 'Lose Gegenstände im Garten und auf dem Balkon, Fenster, Türen und Rollläden, Dach und Markisen. Parken Sie Autos nicht unter Bäumen und laden Sie Handy und Powerbank.' },
      { q: 'Was gehört in die Unwetter-Notfalltasche?', a: 'Stirnlampe, Radio, Powerbank, Erste-Hilfe-Set, Wasser, Decke, Dokumente und Medikamente. Alles an einem festen Platz, den jeder im Haushalt kennt.' },
    ],
  },
};
