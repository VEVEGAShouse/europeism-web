# europeism.com

Europeism: «un palimpsesto en 19 borradores». HTML, CSS y JavaScript estáticos, publicados gratis con GitHub Pages.

- `index.html`: todos los textos (los 18 borradores, la palabra, las doce tesis y el borrador 19).
- `styles.css`: el diseño.
- `stage.js`: el mapa que se reescribe al hacer scroll (las fronteras de cada borrador están en la lista `D`, en longitud y latitud, aproximadas), la palabra que pierde el «an», el círculo de las doce estrellas y el mapa donde el visitante dibuja el borrador 19.
- `CONCEPT.md`: el concepto y la narrativa, en español.

Para cambiar un texto: abre `index.html` en GitHub, pulsa el lápiz, edita y pulsa **Commit changes**.

Analítica: `door.js` cuenta las visitas para el Studio de VE VEGAS (Analytics › Overview), sin cookies y sin guardar nada de quién entra. Cuenta de dónde llegan, hasta qué parte de la página bajan (`data-at` en `index.html`), cuánto se quedan y qué pulsan (`data-do`). Si cambias o añades una parte o un botón con esos nombres, cámbialo también en el Studio (`src/lib/analytics/sites.ts`): un nombre que no esté en los dos sitios no se cuenta.

Las frases: lo que alguien escribe en «Europe is…» llega entero al Studio de VE VEGAS (Analytics › Overview › Europeism), con el día y el país, sin nombre. Lo dice la línea que hay debajo de la casilla (`sentNote` en `index.html`): si cambia lo que se guarda o para qué, cambia también esa línea. Las frases de otros no se enseñan en la página; quien escribe solo ve la suya, guardada en su navegador.

Aviso de cookies: `consent.js` enseña el aviso y es la única puerta de Google Analytics y Microsoft Clarity. Hasta que alguien pulsa Accept no se pide nada a Google ni a Microsoft; con Decline, nunca. La elección se guarda en el navegador (`vv_consent`) y se cambia desde «Cookies», al pie; al retirarla se borran `_ga`, `_clck` y `_clsk`. La publicidad va siempre denegada. Los códigos están arriba del todo (`GA`, `CLARITY`): si uno se deja vacío, ese no carga. `door.js` va aparte y no depende del permiso. `privacy.html` cuenta todo esto a quien visita: si cambia lo que hace la página, cambia también ese texto. Los campos donde alguien escribe llevan `data-clarity-mask`.

Letras: están en `fonts/` (los mismos archivos de Google Fonts, licencia SIL OFL, en `fonts/LICENSES.txt`), para no pedir nada a Google al abrir la página.

Prueba: `node _dev/consent-test.cjs` abre la página en un navegador (hace falta Playwright) y comprueba lo anterior. GitHub Pages no publica las carpetas que empiezan por `_`.
