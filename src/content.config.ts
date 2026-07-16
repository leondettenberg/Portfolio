/*
 * ─────────────────────────────────────────────────────────────
 *  CONTENT COLLECTIONS — hier wird /content eingelesen
 * ─────────────────────────────────────────────────────────────
 *  Beim Build scannt Astro die vier Ordner unter /content.
 *  Jeder Unterordner mit einer projekt.md wird zu einem Projekt.
 *  Ordner anlegen = Projekt erscheint, Ordner löschen = weg.
 *
 *  Die Schemas unten prüfen das Frontmatter der projekt.md und
 *  setzen sinnvolle Standardwerte, damit fast alles optional ist.
 *  Tippfehler im Frontmatter → verständliche Fehlermeldung beim Build.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Lädt alle projekt.md-Dateien aus einem Kategorie-Ordner.
 * Der Projekt-Slug (= URL-Teil) ist der Ordnername,
 * z. B. content/photography/mein-shooting/projekt.md → "mein-shooting".
 */
function projektOrdner(kategorie: string) {
  return glob({
    pattern: '*/projekt.md',
    base: `./content/${kategorie}`,
    generateId: ({ entry }) => entry.replace(/[\\/]projekt\.md$/i, ''),
  });
}

/** Felder, die ALLE Projekt-Typen gemeinsam haben */
const basisFelder = {
  /** Anzeigename des Projekts (Pflichtfeld) */
  title: z.string(),
  /** "live" = klickbar · "coming-soon" = verhüllt im Raum, nicht klickbar */
  status: z.enum(['live', 'coming-soon']).default('live'),
  /** Kleine Zahl = weiter vorn. Projekte ohne order landen hinten. */
  order: z.number().default(999),
  /** Kurzer Beschreibungstext — erscheint auf der Projektseite und in Link-Vorschauen */
  description: z.string().default(''),
};

/** Schema für Foto- und Grafikdesign-Projekte */
const bildProjekt = z.object({
  ...basisFelder,
  /** Datum des Shoots/Projekts (optional), Format: 2026-03-15 */
  date: z.coerce.date().optional(),
  /** Freie Schlagworte, z. B. [musiker, mode, studio, show] */
  tags: z.array(z.string()).default([]),
  /** Dateiname des Titelbilds relativ zum Projektordner, z. B. "landscape/hero.jpg".
   *  Ohne Angabe wird automatisch das erste Bild genommen. */
  cover: z.string().optional(),
  /** "wall" = hängt an der Foto-Wand · "magazine" = liegt als Magazin auf dem Tisch */
  layout: z.enum(['wall', 'magazine']).default('wall'),
  /** Bildunterschriften: Dateiname → Text, z. B.  captions: { "01.jpg": "backstage, berlin" } */
  captions: z.record(z.string(), z.string()).default({}),
});

/** Schema für Video-Projekte */
const videoProjekt = z.object({
  ...basisFelder,
  /** YouTube-Link ODER nur die Video-ID, beides funktioniert */
  youtube: z.string(),
  /** Optionales eigenes Titelbild (Dateiname im Projektordner).
   *  Ohne Angabe wird das YouTube-Vorschaubild benutzt. */
  cover: z.string().optional(),
});

/** Schema für Sound-Design-Projekte */
const soundProjekt = z.object({
  ...basisFelder,
  /** ENTWEDER der Ordnername eines videography-Projekts (dann werden
   *  beide Seiten gegenseitig verlinkt) ODER eine eigene YouTube-URL/ID */
  video: z.string(),
  /** Vinyl-Cover-Bild (Dateiname im Projektordner), am besten quadratisch */
  cover: z.string().optional(),
});

export const collections = {
  photography: defineCollection({ loader: projektOrdner('photography'), schema: bildProjekt }),
  'graphic-design': defineCollection({ loader: projektOrdner('graphic-design'), schema: bildProjekt }),
  videography: defineCollection({ loader: projektOrdner('videography'), schema: videoProjekt }),
  'sound-design': defineCollection({ loader: projektOrdner('sound-design'), schema: soundProjekt }),
};
