/* The top of the page: the delay readout counts from the measured 0.9 ms of the demo take down to 0.0
   while the amber wave slides onto the grey one (the motion itself is CSS). Without motion the readout
   shows the aligned state. */
(() => {
  'use strict';
  const el = document.getElementById('hero-d');
  const hero = document.querySelector('.lp-hero');
  if (!el || !hero) return;
  const decimal = document.documentElement.lang.indexOf('pt') === 0 ? ',' : '.';
  const mostrar = (ms) => { el.textContent = ms.toFixed(1).replace('.', decimal) + ' ms'; };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { mostrar(0); hero.classList.add('alinhado'); return; }
  const atraso = 900, dur = 1900, t0 = performance.now();
  const passo = (t) => {
    const u = Math.min(1, Math.max(0, (t - t0 - atraso) / dur)), e = 1 - Math.pow(1 - u, 3);
    mostrar(0.9 * (1 - e));
    if (u < 1) requestAnimationFrame(passo); else hero.classList.add('alinhado');
  };
  mostrar(0.9);
  requestAnimationFrame(passo);
})();
