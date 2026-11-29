// YouTube-Videos des Kanals @sheeviltv für die Website: data/youtube.json und Vorschaubilder in img/youtube/.
// Quelle sind die öffentlichen Feeds des Kanals (ohne Zugangsdaten). Die Website lädt YouTube erst beim Klick.
// Wird von scripts/abgleich.mjs aufgerufen; von Hand: node scripts/youtube.mjs
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATEI = path.join(WEB, "data", "youtube.json");
const BILDER = path.join(WEB, "img", "youtube");
const KANAL_ID = "UC_CEGcGPGhK0l0gOlXikl1A";
const ANZAHL = 6; // je Sorte (lange Videos / Shorts)

const klartext = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
// Hashtags und die Datums-Kennung der Reels ("2026 11 29 News 2") gehören nicht in den Titel
const titel = (s) => klartext(s).replace(/\s+#.*$/, "").replace(/\s+\d{4} \d{2} \d{2} .*$/, "").replace(/ {3,}/g, " – ").trim();

/** UULF = nur lange Videos, UUSH = nur Shorts */
async function feed(art) {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${art}${KANAL_ID.slice(2)}`, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`Feed ${art}: HTTP ${r.status}`);
  const eintraege = [...(await r.text()).matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1],
    title: titel(e.match(/<title>([^<]*)<\/title>/)?.[1] || ""),
    date: e.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1],
  })).filter((v) => v.id && v.title && v.date);
  return eintraege.sort((a, b) => b.date.localeCompare(a.date)).slice(0, ANZAHL);
}

async function vorschau(id, hochformat) {
  const datei = path.join(BILDER, `${id}.webp`);
  if (fs.existsSync(datei)) return false;
  const namen = hochformat ? ["oardefault", "hqdefault"] : ["maxresdefault", "hqdefault"];
  for (const name of namen) {
    const b = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`, { signal: AbortSignal.timeout(30000) });
    if (!b.ok) continue;
    const roh = path.join(os.tmpdir(), `yt-${id}.jpg`);
    fs.writeFileSync(roh, Buffer.from(await b.arrayBuffer()));
    const [w, h] = hochformat ? [360, 640] : [640, 360];
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", roh, "-vf", `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`,
      "-frames:v", "1", "-quality", "80", datei], { timeout: 60000 });
    fs.rmSync(roh, { force: true });
    return true;
  }
  throw new Error("kein Vorschaubild ladbar");
}

/** Aktualisiert Liste und Bilder. true = etwas geändert. Bei Fehlern bleibt die alte Liste stehen. */
export async function holeYoutube(log = console.log) {
  try {
    const daten = { videos: await feed("UULF"), shorts: await feed("UUSH") };
    if (!daten.videos.length && !daten.shorts.length) throw new Error("Feeds sind leer");
    fs.mkdirSync(BILDER, { recursive: true });
    let geaendert = false;
    for (const [liste, hoch] of [[daten.videos, false], [daten.shorts, true]]) {
      for (const v of liste) {
        try { if (await vorschau(v.id, hoch)) geaendert = true; }
        catch (e) { log(`WARNUNG YouTube-Vorschaubild ${v.id}: ${e.message}`); }
      }
    }
    const neu = JSON.stringify(daten, null, 2) + "\n";
    const alt = fs.existsSync(DATEI) ? fs.readFileSync(DATEI, "utf8").replace(/\r\n/g, "\n") : "";
    if (neu !== alt) {
      fs.writeFileSync(DATEI, neu);
      geaendert = true;
      log(`YouTube: ${daten.videos.length} Videos und ${daten.shorts.length} Shorts übernommen.`);
    }
    // Bilder von Videos entfernen, die nicht mehr gezeigt werden
    const aktiv = new Set([...daten.videos, ...daten.shorts].map((v) => `${v.id}.webp`));
    for (const f of fs.readdirSync(BILDER)) if (!aktiv.has(f)) { fs.rmSync(path.join(BILDER, f)); geaendert = true; }
    return geaendert;
  } catch (e) {
    log(`WARNUNG YouTube nicht erreichbar: ${e.message} – nächster Versuch in 30 Minuten.`);
    return false;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log((await holeYoutube()) ? "YouTube aktualisiert." : "YouTube: nichts geändert.");
}
