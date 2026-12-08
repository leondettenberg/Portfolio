// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/*
 * ─────────────────────────────────────────────────────────────
 *  DEPLOYMENT-EINSTELLUNGEN
 * ─────────────────────────────────────────────────────────────
 *  Normalerweise musst du hier NICHTS ändern:
 *
 *  - GitHub Pages:   Die GitHub Action setzt automatisch die
 *                    Variable GITHUB_REPOSITORY. Daraus werden
 *                    `site` (deine Pages-URL) und `base`
 *                    (der Unterordner /repo-name/) abgeleitet.
 *  - Cloudflare Pages: erkennt sich über CF_PAGES_URL selbst.
 *  - Eigene Domain:  Trage sie unten bei EIGENE_DOMAIN ein,
 *                    dann gewinnt sie über alles andere.
 */
const EIGENE_DOMAIN = 'https://leondettenberg.com'; // z. B. 'https://leondettenberg.de'

let site = 'http://localhost:4321';
let base = '/';

if (EIGENE_DOMAIN) {
  site = EIGENE_DOMAIN;
} else if (process.env.CF_PAGES_URL) {
  // Cloudflare Pages liefert die Deploy-URL selbst mit
  site = process.env.CF_PAGES_URL;
} else if (process.env.GITHUB_REPOSITORY) {
  // z. B. "leondettenberg/virtuelles-atelier"
  const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
  site = `https://${owner.toLowerCase()}.github.io`;
  // Nur "Projekt-Seiten" (user.github.io/repo-name) brauchen einen base-Pfad.
  if (repo.toLowerCase() !== `${owner.toLowerCase()}.github.io`) {
    base = `/${repo}/`;
  }
}

export default defineConfig({
  site,
  base,
  // Komplett statischer Export — kein Server nötig.
  output: 'static',
  integrations: [sitemap()],
  // Bilder werden beim Build mit sharp in WebP/AVIF umgerechnet (Standard in Astro 5).
});
