# SOGESA-Web

Sitio web de una sola página de **SOGESA — Sociedad General de Aceros, S.A.**: distribuidora de acero y materiales de construcción en San Pedro Sula, Honduras.

Es estático (HTML + CSS + JavaScript, sin frameworks ni dependencias), así que se puede publicar en cualquier hosting estático: Vercel, Netlify, GitHub Pages o el dominio sogesahn.com.

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Página completa, con los SVG ya integrados |
| `css/styles.css` | Estilos y animaciones |
| `js/main.js` | Menú, animaciones al hacer scroll, contadores, formulario de cotización por WhatsApp |
| `assets/img/` | Portada y fotos tomadas de la página de Facebook |
| `assets/svg/` | Logo en vectores, iconos, fondo de planos e ilustración de la portada |
| `assets/fonts/` | Tipografías Michroma y Saira (subconjunto latino, licencia SIL Open Font License 1.1) |
| `content/copy.md` | Textos del sitio y lista de datos pendientes por confirmar |
| `BRIEF.md` | Brief de marca: datos verificados, colores y tipografías |
| `_build/` | Plantilla y scripts: `build.js` arma `index.html` integrando los SVG; `images.js` genera las versiones AVIF/WebP de las fotos |

## Ver el sitio en tu computadora

```bash
npx serve .
```

## Volver a armar `index.html` después de cambiar un SVG

```bash
cd _build && node build.js
```

## Cambiar una foto

Reemplaza el JPG en `assets/img/` (mismo nombre) y regenera las versiones livianas:

```bash
npm install --no-save sharp
node _build/images.js
cd _build && node build.js
```

## Pendientes antes de publicar

Lista completa al final de `content/copy.md`. Los principales:

- Número real de WhatsApp. Hoy usa uno provisional, marcado con `TODO` en el código.
- Razón social: "Acero" o "Aceros".
- Logo oficial en vectores.
- Fotos reales de la bodega, la flota y los productos.
- Dirección exacta y horario de atención.
