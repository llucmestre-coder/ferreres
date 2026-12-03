# Web de Reformes Integrals Ferreres — maqueta

Web estàtica (obre `index.html` al navegador, sense build). Feta amb el playbook
`../../PLANTILLA-NOVA-WEB.md`; les decisions de disseny estan justificades a `PLA.md`.

## Estructura

| Fitxer | Què és |
|---|---|
| `index.html` | Portada: hero, 6 serveis, **mapa de les obres** (element signatura), com treballem, stats, projectes destacats, CTA |
| `reformes-integrals.html` | Servei: reformes integrals de pisos i locals + FAQ |
| `reformes-de-banys.html` | Servei: banys (també microciment) + FAQ |
| `reformes-de-cuines.html` | Servei: cuines + FAQ |
| `canvi-de-banyera-per-dutxa.html` | Landing d'alta intenció (canvi ràpid banyera→dutxa) + FAQ |
| `pisos-de-lloguer.html` | Servei per a propietaris/gestors + FAQ |
| `rehabilitacio.html` | Servei: cobertes, terrats i terrasses + FAQ |
| `projectes.html` | Galeria filtrable amb **lightbox** accessible (13 obres reals) |
| `contacte.html` | Formulari (sobre el fold), dades, WhatsApp, mapa |
| `avis-legal.html` · `politica-privacitat.html` · `politica-cookies.html` | Esquelets legals amb camps `[...]` per omplir (`noindex, follow`) |
| `css/styles.css` | Tot l'estil (tokens a `:root`) |
| `js/main.js` | Nav, desplegable, menú mòbil, reveals, comptadors, FAQ, mapa d'obres, formulari, loader de ressenyes |
| `js/gallery.js` | Filtre de projectes + lightbox (només a `projectes.html`) |
| `data/reviews.json` | Valoració de Google (l'actualitza el workflow) |
| `.github/workflows/update-reviews.yml` | Auto-actualització de la valoració 2×/dia (cal PLACE_ID + API key) |
| `assets/` | Logo i favicon (de la seva web) + fotos d'obra reals del seu portfolio |

## Placeholders pendents (cercables)

| Cerca | Què cal fer |
|---|---|
| `XXXXXXXX` | ID de Formspree a `contacte.html` (instruccions al comentari del formulari) + activar el fetch real a `js/main.js` (bloc 8) |
| `[DATA]`, `[NIF]`, `[EMAIL DE CONTACTE — PENDENT]`, `[CONFIRMAR...]`, `[DADES DEL REGISTRE...]`, `[PROVEÏDOR DEL FORMULARI...]`, `[REVISAR ABANS DE PUBLICAR...]` | Camps de les 3 pàgines legals |
| `FOTO REAL` | Comentaris HTML que marquen cada foto (totes són del portfolio real del client; vegeu inventari) |
| `PENDENT_DE_CONFIGURAR` | Place ID al workflow de ressenyes |
| `CONFIRMAR A LA REUNIÓ` | Que el 652 33 74 45 té WhatsApp (`index.html` i `contacte.html`) |

## Inventari de fotos

**Totes les fotos actuals són material REAL del client**, descarregades de la seva
web actual (reformesintegralsferreres.com) i del seu portfolio. Són petites
(la seva web les serveix a 480–1200 px). Convé **demanar-li els originals en
alta resolució** per a la versió final.

Format ideal per a substitucions futures: JPG, mínim 1200 px al costat llarg,
ben il·luminades.

### Fotos de servei / portada (de la home actual, ~800×533)

| Fitxer | Origen (web actual) | On s'usa |
|---|---|---|
| `assets/reforma-integral-salo.jpg` | `reforma-integral-home.jpg` | Hero home, targeta i projecte «reformes integrals» |
| `assets/reforma-bany.jpg` | `reforma-bano-home.jpg` | Targeta i hero de banys, galeria |
| `assets/reforma-cuina.jpg` | `reforma-cocina-home.jpg` | Targeta i hero de cuines, galeria |
| `assets/rehabilitacio-coberta.jpg` | `reforma-rehabilitacion-home.jpg` | Targeta i hero de rehabilitació, galeria |
| `assets/canvi-banyera-dutxa.jpg` | `Canvi-de-banyera-per-plat-1.jpg` (1080×1080) | Targeta i hero de canvi de banyera, galeria |

### Fotos de projectes (del portfolio, amb ubicació real)

| Fitxer | Origen | Ubicació real |
|---|---|---|
| `assets/projecte-pis-60m2.jpg` | `reforma-integral-piso-60-m2-6.jpg` | Barcelona (pis 60 m²) |
| `assets/projecte-integral-gran-via.jpg` | `reformes-integrals-gran-via-3.jpg` | Gran Via, Eixample |
| `assets/projecte-integral-sant-eusebi.jpg` | `reforma-integral-san-eusebi-4.jpg` | Sant Eusebi, Sarrià-St Gervasi |
| `assets/projecte-bany-numancia.jpg` | `reforma-lavabo-numancia-2.jpg` | Numància, Les Corts |
| `assets/projecte-bany-sant-just.jpg` | `reforma-bano-sant-just-1.jpeg` | Sant Just Desvern |
| `assets/projecte-cuina-deu-i-mata.jpg` | `reforma-parcial-cocina-deu-i-mata.jpg` | Déu i Mata, Les Corts |
| `assets/projecte-canvi-banyera.jpg` | `cambio-bañera-por-plato-2.jpg` | Esplugues de Llobregat |
| `assets/projecte-coberta-taquigraf-garriga.jpg` | `rehabilitacion-cubierta-taquigraf-garriga.jpg` | Taquígraf Garriga, Les Corts |

> **A la reunió:** confirmar que podem seguir fent servir aquestes fotos i
> demanar-ne els originals en més resolució. El seu portfolio real té 24 obres;
> aquí en mostrem 13. Es poden afegir la resta amb el mateix patró a `projectes.html`.

En substituir una foto de servei pendent d'alta resolució, només cal canviar el
`src` (i, si canvia, `width`/`height`), mantenint l'`alt`.

## Notes tècniques

- Els números de prova social (4,5 / 4 ressenyes) es llegeixen de
  `data/reviews.json` quan la web se serveix per http; amb `file://` queden els
  valors escrits a l'HTML.
- Canonicals i JSON-LD apunten a `https://reformesintegralsferreres.com/` (el seu
  domini actual). Si es publica a un altre domini, cercar-hi `reformesintegralsferreres.com`.
- El codi postal 08028 és el de la zona; **confirmar-lo** (vegeu REUNION-CLIENTE).
- Fonts: Google Fonts (EB Garamond + Barlow + Barlow Condensed). Mapa: embed
  públic de Google Maps per adreça (sense coordenades falsificades, sense API key).
- L'**element signatura** és el «mapa de les obres»: SVG esquemàtic (marcat com a
  tal) de la zona de servei; en clicar una zona mostra obres reals del portfolio.
