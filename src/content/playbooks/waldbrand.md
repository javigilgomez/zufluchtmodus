---
title: "Waldbrand: Verhalten, Vorsorge und Flucht (Waldbrandgefahrenindex, Checkliste)"
nombre: Waldbrand
subtitle: "Trockenheit, Funken, Rauch"
description: "Waldbrand in Deutschland: Waldbrandgefahrenindex des DWD, richtiges Verhalten im Wald, Flucht bei Feuer und Rauch, Schutz von Haus und Garten, Checkliste und PDF."
icon: flame
photo: incendio
grupo: naturaleza
orden: 5
resumen: "Im Wald kein Feuer und nicht rauchen, bei Waldbrand sofort 112, Feuer meiden, quer zur Windrichtung fliehen und Rauch meiden. Zuhause Fenster schließen."
senales:
  - "Der DWD meldet hohen Waldbrandgefahrenindex (Stufe 4 oder 5), Trockenheit, Hitze und Wind."
  - "Rauchgeruch, Rauchsäule, Funkenflug, Lautsprecherdurchsagen oder Warnung über NINA."
  - "Behörden sperren Waldgebiete oder ordnen Evakuierung an."
primero:
  - "<strong>112</strong> wählen: Ort, Rauch/Feuer, Windrichtung, Personen in Gefahr."
  - "<strong>Weg vom Feuer</strong>, quer zur Windrichtung, auf Wegen oder offenen Flächen, nie bergauf in Feuerrichtung."
  - "<strong>Rauch meiden</strong>, Mund und Nase mit feuchtem Tuch schützen."
  - "<strong>Zuhause:</strong> Fenster und Türen schließen, Lüftung aus, Radio und NINA einschalten, Notfallrucksack bereit."
  - "Bei Evakuierungsaufforderung <strong>sofort gehen</strong>."
fases:
  - titulo: Vorbeugung
    cuando: "Bei Trockenheit"
    pasos:
      - "DWD-Waldbrandgefahrenindex prüfen und Warnungen beachten."
      - "Im Wald nicht rauchen, kein offenes Feuer, nicht grillen (in vielen Bundesländern verboten, teils ganzjährig/bis 31. Oktober)."
      - "Nicht auf trockenem Gras parken (heißer Katalysator), keine Glasflaschen oder Müll liegen lassen."
      - "Garten: Trockenes Laub und Gestrüpp entfernen, Abstand zu Gebäuden schaffen, Gartenschlauch und Wasser bereithalten."
  - titulo: Bei Waldbrand
    cuando: "Sofort"
    pasos:
      - { t: "112 anrufen: genauer Ort, Wegepunkte, Rauch/Feuer, Windrichtung, Gefährdete.", critico: true }
      - { t: "Quer zur Windrichtung vom Feuer weg, auf breite Wege, Lichtungen, Gewässer, bereits verbrannte Flächen. Nie bergauf fliehen.", critico: true }
      - "Nasses Tuch vor Mund und Nase, flach bleiben, wenn der Rauch dicht ist."
      - "Fahrzeuge so abstellen, dass Einsatzkräfte durchkommen. Keine Fotos am Brandort."
      - "Anweisungen der Feuerwehr befolgen, Sperrungen akzeptieren."
  - titulo: Zuhause bei Rauch und Evakuierung
    cuando: "Wenn das Feuer näherkommt"
    pasos:
      - "Fenster und Türen schließen, Lüftung aus, Radio und NINA einschalten. Haustiere hereinholen."
      - "Gartenmöbel, Brennholz, Gasflaschen vom Haus entfernen. Sprinkler/Wasser bereithalten, wenn gefahrlos möglich."
      - { t: "Bei Evakuierungsaufforderung sofort gehen: Notfallrucksack, Medikamente, Dokumente, Haustiere. Strom und Gas abstellen.", critico: true }
noHagas:
  - "Im Wald rauchen, grillen oder Feuer machen."
  - "Bergauf vor einem Feuer fliehen."
  - "Glasflaschen oder Zigaretten wegwerfen."
  - "Mit Auto in den Rauch fahren."
  - "Das Haus mit dem Gartenschlauch zu „verteidigen“, wenn Evakuierung angeordnet ist."
despues:
  - "Nicht zurückkehren, bevor die Behörden freigeben."
  - "Schäden dokumentieren und der Versicherung melden."
prepara:
  basico:
    - { item: "Notfallrucksack bereit", rec: rucksack }
    - { item: "FFP2-Masken für Rauch", rec: ffp2 }
    - { item: "Radio und NINA", rec: kurbelradio }
    - { item: "Trinkwasser und Vorrat", rec: mineralwasser }
  avanzado:
    - { item: "Feuerlöscher, Löschdecke im Haus", rec: [feuerloescher, loeschdecke] }
    - { item: "Gartenschlauch, Wasseranschluss und Pumpe", rec: tauchpumpe }
    - { item: "Rauchmelder in allen Räumen", rec: rauchmelder }
categorias: [notfallrucksack, sicherheit-zuhause, kommunikation, gesundheit]
comparativas: [kurbelradio, stirnlampen]
faq:
  - q: "Was ist der Waldbrandgefahrenindex?"
    a: "Der DWD berechnet täglich die Waldbrandgefahr in fünf Stufen (sehr gering bis sehr hoch) auf Basis von Temperatur, Feuchte, Wind und Trockenheit der Vegetation. Bei Stufe 4 und 5 ist besondere Vorsicht geboten."
  - q: "Wohin fliehe ich bei einem Waldbrand?"
    a: "Quer zur Windrichtung vom Feuer weg, auf breite Wege, Lichtungen oder Gewässer. Nicht bergauf, weil sich Feuer dort schneller ausbreitet, und nicht in Senken, in denen sich Rauch sammelt."
  - q: "Darf ich im Wald rauchen?"
    a: "In den meisten Bundesländern gilt ein Rauchverbot im Wald in der Waldbrandsaison (häufig 1. März bis 31. Oktober). Bei hoher Gefahr ist Feuer im Wald überall verboten. Informieren Sie sich bei Ihrem Landesforst."
fuentes:
  - { nombre: "DWD: Waldbrandgefahrenindex", url: "https://www.dwd.de/DE/leistungen/waldbrandgef/waldbrandgef.html" }
  - { nombre: "BBK: Vorsorge und Handeln bei Hitze und Dürre (Waldbrand)", url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Mit-Naturgefahren-umgehen/Hitze-Duerre/hitze-duerre_node.html" }
  - { nombre: "BBK: Brandschutz", url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Brandschutz/brandschutz_node.html" }
actualizado: 2026-11-24
---

## Waldbrand ist auch in Deutschland ein Thema

Trockene Sommer, Hitze und Monokulturen aus Kiefern machen Waldbrände wahrscheinlicher, etwa in Brandenburg, Sachsen, Niedersachsen, Rheinland-Pfalz und im Harz. Fast alle Waldbrände werden von Menschen ausgelöst: durch Zigaretten, Grills, Funken, Glas. Deshalb gilt: **Vorbeugen ist die wichtigste Regel.**

## Rauch und Gesundheit

Rauch reizt Atemwege und Augen. Menschen mit Asthma, Herz-Kreislauf-Erkrankungen, Kinder und Ältere sollten bei Rauch drinnen bleiben, Fenster schließen und Lüftungen ausschalten. FFP2-Masken filtern Partikel, aber kein Kohlenmonoxid.

> **Tipp von Zufluchtmodus:** Prüfen Sie im Sommer täglich den Waldbrandgefahrenindex, bevor Sie in den Wald gehen oder grillen.
