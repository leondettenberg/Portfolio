/*
 * CONTENT COLLECTIONS: liest /content ein.
 *
 *   content/video/<NN-name>/projekt.md       ein Videoprojekt (eigene Seite)
 *   content/fotografie/<NN-name>/projekt.md  eine Bildgruppe auf der Fotoseite
 *   content/grafik/<NN-name>/projekt.md      eine Arbeit auf der Grafikseite
 *
 * Bilder liegen jeweils im Unterordner bilder/ (01.jpg, 02.jpg, ...).
 * Die Nummer vor dem Ordnernamen (01-, 02-) wird aus der URL entfernt.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

function ordner(kategorie: string) {
  return glob({
    pattern: '*/projekt.md',
    base: `./content/${kategorie}`,
    // Ordnername ist die id, z. B. "01-cosign"
    generateId: ({ entry }) => entry.replace(/[\\/]projekt\.md$/i, ''),
  });
}

const video = z.object({
  /** "|" erzwingt einen Zeilenumbruch im großen Titel */
  title: z.string(),
  /** 1 bis 2 Sätze für die Startseite */
  kurz: z.string().default(''),
  order: z.number().default(99),
  jahr: z.number().optional(),
  bereich: z.string().default(''),
  rolle: z.string().default(''),
  equipment: z.string().optional(),
  videos: z.array(z.object({ youtube: z.string(), label: z.string().optional() })).min(1),
  lichtaufbau: z
    .array(z.object({ position: z.string(), geraet: z.string(), text: z.string() }))
    .default([]),
  bildertitel: z.string().default('Fotos'),
  /** false = Projekt ist versteckt */
  sichtbar: z.boolean().default(true),
});

const gruppe = z.object({
  title: z.string(),
  zeile: z.string().default(''),
  /** Eigener Titel für einzelne Bilder, Schlüssel = Bildnummer, z. B. 3: "Kid Kapri" */
  bildtitel: z.record(z.string(), z.string()).default({}),
  order: z.number().default(99),
  sichtbar: z.boolean().default(true),
});

export const collections = {
  video: defineCollection({ loader: ordner('video'), schema: video }),
  fotografie: defineCollection({ loader: ordner('fotografie'), schema: gruppe }),
  grafik: defineCollection({ loader: ordner('grafik'), schema: gruppe }),
};
