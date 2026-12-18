---
title: "Cyberangriff und IT-Ausfall: Was tun? Schutz für Privatpersonen und Notfallplan"
nombre: Cyberangriff
subtitle: "Wenn Systeme ausfallen, Konten gehackt oder Daten verschlüsselt werden"
description: "Cyberangriff in Deutschland: Was Privatpersonen bei Hackerangriff, Ransomware, Phishing und Ausfall von Banking oder Mobilfunk tun. Mit Checkliste, BSI-Empfehlungen und PDF."
icon: shield-alert
photo: ciber
grupo: sociedad
orden: 2
resumen: "Ruhe bewahren, betroffene Geräte vom Netz trennen, Passwörter ändern, Bank und Provider informieren, Anzeige erstatten und für den Ausfall von Banking, Mobilfunk und Internet Vorsorge treffen."
escena:
  lugar: "Home Office, Hamburg"
  hora: "08:05"
  texto: >-
    Ihr Laptop zeigt eine rote Meldung: „Ihre Dateien wurden verschlüsselt.“ Ein Zähler läuft, 72 Stunden. Auf dem Handy hat Ihre Bank eine Nachricht geschickt: „Ungewöhnliche Aktivität.“ Dann fällt das Internet aus.
  gancho: >-
    Panik nützt dem Angreifer. Ein ruhiger Plan nützt Ihnen.
senales:
  - "Ihr Gerät zeigt eine Lösegeldforderung, Dateien sind nicht mehr zugänglich oder haben fremde Endungen."
  - "Konten wurden gehackt: unbekannte Anmeldungen, Passwort geändert, fremde Buchungen."
  - "Dienste (Banken, Mobilfunk, Internet, Verwaltung, Energie) fallen großflächig aus; Behörden sprechen von einem Cyberangriff."
primero:
  - "<strong>Gerät vom Netz trennen</strong> (WLAN aus, Netzwerkkabel ziehen), nicht ausschalten, wenn Beweise wichtig sind."
  - "<strong>Passwörter ändern</strong> von einem sicheren Gerät: E-Mail zuerst, dann Banking, Shops, Soziale Medien. <strong>2-Faktor</strong> aktivieren."
  - "<strong>Bank</strong> informieren und Karten sperren (116 116 für Sperr-Notruf), Kontoauszüge prüfen."
  - "<strong>Kein Lösegeld zahlen</strong>, nichts anklicken. Beweise sichern (Screenshots)."
  - "<strong>Anzeige</strong> bei der Polizei, Meldung beim BSI und bei der Verbraucherzentrale. Bei Datenverlust Datenschutzbehörde."
fases:
  - titulo: Sofort
    cuando: "Erste 30 Minuten"
    pasos:
      - { t: "Betroffene Geräte sofort vom Internet trennen (WLAN aus, LAN-Kabel ab). Nicht weiter benutzen.", critico: true }
      - "Nichts bezahlen, nicht mit den Erpressern kommunizieren. Bildschirm fotografieren."
      - { t: "Von einem sauberen Gerät: Passwörter ändern (E-Mail zuerst), Zwei-Faktor-Authentifizierung aktivieren, bestehende Sitzungen abmelden.", critico: true }
      - "Bank und Kreditkartenanbieter anrufen. Bei unbekannten Buchungen: Karte sperren (116 116)."
      - "Familie, Kollegen und Kontakte warnen, falls von Ihrem Konto Nachrichten verschickt wurden."
  - titulo: Schaden eingrenzen
    cuando: "Erste Stunden bis Tage"
    pasos:
      - "Backups prüfen: Sind sie unverschlüsselt und offline? Nicht an das infizierte System anschließen."
      - "Gerät professionell bereinigen lassen oder neu aufsetzen. Daten nur aus sauberen Backups wiederherstellen."
      - "Anzeige bei der Polizei (online über die Onlinewache) und Meldung an das BSI. Betroffene Plattformen und Provider informieren."
      - "Bei gestohlenen Daten: Schufa und Kreditkonten beobachten, Identitätsmissbrauch melden."
      - { t: "Bei Datenpanne in einer Firma oder Organisation: DSGVO-Meldepflicht innerhalb von 72 Stunden beachten.", critico: true }
  - titulo: Wenn Dienste großflächig ausfallen
    cuando: "Bei Ausfall von Bank, Mobilfunk, Internet"
    pasos:
      - "Bargeld, Papier und Radio nutzen. Informationen kommen über Rundfunk und Behörden."
      - "Wichtige Nummern und Adressen auf Papier. Treffpunkte mit Familie vereinbaren."
      - "Das Handy sparsam einsetzen. Bei Mobilfunkausfall Polizei- oder Feuerwachen aufsuchen."
      - "Auf Falschinformationen achten: nur amtliche Quellen nutzen (Radio, NINA, Behördenseiten)."
noHagas:
  - "Lösegeld zahlen: Es garantiert nichts und finanziert Kriminelle."
  - "Das infizierte Gerät weiter benutzen oder Backups anschließen."
  - "Unbekannte Anhänge oder Links öffnen, auch nicht von bekannten Absendern ohne Rückfrage."
  - "Dasselbe Passwort für mehrere Dienste nutzen."
  - "Dem „Support-Anrufer“ Fernzugriff gewähren."
  - "Überstürzt Geld überweisen."
despues:
  - "Alle Konten prüfen, Passwort-Manager und 2FA einrichten."
  - "Geräte und Software aktualisieren, Virenscanner prüfen."
  - "Backup-Strategie umsetzen (3-2-1: 3 Kopien, 2 Medien, 1 extern)."
  - "Familie schulen: Phishing, Fake-Shops, Anrufbetrug."
prepara:
  basico:
    - { item: "Passwort-Manager und 2-Faktor-Authentifizierung", rec: fido-key }
    - { item: "Regelmäßige Backups auf externer Festplatte (offline)", rec: externe-festplatte }
    - { item: "Bargeld und Papierliste mit Nummern (Bank, Sperr-Notruf 116 116)" }
    - { item: "Radio als Informationsquelle", rec: kurbelradio }
    - { item: "Software und Betriebssystem aktuell halten" }
  avanzado:
    - { item: "FIDO2-Sicherheitsschlüssel für wichtige Konten", rec: fido-key }
    - { item: "Verschlüsselter USB-Stick für Dokumente", rec: verschluesselter-stick }
    - { item: "Zweite SIM-Karte eines anderen Netzbetreibers oder Notfall-Hotspot" }
    - { item: "Netzwerkgeräte mit USV schützen", rec: usv }
categorias: [kommunikation, dokumente-bargeld, strom-licht, sicherheit-zuhause]
comparativas: [kurbelradio, powerbank]
faq:
  - q: "Was ist Ransomware?"
    a: "Ransomware ist Schadsoftware, die Dateien verschlüsselt und Lösegeld verlangt, damit man sie wieder lesen kann. Sie gelangt oft über Phishing-E-Mails, manipulierte Anhänge oder Sicherheitslücken auf das Gerät. Zahlen Sie nicht: Es gibt keine Garantie, und es motiviert weitere Angriffe. Backups sind der beste Schutz."
  - q: "Wo melde ich einen Cyberangriff?"
    a: "Erstatten Sie Anzeige bei der Polizei (Onlinewache Ihres Bundeslandes). Unternehmen und Organisationen können Vorfälle dem BSI melden. Für Betrugsmaschen helfen die Verbraucherzentralen. Bei Datenabfluss mit personenbezogenen Daten gilt in Organisationen eine Meldepflicht an die Datenschutzbehörde."
  - q: "Wie sichere ich meine Konten am besten?"
    a: "Nutzen Sie einen Passwort-Manager mit langen, einzigartigen Passwörtern und aktivieren Sie die Zwei-Faktor-Authentifizierung, am besten mit App oder Sicherheitsschlüssel statt SMS. Installieren Sie Updates automatisch."
  - q: "Was tun, wenn Online-Banking nicht mehr funktioniert?"
    a: "Prüfen Sie die Meldungen Ihrer Bank. Halten Sie Bargeld bereit und nutzen Sie Filiale oder Geldautomaten, soweit verfügbar. Kontaktieren Sie Ihre Bank nur über offizielle Wege, nicht über Links in Nachrichten. Sperr-Notruf: 116 116."
fuentes:
  - { nombre: "BSI für Bürger: Verbraucherinnen und Verbraucher", url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html" }
  - { nombre: "BBK: In der Krise informiert sein", url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/In-der-Krise-informiert-sein/in-der-krise-informiert-sein_node.html" }
  - { nombre: "Verbraucherzentrale", url: "https://www.verbraucherzentrale.de/" }
actualizado: 2026-11-24
---

## Cyberangriffe betreffen auch Sie

Cyberangriffe richten sich nicht nur gegen Behörden und Unternehmen. Das BBK nennt Sabotage und Cyberangriffe auf IT-Systeme von Stromversorgern als mögliche Ursache von Stromausfällen. Für Privatpersonen bedeuten Cyberangriffe vor allem **Kontenübernahmen, Betrug (Phishing, Fake-Shops, Anrufbetrug), Ransomware und Datenverlust**. Der beste Schutz ist Hygiene: starke Passwörter, Updates, Backups.

## Die fünf wichtigsten Schutzmaßnahmen

1. **Passwort-Manager** und für jedes Konto ein eigenes, langes Passwort.
2. **Zwei-Faktor-Authentifizierung** überall, wo es angeboten wird.
3. **Updates** für Betriebssystem, Browser und Apps automatisch.
4. **Backups** nach der 3-2-1-Regel: 3 Kopien, 2 verschiedene Medien, 1 getrennt vom Netz.
5. **Skepsis** bei E-Mails und Anrufen, die Druck machen („sofort“, „letzte Mahnung“, „Konto gesperrt“).

## Phishing erkennen

- Unbekannter Absender, merkwürdige Adresse, Rechtschreibfehler, Anrede „Sehr geehrter Kunde“.
- Dringender Handlungsdruck, Drohungen, Gewinnversprechen.
- Link führt auf eine andere Adresse als angezeigt (Mauszeiger darüber halten).
- Anhänge von unbekannten Absendern (ZIP, PDF, Office-Makros).
- Anrufe angeblicher „Bank-“ oder „Microsoft-Mitarbeiter“, die Fernzugriff verlangen.

## Wenn Banking, Internet oder Mobilfunk ausfallen

Digitale Dienste sind verwundbar. Planen Sie für den Ausfall:

| Bereich | Plan B |
| --- | --- |
| Bezahlen | Bargeld in kleinen Scheinen (ein Wochenbedarf) |
| Information | Batterie- oder Kurbelradio, amtliche Durchsagen |
| Kommunikation | Papierliste mit Nummern, Treffpunkte, SMS statt Internet |
| Navigation | Papierkarte der Region |
| Dokumente | Kopien in Papierform und auf USB-Stick |

Mehr zur Vorsorge: [Bargeld und Dokumente](/vorsorge/dokumente-bargeld/) und [Information und Kommunikation](/vorsorge/kommunikation/).

> **Tipp von Zufluchtmodus:** Der BSI-Ratgeber für Verbraucher erklärt verständlich, wie Sie Ihre Konten und Geräte absichern. Er ist der beste Startpunkt.
