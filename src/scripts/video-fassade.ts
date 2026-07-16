/*
 * CLICK-TO-LOAD für youtube-videos.
 * Vor dem klick existiert nur ein vorschaubild. Erst der klick auf
 * play erzeugt das iframe — und zwar über youtube-nocookie.com
 * (eingeschränkter datenschutz-modus, keine cookies vor dem abspielen).
 * autoplay=1 ist hier in ordnung: der klick auf play IST die
 * bewusste entscheidung, das video zu starten.
 */

/** verwandelt eine fassade in das echte youtube-iframe */
function starteVideo(fassade: HTMLElement): void {
  const id = fassade.dataset.youtubeId;
  if (!id) return;

  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
  iframe.title = fassade.dataset.titel ?? 'youtube-video';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
  iframe.allowFullscreen = true;

  fassade.replaceChildren(iframe);
}

/**
 * Aktiviert alle noch nicht aktivierten fassaden unterhalb von `wurzel`.
 * Wird auch von scripts/raum.ts benutzt, nachdem das overlay
 * seine fassade per JS gebaut hat.
 */
export function aktiviereFassaden(wurzel: ParentNode = document): void {
  wurzel.querySelectorAll<HTMLElement>('.video-fassade:not([data-aktiv])').forEach((fassade) => {
    fassade.dataset.aktiv = '1';
    fassade
      .querySelector<HTMLButtonElement>('.video-fassade__play')
      ?.addEventListener('click', () => starteVideo(fassade));
  });
}

// fassaden, die schon im html stehen (projektseiten), direkt aktivieren
aktiviereFassaden();
