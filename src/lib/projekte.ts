/*
 * Projekt-Helfer: lädt Kollektionen sortiert und
 * bereitet Video-/Sound-Verknüpfungen auf.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { youtubeId } from './youtube';

type Kategorie = 'photography' | 'graphic-design' | 'videography' | 'sound-design';

/** Sortierung: erst `order` (klein → vorn), dann Titel. */
function sortiert<T extends { data: { order: number; title: string } }>(liste: T[]): T[] {
  return [...liste].sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'de')
  );
}

export async function ladeProjekte<K extends Kategorie>(kategorie: K) {
  return sortiert(await getCollection(kategorie));
}

export function istLive(eintrag: { data: { status: string } }): boolean {
  return eintrag.data.status === 'live';
}

/**
 * Löst das `video:`-Feld eines Sound-Projekts auf.
 * - Zeigt es auf den Ordnernamen eines videography-Projekts → dieses Projekt
 *   (inkl. gegenseitiger Verlinkung).
 * - Sonst wird es als eigene YouTube-URL/ID interpretiert.
 */
export function verknuepftesVideo(
  sound: CollectionEntry<'sound-design'>,
  videos: CollectionEntry<'videography'>[]
): { videoProjekt: CollectionEntry<'videography'> | null; ytId: string | null } {
  const ziel = videos.find((v) => v.id === sound.data.video);
  if (ziel) return { videoProjekt: ziel, ytId: youtubeId(ziel.data.youtube) };
  return { videoProjekt: null, ytId: youtubeId(sound.data.video) };
}

/** Alle Sound-Projekte, die auf ein bestimmtes Video-Projekt zeigen. */
export function soundsZuVideo(
  video: CollectionEntry<'videography'>,
  sounds: CollectionEntry<'sound-design'>[]
): CollectionEntry<'sound-design'>[] {
  return sounds.filter((s) => s.data.video === video.id);
}
