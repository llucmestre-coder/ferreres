/* ============================================================
   gallery.js — Reformes Integrals Ferreres
   Filtre de projectes + lightbox accessible (ESC, fletxes, focus).
   Només s'usa a projectes.html.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Filtre per tipus ── */
  const filtres = document.querySelectorAll('.filtre-boto');
  const fitxes = Array.from(document.querySelectorAll('.projecte-fitxa'));

  if (filtres.length && fitxes.length) {
    filtres.forEach((boto) => {
      boto.addEventListener('click', () => {
        const tipus = boto.dataset.filtre;
        filtres.forEach((b) => b.setAttribute('aria-pressed', String(b === boto)));
        fitxes.forEach((fitxa) => {
          const mostra = tipus === 'tots' || fitxa.dataset.tipus === tipus;
          fitxa.classList.toggle('amagat', !mostra);
        });
        sincronitzarVisibles();
      });
    });
  }

  /* ── 2. Lightbox ── */
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  const lbImg = lightbox.querySelector('img');
  const lbPeu = lightbox.querySelector('.lightbox-peu');
  const btnTanca = lightbox.querySelector('.lightbox-tanca');
  const btnAnterior = lightbox.querySelector('.lightbox-fletxa.anterior');
  const btnSeguent = lightbox.querySelector('.lightbox-fletxa.seguent');

  let visibles = [];
  let indexActual = 0;
  let disparador = null;

  function sincronitzarVisibles() {
    visibles = fitxes.filter((f) => !f.classList.contains('amagat'));
  }
  sincronitzarVisibles();

  function obrir(fitxa) {
    sincronitzarVisibles();
    indexActual = visibles.indexOf(fitxa);
    if (indexActual < 0) indexActual = 0;
    disparador = fitxa.querySelector('.projecte-obre');
    pintar();
    lightbox.classList.add('oberta');
    document.body.style.overflow = 'hidden';
    btnTanca.focus();
  }

  function pintar() {
    const fitxa = visibles[indexActual];
    if (!fitxa) return;
    const img = fitxa.querySelector('img');
    lbImg.src = img.dataset.gran || img.src;
    lbImg.alt = img.alt;
    const titol = fitxa.querySelector('h3');
    const lloc = fitxa.querySelector('.projecte-lloc');
    lbPeu.textContent = [titol && titol.textContent, lloc && lloc.textContent.trim()]
      .filter(Boolean).join(' · ');
    const multiple = visibles.length > 1;
    btnAnterior.style.display = multiple ? '' : 'none';
    btnSeguent.style.display = multiple ? '' : 'none';
  }

  function moure(delta) {
    if (!visibles.length) return;
    indexActual = (indexActual + delta + visibles.length) % visibles.length;
    pintar();
  }

  function tancar() {
    lightbox.classList.remove('oberta');
    document.body.style.overflow = '';
    if (disparador) disparador.focus();
  }

  fitxes.forEach((fitxa) => {
    const boto = fitxa.querySelector('.projecte-obre');
    if (boto) boto.addEventListener('click', () => obrir(fitxa));
  });

  btnTanca.addEventListener('click', tancar);
  btnAnterior.addEventListener('click', () => moure(-1));
  btnSeguent.addEventListener('click', () => moure(1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) tancar();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('oberta')) return;
    if (e.key === 'Escape') tancar();
    else if (e.key === 'ArrowLeft') moure(-1);
    else if (e.key === 'ArrowRight') moure(1);
    else if (e.key === 'Tab') {
      /* Manté el focus dins del lightbox */
      const focusables = lightbox.querySelectorAll('button');
      const primer = focusables[0];
      const ultim = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === primer) {
        e.preventDefault();
        ultim.focus();
      } else if (!e.shiftKey && document.activeElement === ultim) {
        e.preventDefault();
        primer.focus();
      }
    }
  });

});
