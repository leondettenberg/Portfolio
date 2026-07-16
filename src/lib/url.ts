/*
 * URL-Helfer für den base-Pfad.
 *
 * Auf GitHub Pages liegt die Seite oft unter /repo-name/ statt unter /.
 * Damit alle internen Links trotzdem funktionieren, laufen sie durch
 * withBase(). Beispiel: withBase('/photography/') → '/repo-name/photography/'.
 */
export function withBase(pfad: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return base + (pfad.startsWith('/') ? pfad : '/' + pfad);
}
