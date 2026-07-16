/*
 * INTERAKTION IM RAUM: overlays öffnen/schließen, e-mail kopieren.
 *
 * TVs und platten sind normale links auf ihre projektseiten.
 * MIT javascript fangen wir den klick ab und zeigen stattdessen
 * das overlay — OHNE javascript (oder wenn <dialog> fehlt)
 * funktioniert die seite trotzdem, nur eben mit seitenwechsel.
 */
import { aktiviereFassaden } from './video-fassade';

const medienDialog = document.getElementById('medien-dialog') as HTMLDialogElement | null;
const aboutDialog = document.getElementById('about-dialog') as HTMLDialogElement | null;
const dialogeVerfuegbar =
  typeof HTMLDialogElement === 'function' && !!medienDialog?.showModal;

/* ── medien-overlay (video & sound) ────────────────────────── */

function oeffneMedienDialog(ausloeser: HTMLElement): void {
  if (!medienDialog) return;

  const d = ausloeser.dataset;
  const istSound = d.overlay === 'sound';

  // texte einsetzen
  (document.getElementById('md-pfad') as HTMLElement).textContent = istSound
    ? '~/sound-design $'
    : '~/videography $';
  (document.getElementById('md-titel') as HTMLElement).textContent = d.titel ?? '';
  (document.getElementById('md-text') as HTMLElement).textContent = d.text ?? '';

  // link zur richtigen projektseite (teilbare url)
  const link = document.getElementById('md-link') as HTMLAnchorElement;
  link.href = (ausloeser as HTMLAnchorElement).href ?? '#';
  link.textContent = 'projektseite öffnen →';

  // querverweis: sound ↔ video
  const querlink = document.getElementById('md-querlink') as HTMLAnchorElement;
  if (istSound && d.videoHref) {
    querlink.href = d.videoHref;
    querlink.textContent = `zum video „${d.videoTitel}" →`;
    querlink.hidden = false;
  } else {
    querlink.hidden = true;
  }

  // video-fassade bauen (nur vorschaubild — youtube lädt erst nach play)
  const videoBox = document.getElementById('md-video') as HTMLElement;
  if (d.youtubeId) {
    videoBox.innerHTML = `
      <div class="video-fassade" data-youtube-id="${d.youtubeId}" data-titel="${d.titel ?? ''}">
        <button class="video-fassade__play" type="button">
          ${d.cover ? `<img src="${d.cover}" alt="" width="1280" height="720">` : ''}
          <span class="video-fassade__icon" aria-hidden="true">▶</span>
          <span class="video-fassade__hinweis">play — lädt youtube (nocookie)</span>
          <span class="sr-only">video abspielen: ${d.titel ?? ''}</span>
        </button>
      </div>`;
    aktiviereFassaden(videoBox);
  } else {
    videoBox.innerHTML = '';
  }

  medienDialog.showModal();
}

if (dialogeVerfuegbar) {
  document.querySelectorAll<HTMLElement>('[data-overlay="video"], [data-overlay="sound"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      oeffneMedienDialog(el);
    });
  });

  // beim schließen das video stoppen (iframe entfernen).
  // das close-event kommt leicht verzögert — falls in der zwischenzeit
  // schon das nächste overlay geöffnet wurde, nichts löschen.
  medienDialog?.addEventListener('close', () => {
    if (!medienDialog.open) {
      (document.getElementById('md-video') as HTMLElement).innerHTML = '';
    }
  });
}

/* ── about-overlay ─────────────────────────────────────────── */

if (dialogeVerfuegbar && aboutDialog) {
  document.querySelectorAll<HTMLElement>('[data-overlay="about"]').forEach((el) => {
    el.addEventListener('click', () => aboutDialog.showModal());
  });
}

/* ── schließen-knöpfe + klick auf den abgedunkelten rand ───── */

for (const dialog of [medienDialog, aboutDialog]) {
  if (!dialog) continue;

  dialog.querySelector('[data-dialog-zu]')?.addEventListener('click', () => dialog.close());

  // klick AUSSERHALB des inhalts (also auf das dialog-element selbst) schließt
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ── e-mail kopieren ───────────────────────────────────────── */

document.querySelectorAll<HTMLButtonElement>('[data-mail-kopieren]').forEach((knopf) => {
  knopf.addEventListener('click', async () => {
    const mail = knopf.dataset.mailKopieren ?? '';
    try {
      await navigator.clipboard.writeText(mail);
      knopf.textContent = '[ kopiert ✓ ]';
    } catch {
      // fallback für alte browser: text markieren, damit man selbst kopieren kann
      knopf.textContent = '[ bitte manuell kopieren ]';
    }
    window.setTimeout(() => (knopf.textContent = '[ kopieren ]'), 2000);
  });
});

export {};
