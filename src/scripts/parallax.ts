/*
 * PARALLAX für die raum-ebenen.
 *
 * Jedes element mit data-tiefe bewegt sich leicht:
 *   - desktop (maus vorhanden): folgt der mausposition
 *   - mobil: gyroskop, wo es OHNE nachfrage erlaubt ist (android);
 *     sonst dezent über die scroll-position (ios & fallback)
 *   - prefers-reduced-motion: alles bleibt still
 *
 * data-tiefe ist die maximale verschiebung in pixeln —
 * ebene-hintergrund bewegt sich wenig, der vordergrund mehr.
 * Die bedienung hängt NIE am parallax: es ist reine deko.
 */
const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ebenen = Array.from(document.querySelectorAll<HTMLElement>('[data-tiefe]'));

if (!ruhig && ebenen.length > 0) {
  let zielX = 0; // -1 … 1
  let zielY = 0;
  let aktuellX = 0;
  let aktuellY = 0;
  let laeuft = false;

  /** weiches nachziehen statt hartem springen */
  function animiere() {
    aktuellX += (zielX - aktuellX) * 0.06;
    aktuellY += (zielY - aktuellY) * 0.06;

    for (const ebene of ebenen) {
      const tiefe = Number(ebene.dataset.tiefe ?? 0);
      ebene.style.transform = `translate3d(${(-aktuellX * tiefe).toFixed(1)}px, ${(-aktuellY * tiefe).toFixed(1)}px, 0)`;
    }

    // weiterlaufen, bis das ziel praktisch erreicht ist
    if (Math.abs(zielX - aktuellX) > 0.001 || Math.abs(zielY - aktuellY) > 0.001) {
      requestAnimationFrame(animiere);
    } else {
      laeuft = false;
    }
  }

  function anstossen() {
    if (!laeuft) {
      laeuft = true;
      requestAnimationFrame(animiere);
    }
  }

  const hatMaus = window.matchMedia('(pointer: fine)').matches;

  if (hatMaus) {
    // desktop: mausposition -1…1 um die bildschirmmitte
    window.addEventListener('mousemove', (e) => {
      zielX = (e.clientX / window.innerWidth) * 2 - 1;
      zielY = (e.clientY / window.innerHeight) * 2 - 1;
      anstossen();
    }, { passive: true });
  } else {
    // mobil, weg 1: gyroskop — aber NUR wo keine berechtigungs-abfrage
    // nötig ist (ios verlangt eine, das wäre nervig für reine deko)
    const brauchtErlaubnis =
      typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown })
        ?.requestPermission === 'function';

    if (!brauchtErlaubnis && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma === null || e.beta === null) return;
        // gamma: links/rechts kippen, beta: vor/zurück — auf -1…1 begrenzen
        zielX = Math.max(-1, Math.min(1, e.gamma / 30));
        zielY = Math.max(-1, Math.min(1, (e.beta - 40) / 30));
        anstossen();
      }, { passive: true });
    }

    // mobil, weg 2 (läuft zusätzlich/als fallback): scroll-position
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      zielY = (window.scrollY / max) * 2 - 1;
      anstossen();
    }, { passive: true });
  }
}

export {};
