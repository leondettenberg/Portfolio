# raum-ebenen austauschen

Der Raum besteht aus **vier Schichten**, von hinten nach vorn:

```
1. ebene-hintergrund.svg   wand, boden, lichterkette, lichtstimmung
2. ebene-mitte.svg         teppich, kabel, sticker (hinter den objekten)
3. die "bühne"             die interaktiven objekte (tv-wand, foto-wand, …)
4. ebene-vordergrund.svg   vignette, pflanze, kabel (VOR den objekten)
```

Die drei SVG-Dateien liegen in [public/room/](public/room/) und sind
**reine Bilddateien** — sie enthalten keine Logik. Du kannst sie durch
eigene Illustrationen oder Fotos ersetzen, ohne irgendetwas anderes
anzufassen.

---

## Eine Ebene ersetzen

1. Erstelle deine Grafik im Format **1600 × 1000** (oder größer, gleiches
   Seitenverhältnis 16:10). SVG, PNG oder WebP — alles funktioniert.
2. Speichere sie unter **demselben Dateinamen** in `public/room/`,
   z. B. `ebene-hintergrund.svg` überschreiben.
   - Anderes Format? Dann in [src/components/Raum.astro](src/components/Raum.astro)
     die Dateiendung im `src`-Attribut anpassen
     (z. B. `ebene-hintergrund.svg` → `ebene-hintergrund.png`).
3. Hochladen/pushen — fertig.

**Wichtig für den Vordergrund:** Die Mitte der Grafik muss
durchsichtig sein (Transparenz), sonst verdeckt sie die Objekte.
Klicks gehen automatisch durch diese Ebene hindurch.

**Tipp für Fotos als Hintergrund:** dunkle, entsättigte Bilder funktionieren
am besten — die Projekt-Cover sollen die Farbträger bleiben.

---

## Parallax-Stärke einstellen

In [src/components/Raum.astro](src/components/Raum.astro) hat jede Ebene ein
`data-tiefe`-Attribut — die maximale Bewegung in Pixeln bei Mausbewegung:

```html
<img … data-tiefe="10" />   ← hintergrund: bewegt sich kaum
<img … data-tiefe="18" />   ← mittelgrund
<img … data-tiefe="34" />   ← vordergrund: bewegt sich am stärksten
```

Größere Zahl = mehr Bewegung. `data-tiefe="0"` = Ebene steht still.

---

## Objekte verschieben oder umbauen

Die Positionen aller Objekte (Desktop) stehen gesammelt in
[src/styles/raum.css](src/styles/raum.css) im Block **„POSITIONEN"**:

```css
.objekt--foto   { left: 4%;    top: 12%; width: 27%; }
.objekt--poster { left: 36%;   top: 6%;  width: 23%; }
.objekt--tv     { left: 3%;    top: 52%; width: 22%; }
…
```

Werte ändern, speichern, ansehen — mehr ist es nicht. Auf dem Handy
(unter 860 px Breite) werden die Objekte automatisch untereinander
gestapelt; die Positionen gelten nur für den Desktop.

Das Aussehen der Objekte selbst (TV-Gehäuse, Polaroid-Rahmen, Tisch,
Plattenspieler, Tür) steckt jeweils in einer eigenen Datei unter
[src/components/objekte/](src/components/objekte/) — alles kommentiertes
HTML/CSS/SVG, gut zum Anpassen von Farben, Rahmen oder Details.

---

## Farbwelt ändern

Alle Farben der Seite sind Variablen am Anfang von
[src/styles/global.css](src/styles/global.css):

```css
--bg-raum: #16131a;       /* atelier-wand */
--akzent: #ffb15e;        /* warmes lampenlicht */
--akzent-kalt: #7ec8d8;   /* tv-glow */
--papier: #f2ede2;        /* polaroids & magazinseiten */
…
```

Eine Variable ändern wirkt überall — Raum, Galerie, Overlays.
