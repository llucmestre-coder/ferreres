/* ============================================================
   main.js — Reformes Integrals Ferreres
   Menú, desplegable de serveis, reveals, comptadors, FAQ,
   mapa de les obres (element signatura), formulari i ressenyes.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Format numèric segons l'idioma actiu (§8.I del playbook: els
     separadors de milers i decimals canvien amb l'idioma; mai s'escriuen
     a mà). Amb el mateix resultat d'abans com a xarxa de seguretat si
     l'i18n encara no ha arrencat. */
  function formatNum(valor, decimals) {
    if (window.I18N && window.I18N.bcp) {
      return valor.toLocaleString(window.I18N.bcp, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }
    return valor.toFixed(decimals).replace('.', ',');
  }

  /* ── 1. Ombra de la nav en fer scroll ── */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const marcar = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  /* ── 2. Desplegable de serveis (escriptori) ── */
  const drop = document.querySelector('.nav-drop');
  if (drop) {
    const boto = drop.querySelector('button');
    const menu = drop.querySelector('.drop-menu');

    const obrir = (obert) => {
      boto.setAttribute('aria-expanded', String(obert));
      menu.classList.toggle('oberta', obert);
    };

    boto.addEventListener('click', () => {
      obrir(boto.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target)) obrir(false);
    });
    drop.addEventListener('focusout', (e) => {
      if (!drop.contains(e.relatedTarget)) obrir(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('oberta')) {
        obrir(false);
        boto.focus();
      }
    });
  }

  /* ── 3. Hamburguesa / menú mòbil ── */
  const burger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    const commutar = (obert) => {
      burger.classList.toggle('active', obert);
      burger.setAttribute('aria-expanded', String(obert));
      mobileMenu.classList.toggle('open', obert);
      document.body.style.overflow = obert ? 'hidden' : '';
    };
    burger.addEventListener('click', () => {
      commutar(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach((enllac) => {
      enllac.addEventListener('click', () => commutar(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        commutar(false);
        burger.focus();
      }
    });
  }

  /* ── 4. Reveals d'un sol tret ── */
  const revelats = document.querySelectorAll('.reveal');
  if (revelats.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revelats.forEach((el) => el.classList.add('visible'));
    } else {
      const obs = new IntersectionObserver((entrades) => {
        entrades.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            obs.unobserve(entrada.target); /* mai es torna a amagar */
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revelats.forEach((el) => obs.observe(el));
    }
  }

  /* ── 5. Comptadors (stats) ── */
  function comptar(el) {
    const objectiu = parseFloat(el.dataset.target);
    const sufix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    if (reduceMotion) {
      el.textContent = formatNum(objectiu, decimals) + sufix;
      return;
    }
    const durada = 1600;
    const inici = performance.now();
    function pas(ara) {
      const progres = Math.min((ara - inici) / durada, 1);
      const suau = 1 - Math.pow(1 - progres, 3);
      el.textContent = formatNum(objectiu * suau, decimals) + sufix;
      if (progres < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }

  const stats = document.querySelectorAll('.stat-number[data-target]');
  if (stats.length) {
    const obsStats = new IntersectionObserver((entrades) => {
      entrades.forEach((entrada) => {
        if (entrada.isIntersecting) {
          comptar(entrada.target);
          obsStats.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.5 });
    stats.forEach((el) => obsStats.observe(el));

    /* En canviar d'idioma es repinten amb el format nou (comes/punts de
       milers i decimals canvien; §8.I del playbook). */
    document.addEventListener('idioma-canviat', () => {
      stats.forEach((el) => {
        const objectiu = parseFloat(el.dataset.target);
        const sufix = el.dataset.suffix || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
        el.textContent = formatNum(objectiu, decimals) + sufix;
      });
    });
  }

  /* ── 6. FAQ (acordió accessible) ── */
  document.querySelectorAll('.faq-pregunta').forEach((boto) => {
    boto.addEventListener('click', () => {
      const oberta = boto.getAttribute('aria-expanded') === 'true';
      boto.setAttribute('aria-expanded', String(!oberta));
      const resposta = document.getElementById(boto.getAttribute('aria-controls'));
      if (resposta) resposta.classList.toggle('oberta', !oberta);
    });
  });

  /* ── 7. Element signatura: el mapa de les obres ──
     Obres REALS del portfolio de la seva web actual (vegeu PLA.md).
     Les zones sense obra publicada ho diuen honestament.

     ZONES es reconstrueix cada vegada que canvia l'idioma: cada frase hi
     passa per I18N.t(), escrita literalment perquè el verificador
     (recursos-comuns/comprova-i18n.mjs) la trobi al fer el grep de
     I18N.t('...') dins d'aquest fitxer. */
  function construeixZones() {
    return {
      'les-corts': {
        titol: I18N.t('Les Corts — el nostre barri'),
        nota: I18N.t('La seu és al carrer de Joan Gamper, 4-6. Hi treballem des de fa més de 30 anys, a pocs carrers de casa.'),
        obres: [
          I18N.t('Reforma integral de bany al carrer de Joan Güell'),
          I18N.t('Reforma de bany al carrer de Numància'),
          I18N.t('Reforma de cuina a Déu i Mata'),
          I18N.t('Rehabilitació de coberta a Taquígraf Garriga')
        ]
      },
      'sants': {
        titol: I18N.t('Sants-Montjuïc'),
        nota: I18N.t('A tocar de Les Corts: hi anem amb la mateixa rapidesa que al nostre barri.'),
        obres: [I18N.t('Reforma integral de bany al carrer de Cabestany')]
      },
      'sarria': {
        titol: I18N.t('Sarrià - Sant Gervasi'),
        nota: '',
        obres: [I18N.t('Reforma integral al carrer de Sant Eusebi')]
      },
      'eixample': {
        titol: I18N.t('L’Eixample i resta de Barcelona'),
        nota: I18N.t('Treballem a tota Barcelona ciutat.'),
        obres: [I18N.t('Reforma integral a la Gran Via de les Corts Catalanes')]
      },
      'esplugues': {
        titol: I18N.t('Esplugues de Llobregat'),
        nota: I18N.t('La localitat del Baix Llobregat on més obres hem publicat.'),
        obres: [
          I18N.t('Rehabilitació de coberta'),
          I18N.t('Reforma integral de bany'),
          I18N.t('Canvi de banyera per plat de dutxa')
        ]
      },
      'sant-just': {
        titol: I18N.t('Sant Just Desvern'),
        nota: '',
        obres: [I18N.t('Reforma integral de bany')]
      },
      'hospitalet': {
        titol: I18N.t('L’Hospitalet de Llobregat'),
        nota: I18N.t('Zona de servei habitual. Truca’ns i t’expliquem quines obres hi hem fet.'),
        obres: []
      },
      'cornella': {
        titol: I18N.t('Cornellà de Llobregat'),
        nota: I18N.t('Zona de servei habitual. Truca’ns i t’expliquem quines obres hi hem fet.'),
        obres: []
      },
      'sant-joan-despi': {
        titol: I18N.t('Sant Joan Despí'),
        nota: I18N.t('Zona de servei habitual. Truca’ns i t’expliquem quines obres hi hem fet.'),
        obres: []
      },
      'sant-feliu': {
        titol: I18N.t('Sant Feliu de Llobregat'),
        nota: I18N.t('Zona de servei habitual. Truca’ns i t’expliquem quines obres hi hem fet.'),
        obres: []
      }
    };
  }

  const mapa = document.querySelector('[data-mapa-obres]');
  if (mapa) {
    const xips = mapa.querySelectorAll('.mapa-xip[data-zona]');
    const zonesSvg = mapa.querySelectorAll('.zona-mapa[data-zona]');
    const panellTitol = mapa.querySelector('[data-mapa="titol"]');
    const panellNota = mapa.querySelector('[data-mapa="nota"]');
    const panellObres = mapa.querySelector('[data-mapa="obres"]');

    let ZONES = construeixZones();
    let zonaActual = 'les-corts';

    function triarZona(clau) {
      const zona = ZONES[clau];
      if (!zona) return;
      zonaActual = clau;
      xips.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.zona === clau)));
      zonesSvg.forEach((z) => z.setAttribute('aria-pressed', String(z.dataset.zona === clau)));
      panellTitol.textContent = zona.titol;
      panellNota.textContent = zona.nota || '';
      panellNota.style.display = zona.nota ? '' : 'none';
      panellObres.textContent = '';
      const llista = zona.obres.length
        ? zona.obres
        : [I18N.t('Cap obra publicada encara al portfolio d’aquesta zona.')];
      llista.forEach((obra) => {
        const li = document.createElement('li');
        li.textContent = obra;
        panellObres.appendChild(li);
      });
    }

    xips.forEach((xip) => {
      xip.addEventListener('click', () => triarZona(xip.dataset.zona));
    });
    zonesSvg.forEach((zona) => {
      zona.addEventListener('click', () => triarZona(zona.dataset.zona));
      zona.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triarZona(zona.dataset.zona);
        }
      });
    });

    triarZona('les-corts');

    /* En canviar d'idioma es reconstrueix el diccionari de zones (amb
       I18N.t() ja resolent l'idioma nou) i es repinta la zona oberta,
       sense perdre la selecció de l'usuari. */
    document.addEventListener('idioma-canviat', () => {
      ZONES = construeixZones();
      triarZona(zonaActual);
    });
  }

  /* ── 8. Formulari de contacte ── */
  const form = document.querySelector('.contact-form');
  const missatgeExit = document.querySelector('.form-success');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;
      const nom = form.querySelector('[name="nom"]');
      const telefon = form.querySelector('[name="telefon"]');
      const consentiment = form.querySelector('[name="consentiment"]');

      [nom, telefon, consentiment].forEach((camp) => netejarError(camp));

      if (!nom.value.trim()) {
        mostrarError(nom, I18N.t('Escriu el teu nom, si us plau.'));
        valid = false;
      }
      if (!telefon.value.trim()) {
        mostrarError(telefon, I18N.t('Necessitem un telèfon per poder-te trucar.'));
        valid = false;
      }
      if (consentiment && !consentiment.checked) {
        mostrarError(consentiment, I18N.t('Cal acceptar la política de privacitat.'));
        valid = false;
      }
      if (!valid) return;

      /* Enviament simulat — NOMÉS MAQUETA.
         Quan hi hagi l'ID real de Formspree (cerca XXXXXXXX a contacte.html),
         substituïu el setTimeout per:
         fetch(form.action, { method: 'POST', body: new FormData(form),
           headers: { Accept: 'application/json' } })
           .then((r) => { if (r.ok) { form.style.display = 'none';
             missatgeExit.classList.add('visible'); missatgeExit.focus(); } }); */
      const botoEnviar = form.querySelector('.form-submit');
      botoEnviar.textContent = I18N.t('Enviant…');
      botoEnviar.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        if (missatgeExit) {
          missatgeExit.classList.add('visible');
          missatgeExit.focus();
        }
      }, 700);
    });
  }

  function mostrarError(camp, text) {
    camp.classList.add('invalid');
    camp.setAttribute('aria-invalid', 'true');
    const pare = camp.closest('.form-field') || camp.closest('.form-consentiment');
    if (pare && !pare.querySelector('.field-error')) {
      const err = document.createElement('span');
      err.className = 'field-error';
      err.textContent = text;
      pare.appendChild(err);
    }
    camp.addEventListener('input', () => netejarError(camp), { once: true });
  }

  function netejarError(camp) {
    if (!camp) return;
    camp.classList.remove('invalid');
    camp.removeAttribute('aria-invalid');
    const pare = camp.closest('.form-field') || camp.closest('.form-consentiment');
    const err = pare && pare.querySelector('.field-error');
    if (err) err.remove();
  }

  /* ── 9. Valoració de Google (data/reviews.json) ──
     L'actualitza el workflow .github/workflows/update-reviews.yml.
     Si el fetch falla — o la web s'obre amb file:// — queden els
     valors escrits a l'HTML. */
  (function carregarRessenyes() {
    const objectius = document.querySelectorAll('[data-reviews]');
    if (!objectius.length || window.location.protocol === 'file:') return;

    fetch('data/reviews.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((dades) => {
        if (!dades || !dades.rating || !dades.count) return;
        const valor = Number(dades.rating);
        const decimals = Number.isInteger(valor) ? 0 : 1;
        objectius.forEach((el) => {
          const tipus = el.dataset.reviews;
          if (tipus === 'rating') {
            el.dataset.valor = String(valor);
            el.textContent = formatNum(valor, decimals);
          }
          if (tipus === 'count') {
            el.dataset.valor = String(dades.count);
            el.textContent = formatNum(Number(dades.count), 0);
          }
          if (tipus === 'rating-stat') {
            el.dataset.target = String(valor);
            if (decimals) el.dataset.decimals = String(decimals);
            el.textContent = formatNum(valor, decimals);
          }
        });
      })
      .catch(() => { /* silenci: queden els valors de l'HTML */ });
  })();

  /* ── 10. Repintar la valoració de Google en canviar d'idioma ──
     data-valor guarda el número cru (posat a l'HTML o refrescat pel
     bloc 9); els comptadors de dalt ja es repinten sols al bloc 5. */
  document.addEventListener('idioma-canviat', () => {
    document.querySelectorAll('[data-reviews="rating"], [data-reviews="count"]').forEach((el) => {
      if (!el.dataset.valor) return;
      const valor = Number(el.dataset.valor);
      const decimals = el.dataset.reviews === 'rating' && !Number.isInteger(valor) ? 1 : 0;
      el.textContent = formatNum(valor, decimals);
    });
  });

});
