/*
 * ─────────────────────────────────────────────────────────────
 *  BILD-HELFER — findet alle Bilder eines Projekts in /content
 * ─────────────────────────────────────────────────────────────
 *  import.meta.glob sammelt beim Build ALLE Bilddateien unter
 *  /content ein. Astro/sharp erzeugt daraus automatisch
 *  optimierte WebP/AVIF-Varianten in mehreren Größen.
 *
 *  Die Unterordner landscape/, portrait/ und square/ bestimmen
 *  die Ausrichtung — daraus baut die Galerie später das Layout.
 */
import type { ImageMetadata } from 'astro';

// Alle unterstützten Bildformate in allen Projektordnern.
// (Groß-/Kleinschreibung der Endung ist egal.)
const alleBilder = import.meta.glob<{ default: ImageMetadata }>(
  '/content/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}'
);

export type Orientierung = 'landscape' | 'portrait' | 'square' | 'sonstige';

export interface ProjektBild {
  /** Astro-Bildobjekt — direkt in <Image>/<Picture> einsetzbar */
  bild: ImageMetadata;
  /** aus welchem Unterordner das Bild kommt */
  orientierung: Orientierung;
  /** Dateiname, z. B. "01.jpg" — Schlüssel für captions im Frontmatter */
  dateiname: string;
}

function ordnerZuOrientierung(ordner: string): Orientierung {
  if (ordner === 'landscape') return 'landscape';
  if (ordner === 'portrait') return 'portrait';
  if (ordner === 'square') return 'square';
  return 'sonstige';
}

/**
 * Alle Bilder eines Projekts, alphabetisch sortiert
 * (Dateien einfach 01.jpg, 02.jpg, … nennen → gewünschte Reihenfolge).
 */
export async function bilderFuerProjekt(
  kategorie: string,
  slug: string
): Promise<ProjektBild[]> {
  const prefix = `/content/${kategorie}/${slug}/`;

  const eintraege = Object.entries(alleBilder)
    .filter(([pfad]) => pfad.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, 'de', { numeric: true }));

  const ergebnis: ProjektBild[] = [];
  for (const [pfad, laden] of eintraege) {
    const modul = await laden();
    const rest = pfad.slice(prefix.length); // z. B. "landscape/01.jpg" oder "cover.jpg"
    const teile = rest.split('/');
    ergebnis.push({
      bild: modul.default,
      orientierung: teile.length > 1 ? ordnerZuOrientierung(teile[0]) : 'sonstige',
      dateiname: teile[teile.length - 1],
    });
  }
  return ergebnis;
}

/**
 * Titelbild eines Projekts.
 * 1. Wenn im Frontmatter `cover:` steht → dieses Bild (Pfad relativ zum
 *    Projektordner, z. B. "landscape/hero.jpg" — nur "hero.jpg" geht auch).
 * 2. Sonst → das erste Bild des Projekts.
 * 3. Gibt es gar keine Bilder → null (die Seite zeigt dann einen Platzhalter).
 */
export async function coverFuerProjekt(
  kategorie: string,
  slug: string,
  cover?: string
): Promise<ImageMetadata | null> {
  const bilder = await bilderFuerProjekt(kategorie, slug);
  if (bilder.length === 0) return null;

  if (cover) {
    const gesucht = cover.replace(/^\.?\//, '');
    // exakter Pfad ODER nur der Dateiname stimmt überein
    const prefix = `/content/${kategorie}/${slug}/`;
    for (const [pfad, laden] of Object.entries(alleBilder)) {
      if (pfad === prefix + gesucht) return (await laden()).default;
    }
    const nurName = bilder.find((b) => b.dateiname === gesucht);
    if (nurName) return nurName.bild;
  }
  return bilder[0].bild;
}
