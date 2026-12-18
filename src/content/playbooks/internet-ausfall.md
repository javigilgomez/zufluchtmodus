---
title: "Internetausfall und Mobilfunkausfall: Was tun? Notfallplan ohne Netz"
seoTitle: "Internetausfall und Mobilfunkausfall: Was tun? Sofort-Checkliste ohne Netz"
nombre: Internet- & Mobilfunkausfall
subtitle: "Wenn Handy, WLAN und Bezahlen nicht mehr gehen"
description: "Kein Internet, kein Handynetz? Was Sie in den ersten Minuten tun: Störung prüfen, per Radio informiert bleiben, Notruf und Familie erreichen, bar bezahlen, offline navigieren. Checkliste und PDF."
icon: wifi-off
photo: internet
grupo: suministros
orden: 3
resumen: "Radio einschalten, Familie per SMS informieren, Treffpunkt nutzen, Bargeld und Papierkarten verwenden, Akku sparen und im Notfall zur nächsten Polizei- oder Feuerwache gehen."
senales:
  - "Kein Empfang oder „Nur Notrufe“ auf dem Handy, WLAN ohne Internet, Festnetz tot (auch IP-Telefonie fällt bei Stromausfall aus)."
  - "Kartenzahlung, Geldautomaten, Navigation, Messenger und Smart-Home funktionieren nicht."
  - "Mitteilungen im Radio melden eine großflächige Störung (Stromausfall, Kabelschaden, Cyberangriff, Sturm)."
primero:
  - "<strong>Radio einschalten</strong> (Batterie oder Kurbel): Deutschlandfunk und die Programme Ihrer Landesrundfunkanstalt."
  - "Prüfen, ob nur <strong>Ihr Anschluss</strong> betroffen ist: Router neu starten, Nachbarn fragen, Störungsseite des Anbieters per Handy."
  - "<strong>SMS</strong> statt Anrufe und Messenger; Akku sparen, Flugmodus zwischen den Versuchen."
  - "<strong>Bargeld</strong> nutzen; Bankautomat und Kartenterminal können ausfallen."
  - "Im Notfall: <strong>112/110</strong> wählen; funktioniert nichts, zur nächsten <strong>Feuer-/Polizeiwache</strong> oder zum Krankenhaus gehen (BBK)."
fases:
  - titulo: Erste Minuten
    cuando: "0 bis 30 Minuten"
    pasos:
      - "Router und Modem aus- und wieder einschalten (30 Sekunden warten). Kabel prüfen."
      - "Handy: Flugmodus aus/an, SIM prüfen, Netz manuell wechseln (Roaming im Inland meist nicht möglich)."
      - { t: "Notruf: 112 kann je nach Lage über ein anderes verfügbares Netz funktionieren. Fällt das Netz flächendeckend aus, gehen Sie zu Feuer- oder Polizeiwache, Krankenhaus.", critico: true }
      - "Radio einschalten und Meldungen der Behörden verfolgen."
      - "Familie kurz informieren (SMS) und Treffpunkt wiederholen."
  - titulo: Stunden bis Tage
    cuando: "Bei längerem Ausfall"
    pasos:
      - "Akku sparen: Energiesparmodus, Helligkeit runter, Standort aus, Apps schließen; Powerbank nutzen."
      - "Papierkarte, Offline-Karten und Telefonliste auf Papier benutzen."
      - "Zahlung: Bargeld bevorzugen, Geschäfte zahlen oft nur bar. Keine hohen Beträge an Fremde."
      - "Nachbarschaft organisieren: Sammelstelle, gemeinsame Infos, Hilfe für Ältere."
      - "Verlässliche Quellen: Radio, Aushänge, Lautsprecherwagen, Rathaus. Gerüchte nicht weiterverbreiten."
      - { t: "Home Office, Banking und Behördengänge verschieben. Wichtige Dokumente nur in Papierform vorzeigen.", critico: false }
noHagas:
  - "Ständig das Handy neu starten oder anrufen: Das belastet Netz und Akku."
  - "Gerüchte aus Messengern weiterleiten."
  - "Notruf 112 zum Testen der Verbindung wählen."
  - "Auf Smart-Home-Schlösser oder Apps als einziges Zugangsmittel vertrauen."
despues:
  - "Netz prüfen, Router aktualisieren, Backup durchführen."
  - "Notfallplan ergänzen: Treffpunkt, Papierliste, Bargeld, Radio, zweite SIM."
prepara:
  basico:
    - { item: "Batterie- oder Kurbelradio (UKW und DAB+)", rec: kurbelradio }
    - { item: "Telefonliste auf Papier, Treffpunkte der Familie" }
    - { item: "Bargeld in kleinen Scheinen" }
    - { item: "Papierkarte der Region", rec: karte }
    - { item: "Powerbank, geladen", rec: powerbank }
  avanzado:
    - { item: "Notfall-Powerstation für Router, Handy, Laptop", rec: powerstation }
    - { item: "Zweite SIM-Karte eines anderen Netzbetreibers" }
    - { item: "PMR-Funkgeräte für Familie und Nachbarn (Reichweite nur wenige km)", rec: walkie }
    - { item: "USV (Notstrom) für den Router", rec: usv }
categorias: [kommunikation, strom-licht, dokumente-bargeld, familie]
comparativas: [kurbelradio, powerbank, powerstation]
faq:
  - q: "Funktioniert die 112 ohne Netz?"
    a: "Die 112 funktioniert auch ohne SIM-Karte und kann sich bei Ausfall Ihres Netzes in ein anderes verfügbares Netz einbuchen. Bei flächendeckendem Ausfall oder Stromausfall ist das aber nicht garantiert. Dann rät das BBK, zur nächsten Polizeiwache, Feuerwache oder zum Krankenhaus zu gehen."
  - q: "Welche Radios empfangen bei Ausfall noch Nachrichten?"
    a: "Batterie-, Kurbel- und Autoradios. Rundfunksender haben eigene Notstromversorgung und senden analog (UKW) und digital (DAB+). Das BBK weist darauf hin, dass ab 2031 bis 2037 DAB+ UKW schrittweise ablösen soll. Wählen Sie daher ein Gerät, das beides empfängt."
  - q: "Brauche ich eine zweite SIM-Karte?"
    a: "Eine zweite SIM eines anderen Netzbetreibers kann helfen, wenn nur ein Netz ausfällt. Bei Stromausfall oder großflächiger Störung fallen meist alle Netze nach einiger Zeit aus. Das Radio bleibt Ihre Informationsquelle."
  - q: "Wie bezahle ich ohne Internet?"
    a: "Mit Bargeld. Kartenterminals und Geldautomaten brauchen Verbindung. Halten Sie einen Wochenbedarf in kleinen Scheinen zu Hause bereit, verteilt auf zwei Verstecke."
  - q: "Was tun bei einem Internetausfall zu Hause?"
    a: "Prüfen Sie zuerst, ob nur ein Gerät, das WLAN oder der ganze Anschluss betroffen ist: Router neu starten, Kabel prüfen, mit mobilen Daten auf der Website Ihres Anbieters nach einer Störungsmeldung suchen. Hilft das nicht, melden Sie die Störung beim Anbieter. Ist auch das Mobilfunknetz weg, handelt es sich vermutlich um einen größeren Ausfall: Radio einschalten und den Notfallplan nutzen."
  - q: "Was tun bei Mobilfunkausfall?"
    a: "Versuchen Sie es mit Flugmodus an/aus und einem Neustart. Prüfen Sie, ob Nachbarn betroffen sind. SMS gehen oft noch durch, wenn Anrufe nicht klappen. In Notfällen wählen Sie die 112; dabei kann sich das Handy in ein anderes verfügbares Netz einbuchen. Bei großflächigem Ausfall gehen Sie zur nächsten Polizei- oder Feuerwache."
  - q: "Wie lange dauert ein Internetausfall?"
    a: "Störungen am Anschluss dauern meist Stunden bis wenige Tage, ein großflächiger Netzausfall kann länger dauern. Die Dauer lässt sich nicht verlässlich vorhersagen. Deshalb sind Radio, Bargeld, Papierkarte und ein verabredeter Treffpunkt die wichtigsten Vorsorgemaßnahmen."
fuentes:
  - { nombre: "BBK: In der Krise informiert sein", url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/In-der-Krise-informiert-sein/in-der-krise-informiert-sein_node.html" }
  - { nombre: "BBK: Warnung in Deutschland (Warnmix)", url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/warnung-in-deutschland_node.html" }
  - { nombre: "Bundesnetzagentur: Telekommunikation", url: "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/start.html" }
  - { nombre: "Deutschlandradio", url: "https://www.deutschlandradio.de/" }
actualizado: 2026-12-06
---

## Internetausfall: Erst die Störung eingrenzen

| Was passiert? | Wahrscheinliche Ursache | Was Sie tun |
| --- | --- | --- |
| Nur ein Gerät hat kein Internet | Gerät, WLAN-Einstellung | Gerät neu starten, WLAN aus und an |
| Kein Gerät im Haushalt hat Internet, Mobilfunk geht | Router, Anschluss oder Anbieter | Router neu starten, Störungsmeldung beim Anbieter mit mobilen Daten prüfen |
| Auch Mobilfunk geht nicht, Nachbarn betroffen | Netzausfall (Mobilfunk, Strom, Leitungen) | Radio einschalten, SMS statt Anruf, Notfallplan aktivieren |
| Strom ist ebenfalls weg | Stromausfall | [Stromausfall: Was tun?](/notfall/stromausfall/), Radio und Taschenlampe nutzen |

## Mobilfunkausfall: Was tun?

Ein Mobilfunkausfall kann regional sein (Funkzelle) oder ein ganzes Netz betreffen. Ein Telefonanschluss über den Router fällt meist zusammen mit dem Internet aus. Prüfen Sie zuerst, ob Nachbarn und andere Netzbetreiber betroffen sind. **Warnungen** erreichen Sie dann nur noch über Radio, Sirenen und Durchsagen: Details unter [Warn-Apps und Warntag](/warn-apps/). Wichtige Nummern finden Sie auf der Seite [Notrufnummern](/notrufnummern/); schreiben Sie sie zusätzlich auf Papier. Und denken Sie daran, dass bei Stromausfall nach wenigen Stunden auch die Funkmasten ausfallen.

## Was bei einem Netzausfall wegfällt

Das BBK beschreibt: Ein Cyberangriff, ein Sturm oder Sabotage kann Mobilfunknetz und Internetzugang beeinträchtigen. Dann können Sie nicht mehr telefonieren, Nachrichten senden oder das Internet nutzen. Fällt das Mobilfunknetz aus, funktionieren auch Warn-Apps und Handy-Warnungen nicht mehr. **Radiosender funktionieren dann weiter.** Auch Router, Kabel-Modem und Telefonanlagen brauchen Strom: Bei einem Stromausfall verlieren Sie in der Regel zuerst WLAN, dann Festnetz-IP-Telefonie und nach Stunden Mobilfunk.

## So organisieren Sie Information und Kontakt

- **Radio:** Deutschlandfunk, Landesrundfunkanstalten (zum Beispiel rbb, NDR, WDR, BR, SWR) und lokale Sender melden amtliche Informationen.
- **Kontakte:** Eine handschriftliche Liste mit wichtigen Nummern (Familie, Arzt, Vermieter, Hausverwaltung). Das BBK empfiehlt das ausdrücklich.
- **Treffpunkte:** Besprechen Sie vorher einen nahen und einen entfernten Treffpunkt.
- **Anlaufstellen:** Rathäuser, Feuerwachen und Notfallinformationspunkte. Fragen Sie vorab bei Ihrer Kommune.

## Mietwohnung: Das sollten Sie wissen

Wer zur Miete wohnt, kann selten in die Infrastruktur eingreifen. Dennoch: Notieren Sie Nummern von Hausverwaltung und Hausmeister, wissen Sie, wo Absperrhähne und Sicherungskasten sind, und sprechen Sie mit Nachbarn über gegenseitige Hilfe.

## Bezahlen und Orientierung

| Aufgabe | Ohne Netz |
| --- | --- |
| Bezahlen | Bargeld, kleine Scheine; viele Läden akzeptieren nur bar |
| Navigieren | Papierkarte, Kompass, Offline-Karten (vorher herunterladen) |
| Info | Radio, Aushänge, Durchsagen |
| Notruf | 112/110; Polizei- oder Feuerwache aufsuchen |
| Dokumente | Papierkopien |

> **Tipp von Zufluchtmodus:** Laden Sie Offline-Karten Ihrer Region vorab herunter und testen Sie zu Hause, was ohne WLAN funktioniert.

## Vorbereitet sein: Radio und Offline-Daten

Wenn Netz und Internet weg sind, kommen offizielle Warnungen weiter über UKW: Ein [Kurbelradio oder Notfallradio](/ausruestung/kurbelradio/) mit Batterie- und Kurbelbetrieb gehört deshalb in jeden Haushalt. Karten, Dokumente, Anleitungen und Familienfotos sichern Sie vorher auf einer [Offline-Notfall-Festplatte](/notfall/stromausfall/offline-notfall-festplatte/), damit Sie auch ohne Cloud darauf zugreifen können. Für Handy und Radio hilft eine geladene [Powerbank](/ausruestung/powerbank/).
