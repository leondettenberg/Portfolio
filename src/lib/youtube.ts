/*
 * YouTube-Helfer.
 *
 * Im Frontmatter darf sowohl ein kompletter Link als auch nur die
 * 11-stellige Video-ID stehen — hier wird beides zur ID normalisiert.
 * Eingebettet wird IMMER über youtube-nocookie.com (Datenschutz-Modus),
 * und erst NACHDEM jemand aktiv auf Play geklickt hat (Click-to-load).
 */

/** Zieht die Video-ID aus einer URL oder gibt eine reine ID unverändert zurück. */
export function youtubeId(eingabe: string): string | null {
  const wert = eingabe.trim();
  // schon eine reine ID? (11 Zeichen aus Buchstaben/Zahlen/-/_)
  if (/^[\w-]{11}$/.test(wert)) return wert;
  // gängige URL-Formen: watch?v=, youtu.be/, /embed/, /shorts/, /live/
  const treffer = wert.match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return treffer ? treffer[1] : null;
}

/** Offizielles Vorschaubild von YouTube (wird nur geladen, wenn kein eigenes Cover da ist). */
export function youtubeVorschau(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Embed-URL im Datenschutz-Modus. autoplay=1 ist ok, weil das iframe
 *  überhaupt erst nach einem bewussten Klick auf Play erzeugt wird. */
export function youtubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}
