/*
 * Kleine Helfer für die ganze Seite:
 *  1. Lightbox: Bilder groß ansehen und durchklicken (Pfeiltasten, Wischen, Esc)
 *  2. YouTube erst nach Klick laden (youtube-nocookie)
 *  3. Karussells mit Pfeilen
 *  4. Sanftes Einblenden beim Scrollen
 */

/* ---------- 1. Lightbox ---------- */
const lb = document.querySelector<HTMLDialogElement>('dialog.lb');
if (lb) {
  const img = lb.querySelector('img')!;
  const titel = lb.querySelector('.lb__titel')!;
  const zeile = lb.querySelector('.lb__zeile')!;
  const zahl = lb.querySelector('.lb__zahl')!;
  let liste: HTMLAnchorElement[] = [];
  let i = 0;

  const zeige = (n: number, richtung = 0) => {
    i = (n + liste.length) % liste.length;
    const a = liste[i];
    img.style.setProperty('--dx', `${richtung * 24}px`);
    img.classList.add('wechsel');
    const neu = new Image();
    neu.src = a.href;
    const setzen = () => {
      img.src = a.href;
      img.alt = a.querySelector('img')?.alt ?? '';
      requestAnimationFrame(() => img.classList.remove('wechsel'));
    };
    neu.decode ? neu.decode().then(setzen, setzen) : setzen();
    titel.textContent = a.dataset.titel ?? '';
    zeile.textContent = a.dataset.zeile ?? '';
    zahl.textContent = liste.length > 1 ? `${i + 1} / ${liste.length}` : '';
    // Nachbarn vorladen
    [i + 1, i - 1].forEach((k) => {
      const nb = liste[(k + liste.length) % liste.length];
      if (nb) new Image().src = nb.href;
    });
  };

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-lb]');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    liste = [...document.querySelectorAll<HTMLAnchorElement>(`a[data-lb="${a.dataset.lb}"]`)];
    lb.showModal();
    lb.focus();
    zeige(liste.indexOf(a));
  });

  lb.querySelector('.lb__zu')!.addEventListener('click', () => lb.close());
  lb.querySelector('.lb__pfeil--vor')!.addEventListener('click', () => zeige(i + 1, 1));
  lb.querySelector('.lb__pfeil--zurueck')!.addEventListener('click', () => zeige(i - 1, -1));
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') zeige(i + 1, 1);
    if (e.key === 'ArrowLeft') zeige(i - 1, -1);
  });
  // Klick neben das Bild schließt
  lb.querySelector('.lb__buehne')!.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) lb.close();
  });
  // Wischen auf dem Handy
  let x0: number | null = null;
  lb.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  lb.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) zeige(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  lb.addEventListener('close', () => { img.removeAttribute('src'); });
}

/* ---------- 2. YouTube erst nach Klick ---------- */
document.querySelectorAll<HTMLElement>('.fassade[data-yt]').forEach((f) => {
  f.querySelector('button')?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.dataset.yt!)}?autoplay=1&rel=0`;
    iframe.title = f.dataset.titel ?? 'Video';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    f.replaceChildren(iframe);
  });
});

/* ---------- 3. Karussells ---------- */
document.querySelectorAll<HTMLElement>('.karussell').forEach((k) => {
  const spur = k.querySelector<HTMLElement>('.karussell__spur')!;
  const [zurueck, vor] = k.querySelectorAll<HTMLButtonElement>('.karussell__steuer button');
  const schritt = () => (spur.firstElementChild as HTMLElement)?.offsetWidth ?? 300;
  const update = () => {
    zurueck.disabled = spur.scrollLeft < 4;
    vor.disabled = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 4;
  };
  zurueck.addEventListener('click', () => spur.scrollBy({ left: -schritt(), behavior: 'smooth' }));
  vor.addEventListener('click', () => spur.scrollBy({ left: schritt(), behavior: 'smooth' }));
  spur.addEventListener('scroll', update, { passive: true });
  update();
});

/* ---------- 4. Einblenden ---------- */
const beobachter = new IntersectionObserver(
  (eintraege) => eintraege.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('da'); beobachter.unobserve(e.target); }
  }),
  { rootMargin: '0px 0px -8% 0px' }
);
document.querySelectorAll('[data-zeige]').forEach((el) => beobachter.observe(el));
