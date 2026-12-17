# AGENTS.md – Website „Die Ratslegenden“

Arbeitsregeln für KI-Assistenten (Claude, OpenAI Codex) in diesem Repository.

- Dieses Repository ist **öffentlich** (GitHub Pages). Keine privaten Daten, Zugangsdaten oder Schlüssel committen.
- Aufbau und Zweck: `README.md`. Regeln für den täglichen News-Bot: `BOT.md`.
- Die Video-Produktion liegt im Nachbarordner `../mein video studio/`. Dort stehen die verbindlichen Projektregeln und die vollständige Übergabe-Dokumentation (`AGENTS.md`, `HANDOVER.md`, `STATUS.md`, `TODO.md`, `BUGS.md`, `ENTSCHEIDUNGEN.md`). Vor Änderungen an `scripts/abgleich.mjs` diese lesen.
- `scripts/abgleich.mjs` läuft alle 30 Minuten automatisch (Windows-Aufgabe) und committet/pusht nur `data/news.json`, `DREHLISTE.md`, `img/videos`, `data/youtube.json`, `img/youtube`.
- Zuordnung Reel → Meldung über die Quelle nur bei „freien“ Meldungen (ohne Video, keinem anderen Reel zugeordnet) – Blizzard-Hotfix-Sammelartikel teilen sich eine Artikelnummer.
- Nach Änderungen: `node scripts/check-news.mjs` muss „OK“ melden.

## Links aus dem Chat als Referenz

- Schickt die Streamerin im Chat einen Link (z. B. YouTube), wird er abgerufen (Titel, Kanal, Beschreibung,
  Vorschaubild) und als Referenz für das genannte Video-Projekt verwendet. Nicht nur abspeichern, sondern
  den Inhalt wirklich ansehen. Ist der Link nicht erreichbar, das sagen statt zu raten.
- Referenzen werden hier festgehalten:

| Projekt | Referenz-Link | Inhalt | Eingetragen |
|---|---|---|---|
| Pfister-Video | https://youtu.be/xD5V64k2-14 | „Die BESTE Raid-Klasse in WoW Forever hat KAUM JEMAND erwartet“ von Petrit Menethil (@petritwarcraftde) | 2026-12-17 |
| Pfister-Video | https://youtu.be/q3SUwyM_Fw0 | „10 Dinge, die ich gerne FRÜHER gewusst hätte in WoW Forever“ von der gewiefte Goblin (@dergewieftegoblin) | 2026-12-17 |
