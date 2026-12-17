# AGENTS.md – Website „Die Ratslegenden“

Arbeitsregeln für KI-Assistenten (Claude, OpenAI Codex) in diesem Repository.

- Dieses Repository ist **öffentlich** (GitHub Pages). Keine privaten Daten, Zugangsdaten oder Schlüssel committen.
- Aufbau und Zweck: `README.md`. Regeln für den täglichen News-Bot: `BOT.md`.
- Die Video-Produktion liegt im Nachbarordner `../mein video studio/`. Dort stehen die verbindlichen Projektregeln und die vollständige Übergabe-Dokumentation (`AGENTS.md`, `HANDOVER.md`, `STATUS.md`, `TODO.md`, `BUGS.md`, `ENTSCHEIDUNGEN.md`). Vor Änderungen an `scripts/abgleich.mjs` diese lesen.
- `scripts/abgleich.mjs` läuft alle 30 Minuten automatisch (Windows-Aufgabe) und committet/pusht nur `data/news.json`, `DREHLISTE.md`, `img/videos`, `data/youtube.json`, `img/youtube`.
- Zuordnung Reel → Meldung über die Quelle nur bei „freien“ Meldungen (ohne Video, keinem anderen Reel zugeordnet) – Blizzard-Hotfix-Sammelartikel teilen sich eine Artikelnummer.
- Nach Änderungen: `node scripts/check-news.mjs` muss „OK“ melden.

## Referenzvideos für den eigenen Stil

Ziel: Die Videos von She Evil TV sollen **nicht wie typische KI-Videos aussehen**. Die Referenzvideos unten zeigen,
wie echte deutschsprachige WoW-Creator ihre Videos machen. Sie gelten für **alle** Videos (Evils Blizznews,
Guides, Shorts/Reels), nicht für ein einzelnes Projekt.

- Schickt die Streamerin im Chat einen Link (z. B. YouTube), wird er abgerufen (mindestens Titel und Kanal) und
  unten eingetragen. Ist der Link nicht erreichbar, das sagen statt zu raten.
- Die Referenzen sind Vorbild für Machart und Wirkung (Titel, Aufbau, Tempo, Ton), **keine Vorlage zum Kopieren**:
  keine Texte, Bilder, Ausschnitte oder Thumbnails übernehmen, eigener Inhalt und eigene Stimme.
- Was „KI-Look“ meist ausmacht und vermieden werden soll: austauschbare Floskeln („In diesem Video…“, „Lass uns
  eintauchen“), gleichförmige Satzlänge und Betonung, generische Stockbilder oder KI-Bilder ohne Spielszenen,
  überladene Untertitel-Effekte, Titel ohne echte Meinung. Stattdessen: echte Spielszenen, eigene Erfahrung und
  Meinung, lockerer Ton des Streams, konkrete Zahlen und Beispiele.
- Inhalt der Videos (Beschreibung, gesprochener Text, Bilder) ist von der Cloud aus nicht abrufbar, weil YouTube
  dort mit einer Bot-Abfrage sperrt. Zum genauen Ansehen die Videos im Video-Studio am eigenen PC nutzen.

| Referenz-Link | Titel | Kanal | Eingetragen |
|---|---|---|---|
| https://youtu.be/xD5V64k2-14 | „Die BESTE Raid-Klasse in WoW Forever hat KAUM JEMAND erwartet“ | Petrit Menethil (@petritwarcraftde) | 2026-12-17 |
| https://youtu.be/q3SUwyM_Fw0 | „10 Dinge, die ich gerne FRÜHER gewusst hätte in WoW Forever“ | der gewiefte Goblin (@dergewieftegoblin) | 2026-12-17 |
