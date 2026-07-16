/*
 * INTRO-LOGIK.
 * - [ enter ], klick irgendwo, Enter- oder Escape-taste schließen das intro
 * - wer es in dieser browser-sitzung schon gesehen hat, sieht es nicht nochmal
 * - mit prefers-reduced-motion gibt es keine ausblend-animation
 */
const intro = document.getElementById('intro');

if (intro) {
  const schonGesehen = sessionStorage.getItem('intro-gesehen') === '1';
  const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const schliessen = () => {
    sessionStorage.setItem('intro-gesehen', '1');
    if (ruhig) {
      intro.remove();
    } else {
      intro.classList.add('ist-zu');
      // nach der css-transition komplett aus dem dom nehmen
      window.setTimeout(() => intro.remove(), 550);
    }
  };

  if (schonGesehen) {
    intro.remove();
  } else {
    intro.addEventListener('click', schliessen);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') schliessen();
    }, { once: true });
  }
}

export {};
