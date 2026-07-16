# virtuelles atelier — portfolio von leon dettenberg

Diese Website ist ein **begehbares Atelier**: Röhrenfernseher zeigen deine
Videos, an der Wand hängen deine Fotos, auf dem Tisch liegen Magazine, in der
Kiste stehen Platten mit deinem Sound Design — und ein Zettel an der Tür führt
zu Kontakt & Instagram.

Das Wichtigste: **Du musst nie Code anfassen.** Neue Projekte entstehen, indem
du Ordner mit Bildern und einer kleinen Textdatei anlegst. Push (oder Upload
über die GitHub-Weboberfläche) → die Seite baut sich automatisch neu.

---

## Inhalt

1. [Erste Einrichtung (einmalig)](#1-erste-einrichtung-einmalig)
2. [Ein Projekt hinzufügen](#2-ein-projekt-hinzufügen)
3. [Die projekt.md im Detail](#3-die-projektmd-im-detail)
4. [Bilder: Formate & Größen](#4-bilder-formate--größen)
5. [Hochladen ohne Terminal (GitHub-Weboberfläche)](#5-hochladen-ohne-terminal)
6. [Wie der Deploy funktioniert](#6-wie-der-deploy-funktioniert)
7. [Name, E-Mail, Instagram ändern](#7-name-e-mail-instagram-ändern)
8. [Lokal arbeiten (optional)](#8-lokal-arbeiten-optional)
9. [Raum-Grafiken austauschen](#9-raum-grafiken-austauschen)
10. [Aufbau des Codes](#10-aufbau-des-codes)

---

## 1. Erste Einrichtung (einmalig)

1. Lege auf [github.com](https://github.com) ein neues Repository an
   (z. B. `virtuelles-atelier`, öffentlich).
2. Lade dieses Projekt dort hoch (per `git push` oder als Upload).
3. Im Repository: **Settings → Pages → Build and deployment → Source:**
   dort **"GitHub Actions"** auswählen.
4. Einmal etwas pushen (oder im Tab **Actions** den Workflow
   *"deploy auf github pages"* manuell starten).

Nach 2–3 Minuten ist die Seite online unter
`https://<dein-benutzername>.github.io/<repo-name>/`.

> **Eigene Domain oder Cloudflare Pages?**
> - Eigene Domain: in [astro.config.mjs](astro.config.mjs) bei
>   `EIGENE_DOMAIN` eintragen und in den GitHub-Pages-Einstellungen die
>   Domain hinterlegen.
> - Cloudflare Pages: Repo bei Cloudflare verbinden, Build-Befehl
>   `npm run build`, Ausgabe-Ordner `dist`. Mehr ist nicht nötig —
>   die Konfiguration erkennt Cloudflare automatisch.

---

## 2. Ein Projekt hinzufügen

Alles lebt im Ordner [content/](content/). Es gibt vier Kategorien:

```
content/
├── photography/      fotos (wand oder magazin)
├── graphic-design/   poster, cover, artworks
├── videography/      youtube-videos (tv-wand)
└── sound-design/     sound design zu videos (plattenkiste)
```

**Ordner anlegen = Projekt erscheint auf der Seite.
Ordner löschen = Projekt verschwindet.** Mehr Regeln gibt es nicht.

### Foto-Projekt (auch Grafikdesign, funktioniert identisch)

```
content/photography/mein-shooting/     ← ordnername = url-teil (klein, mit bindestrichen)
├── projekt.md                         ← infos zum projekt (siehe unten)
├── landscape/                         ← alle querformat-bilder
│   ├── 01.jpg
│   └── 02.jpg
├── portrait/                          ← alle hochformat-bilder
│   └── 03.jpg
└── square/                            ← quadratische bilder (optional)
```

Die Bilder werden **alphabetisch sortiert** — benenne sie einfach
`01.jpg`, `02.jpg`, `03.jpg`, … in der Reihenfolge, in der sie in der
Galerie auftauchen sollen.

### Video-Projekt

```
content/videography/mein-musikvideo/
├── projekt.md          ← enthält den youtube-link
└── cover.jpg           ← optional: eigenes vorschaubild (sonst youtube-thumbnail)
```

### Sound-Design-Projekt

```
content/sound-design/mein-sound/
├── projekt.md          ← verweist auf ein video
└── cover.jpg           ← das "vinyl-cover" (am besten quadratisch)
```

In jedem `beispiel-*`-Ordner liegt eine fertig kommentierte `projekt.md`
zum Kopieren.

---

## 3. Die projekt.md im Detail

Die `projekt.md` beginnt und endet mit `---`. Dazwischen stehen die Infos
(„Frontmatter"). **Achtung: Einrückung und Doppelpunkte genau übernehmen.**

### photography & graphic-design

```yaml
---
title: nachtschicht im studio        # pflicht: anzeigename
date: 2026-03-15                     # optional: datum (jahr wird angezeigt)
tags: [musiker, studio]              # optional: schlagworte, frei wählbar
layout: wall                         # "wall" = foto-wand · "magazine" = tisch
status: live                         # "live" = online · "coming-soon" = verhüllt
order: 1                             # kleine zahl = weiter vorn
description: >                       # optional: text auf der projektseite
  ein satz oder zwei über das projekt.
cover: landscape/01.jpg              # optional: titelbild (sonst erstes bild)
captions:                            # optional: bildunterschriften
  "01.jpg": backstage, berlin
  "02.jpg": soundcheck
---
```

### videography

```yaml
---
title: mein musikvideo
youtube: https://www.youtube.com/watch?v=XXXXXXXXXXX   # link ODER nur die id
cover: cover.jpg                     # optional, sonst youtube-thumbnail
status: live
order: 1
description: >
  regie & schnitt für …
---
```

### sound-design

```yaml
---
title: sound für mein musikvideo
video: mein-musikvideo               # ordnername eines videography-projekts
                                     # ODER eine eigene youtube-url/id
cover: cover.jpg                     # das vinyl-cover
status: live
order: 1
description: >
  foley, atmos & mix für …
---
```

**Die Verlinkung:** Zeigt `video:` auf den Ordnernamen eines
videography-Projekts, verlinken sich beide Seiten automatisch gegenseitig
(„sound design zu diesem video" ↔ „gehört zum video").

**status: coming-soon** zeigt das Projekt verhüllt und ausgegraut im Raum
(nicht klickbar) — perfekt zum Anteasern.

---

## 4. Bilder: Formate & Größen

- **Formate:** JPG, PNG oder WebP hochladen — der Build erzeugt daraus
  automatisch optimierte WebP/AVIF-Varianten in mehreren Größen
  (responsive `srcset`). Du musst nichts vorher verkleinern oder umwandeln.
- **Empfohlene Größe:** längste Kante **2000–2500 px**, JPG-Qualität ~85.
  Größer geht auch, macht den Build nur langsamer.
- **Nicht hochladen:** RAW-Dateien, TIFFs oder 40-MB-Originale.
- **Ordner = Ausrichtung:** `landscape/` (quer), `portrait/` (hoch),
  `square/` (quadratisch). Danach richtet sich die Galerie-Darstellung.
- **Vinyl-Cover:** quadratisch, mindestens 1000×1000 px.
- **Video-Cover:** 16:9, mindestens 1280×720 px.

---

## 5. Hochladen ohne Terminal

Alles geht komplett über die GitHub-Weboberfläche im Browser:

**Neues Projekt anlegen:**

1. Öffne dein Repository auf github.com und navigiere in den passenden
   Kategorie-Ordner, z. B. `content/photography/`.
2. Klicke **Add file → Create new file**.
3. Tippe als Dateinamen: `mein-shooting/projekt.md`
   (der Schrägstrich legt den Ordner automatisch an!).
4. Füge den Frontmatter-Inhalt ein (von einem Beispiel kopieren) und
   klicke **Commit changes**.

**Bilder hochladen:**

1. Navigiere in den neuen Projektordner.
2. **Add file → Upload files**.
3. GitHub kann keine leeren Ordner anlegen — aber beim Upload kannst du
   die Bilder einfach **per Drag & Drop mitsamt der Ordner**
   (`landscape/`, `portrait/`) ins Fenster ziehen. Alternativ: erst eine
   Datei `landscape/01.jpg` … einzeln anlegen geht nicht, also nutze den
   Drag-&-Drop-Weg oder lade die Bilder hoch und verschiebe sie per
   „Edit file → Dateiname ändern" (`01.jpg` → `landscape/01.jpg`).
4. **Commit changes** — fertig. Nach 2–3 Minuten ist das Projekt online.

**Projekt verstecken:** in der `projekt.md` `status: coming-soon` setzen.
**Projekt löschen:** Projektordner öffnen → `projekt.md` → Mülleimer-Symbol
→ commit (oder den ganzen Ordner lokal löschen und pushen).

---

## 6. Wie der Deploy funktioniert

Im Repo liegt [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
Bei **jedem Push auf `main`** passiert automatisch:

1. GitHub startet eine Build-Maschine.
2. `npm run build` scannt `/content`, erzeugt alle Seiten und rechnet
   alle Bilder in optimierte Größen/Formate um.
3. Das Ergebnis (`dist/`) wird auf GitHub Pages veröffentlicht.

Den Fortschritt siehst du im Tab **Actions**. Schlägt der Build fehl
(z. B. Tippfehler im Frontmatter), bleibt die alte Version online und
im Actions-Log steht, welche Datei das Problem ist.

---

## 7. Name, E-Mail, Instagram ändern

Alle persönlichen Daten stehen an einer Stelle:
[src/site.config.ts](src/site.config.ts) — Name, Untertitel, Beschreibung,
E-Mail (für den Kopieren-Knopf) und der Instagram-Link.
**→ Instagram-Handle eintragen, dort steht noch ein Platzhalter!**

---

## 8. Lokal arbeiten (optional)

Wenn du die Seite vor dem Push lokal ansehen willst:

```bash
npm install        # einmalig
npm run dev        # dev-server auf http://localhost:4321 (live-reload)
npm run build      # kompletter build nach dist/
npm run preview    # den fertigen build lokal ansehen
```

Voraussetzung: [Node.js](https://nodejs.org) ab Version 20.

---

## 9. Raum-Grafiken austauschen

Der Raum ist ein Gerüst für deine eigene Kunst — jede Ebene lässt sich
gegen eigene Illustrationen oder Fotos tauschen.
**→ Ausführliche Anleitung: [ANLEITUNG-RAUM.md](ANLEITUNG-RAUM.md)**

---

## 10. Aufbau des Codes

Für alle, die doch mal reinschauen wollen (alles ist kommentiert):

```
├── content/                  ← DEINE projekte (der einzige ordner, den du brauchst)
├── public/room/              ← die austauschbaren raum-ebenen (svg)
├── src/
│   ├── site.config.ts        ← name, e-mail, instagram
│   ├── content.config.ts     ← liest /content ein, prüft das frontmatter
│   ├── layouts/Base.astro    ← <head>, og-tags, globales css
│   ├── styles/
│   │   ├── global.css        ← farben, typografie (farbwelt = variablen oben)
│   │   └── raum.css          ← desktop-positionen & mobile stapelung
│   ├── components/
│   │   ├── Raum.astro        ← die szene (ebenen + objekte)
│   │   ├── objekte/          ← tv-wand, foto-wand, tisch, vinyl, poster, tür
│   │   ├── GalerieSeite.astro← galerie (wall & magazin-look)
│   │   └── …dialoge, karten, video-fassade
│   ├── scripts/              ← vanilla typescript: parallax, overlays, galerie
│   ├── lib/                  ← helfer: bilder, youtube, projekt-verknüpfung
│   └── pages/                ← die routen (index + 4 kategorien + projektseiten)
└── .github/workflows/        ← automatischer deploy
```

Technik-Stichworte: [Astro 5](https://astro.build) (statischer Export),
Content Collections (glob-Loader auf `/content`), `astro:assets`/sharp für
responsive WebP/AVIF-Bilder, Vanilla TypeScript für alle Interaktionen,
kein Framework, keine externen Fonts, YouTube nur über *nocookie* und
Click-to-load.
