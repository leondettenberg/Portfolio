/*
 * INHALT-HELFER: Projekte laden, Bilder finden, Markdown rendern.
 */
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { marked } from 'marked';
import { youtubeId } from './youtube';

const alleBilder = import.meta.glob<{ default: ImageMetadata }>(
  '/content/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

/** "01-cosign" -> "cosign" */
export const slug = (id: string) => id.replace(/^\d+[-_]/, '');

/** "CoSign Collective|x Cupra" -> ["CoSign Collective", "x Cupra"] */
export const zeilen = (titel: string) => titel.split('|').map((t) => t.trim());
export const titelFlach = (titel: string) => zeilen(titel).join(' ');

type Sammlung = 'video' | 'fotografie' | 'grafik';

export async function eintraege<S extends Sammlung>(s: S): Promise<CollectionEntry<S>[]> {
  const alle = await getCollection(s, (e: any) => e.data.sichtbar !== false);
  return alle.sort((a: any, b: any) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** Alle Bilder in content/<sammlung>/<id>/<unterordner>/, nach Dateiname sortiert */
export function bilder(sammlung: Sammlung, id: string, unterordner = 'bilder'): ImageMetadata[] {
  const prefix = `/content/${sammlung}/${id}/${unterordner}/`;
  return Object.entries(alleBilder)
    .filter(([p]) => p.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, 'de', { numeric: true }))
    .map(([, m]) => m.default);
}

/** Vorschaubild zu einem YouTube-Video: content/video/<id>/yt-<videoId>.jpg */
export function videoCover(id: string, youtube: string): ImageMetadata | undefined {
  const vid = youtubeId(youtube);
  const pfad = Object.keys(alleBilder).find((p) =>
    p.startsWith(`/content/video/${id}/yt-${vid}.`)
  );
  return pfad ? alleBilder[pfad].default : undefined;
}

/** Große Version für die Lightbox */
export async function grossBild(bild: ImageMetadata) {
  const r = await getImage({ src: bild, width: Math.min(bild.width, 2200), format: 'webp', quality: 82 });
  return { src: r.src, w: r.attributes.width ?? bild.width, h: r.attributes.height ?? bild.height };
}

/** Markdown-Text eines Eintrags in HTML-Teile; <!-- nach-lichtaufbau --> trennt Teil 1 und 2 */
export function textTeile(body: string | undefined): string[] {
  return (body ?? '')
    .split(/<!--\s*nach-lichtaufbau\s*-->/i)
    .map((t) => marked.parse(t.trim(), { async: false }) as string);
}
