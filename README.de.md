# GrepoData Auto Index

Ein Userscript für Grepolis, das bei den Berichten, die du öffnest, automatisch auf den Knopf **Index +** des offiziellen GrepoData City Indexers klickt.

**Sprachen:** [English](README.md) | [Português](README.pt.md) | [Español](README.es.md) | Deutsch | [Français](README.fr.md)

## Funktionen

- **Berichte im Posteingang:** Ein Bericht wird indexiert, sobald du ihn öffnest.
- **Forenthreads:** Alle geteilten Berichte auf der Seite werden nacheinander indexiert, mit 1,5 Sekunden Abstand.
- **Schalter:** neben dem GrepoData-Knopf. „Auto“ gilt für Angriffe, Spionageberichte und alle anderen Berichte und ist standardmäßig eingeschaltet. Bei Unterstützungsberichten erscheint stattdessen ein eigener Schalter „Support“, standardmäßig aus: Bei einer Revolte nützen sie nichts, bei einer Belagerung kannst du ihn einschalten. Beide Einstellungen werden gespeichert.
- **Anmeldung:** Ohne aktive GrepoData-Sitzung stoppt das Script nach der ersten Login-Abfrage (der Knopf zeigt „Auto !“) und läuft weiter, sobald du dich angemeldet und die Seite neu geladen hast.

## Voraussetzungen

- Ein Userscript-Manager: [Tampermonkey](https://www.tampermonkey.net/) oder [Violentmonkey](https://violentmonkey.github.io/).
- Der offizielle [GrepoData City Indexer](https://api.grepodata.com/script/indexer.user.js).
- Ein GrepoData-Konto (das offizielle Script verlangt die Anmeldung beim ersten Indexieren eines Berichts).

## Installation

1. Installiere den offiziellen GrepoData City Indexer und melde dich bei GrepoData an.
2. Öffne den [Installationslink](https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js) und bestätige die Installation in deinem Userscript-Manager.

Der Userscript-Manager hält das Script automatisch aktuell.

## Was es nicht tut

- Es öffnet keine Berichte für dich. Es indexiert nur die Berichte, die du selbst öffnest.
- Es sendet nichts an das Spiel und nichts an GrepoData. Es klickt nur den Knopf des offiziellen Scripts, das den Upload genau so durchführt, als hättest du selbst geklickt.
- Es klickt nie zweimal auf denselben Bericht und nie auf einen bereits indexierten.

## Datenschutz und Kompatibilität

Das Script hat keinen Server, sammelt keine Daten und stellt keine eigenen Netzwerkanfragen. Der gesamte Quellcode umfasst etwa 100 Zeilen. Es funktioniert auf allen Grepolis-Servern.

Unabhängiges Projekt ohne Verbindung zu GrepoData oder InnoGames.
