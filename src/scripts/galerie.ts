/*
 * GALERIE-BLÄTTERN auf den projektseiten.
 *
 * OHNE javascript: alle bilder stehen untereinander (funktioniert immer,
 * gut für suchmaschinen). MIT javascript wird daraus ein "blätterbuch":
 *   - pfeiltasten, pfeil-knöpfe und swipe blättern vor/zurück
 *   - layout "magazine": auf dem desktop zwei bilder als doppelseite
 *     (das erste bild ist das cover und steht allein)
 *   - layout "wall": immer ein bild pro schritt
 */
const galerie = document.querySelector<HTMLElement>('.galerie');

if (galerie) {
  const bilder = Array.from(galerie.querySelectorAll<HTMLElement>('.galerie__bild'));
  const zurueck = galerie.querySelector<HTMLButtonElement>('[data-galerie-zurueck]');
  const weiter = galerie.querySelector<HTMLButtonElement>('[data-galerie-weiter]');
  const zaehler = galerie.querySelector<HTMLElement>('[data-galerie-zaehler]');
  const istMagazin = galerie.dataset.layout === 'magazine';
  const desktop = window.matchMedia('(min-width: 860px)');

  if (bilder.length > 0) {
    // js ist da → blätter-modus aktivieren (versteckt alle nicht-aktiven bilder)
    galerie.classList.add('galerie--js');

    /**
     * gruppiert die bilder in "seiten":
     * wall → [0] [1] [2] …
     * magazine desktop → [0] (cover), [1,2] [3,4] … (doppelseiten)
     */
    function baueSeiten(): number[][] {
      if (!istMagazin || !desktop.matches) return bilder.map((_, i) => [i]);
      const seiten: number[][] = [[0]];
      for (let i = 1; i < bilder.length; i += 2) {
        seiten.push(i + 1 < bilder.length ? [i, i + 1] : [i]);
      }
      return seiten;
    }

    let seiten = baueSeiten();
    let aktuell = 0;

    function zeige(index: number): void {
      aktuell = Math.max(0, Math.min(index, seiten.length - 1));
      const sichtbar = new Set(seiten[aktuell]);

      bilder.forEach((bild, i) => {
        bild.classList.toggle('ist-aktiv', sichtbar.has(i));
      });

      if (zaehler) zaehler.textContent = `${aktuell + 1} / ${seiten.length}`;
      if (zurueck) zurueck.disabled = aktuell === 0;
      if (weiter) weiter.disabled = aktuell === seiten.length - 1;
    }

    zurueck?.addEventListener('click', () => zeige(aktuell - 1));
    weiter?.addEventListener('click', () => zeige(aktuell + 1));

    // pfeiltasten
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') zeige(aktuell - 1);
      if (e.key === 'ArrowRight') zeige(aktuell + 1);
    });

    // swipe (touch & maus, über pointer-events)
    let startX: number | null = null;
    galerie.addEventListener('pointerdown', (e) => (startX = e.clientX), { passive: true });
    galerie.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 45) zeige(delta < 0 ? aktuell + 1 : aktuell - 1);
      startX = null;
    }, { passive: true });

    // beim wechsel desktop ↔ mobil die doppelseiten neu berechnen
    // (matchMedia-listener + resize-fallback für ältere browser)
    let warDesktop = desktop.matches;
    const neuAufbauen = () => {
      seiten = baueSeiten();
      zeige(0);
    };
    desktop.addEventListener('change', neuAufbauen);
    window.addEventListener('resize', () => {
      if (desktop.matches !== warDesktop) {
        warDesktop = desktop.matches;
        neuAufbauen();
      }
    }, { passive: true });

    zeige(0);
  }
}

export {};
