# spickzettel: neues projekt anlegen

Die ausführliche Anleitung steht im [README.md](../README.md) im Hauptordner.
Kurzfassung:

```
content/
  photography/
    mein-projekt/          ← ordnername = url (/photography/mein-projekt/)
      projekt.md           ← titel, tags, layout, status …
      landscape/           ← querformat-bilder hier rein
      portrait/            ← hochformat-bilder hier rein
      square/              ← quadratische bilder (optional)
  graphic-design/          ← genauso wie photography
  videography/
    mein-video/
      projekt.md           ← mit youtube-link
  sound-design/
    mein-sound/
      projekt.md           ← mit video-verweis + cover-bild
```

- **Ordner anlegen = Projekt erscheint. Ordner löschen = Projekt verschwindet.**
- In jedem `beispiel-*`-Ordner liegt eine kommentierte `projekt.md` zum Kopieren.
- `status: live` schaltet ein Projekt frei, `coming-soon` zeigt es verhüllt.
- Nach dem Hochladen (git push oder GitHub-Weboberfläche) baut sich die
  Seite automatisch neu — nach ein paar Minuten ist alles online.
