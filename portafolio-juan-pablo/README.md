# Portafolio — Juan Pablo · Ingeniería Mecatrónica

Sitio web estático recreado en **HTML5, CSS3 y JavaScript puro** (sin frameworks ni pasos de compilación), listo para publicarse en **GitHub Pages**.

## Estructura

- `index.html` — Portada, presentación, proyectos filtrables con modal de ficha técnica, resumen escolar y contacto.
- `experiencia.html` — Expediente académico completo con línea de tiempo filtrable y mapa curricular.
- `assets/css/styles.css` — Hoja de estilos con la paleta y tipografía del sistema *Retro Mecatrónica — Portafolio Editorial*.
- `assets/js/main.js` — Lógica para menú móvil, filtros de proyectos/cronología y modal de fichas técnicas.
- `assets/images/` — Ilustraciones editoriales (`hero-taller.jpg`, `brazo-robotico.jpg`, `estacion-solar.jpg`, `seguidor-linea.jpg`). Puedes reemplazarlas por las imágenes originales exportadas desde Stitch manteniendo los mismos nombres.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `tu-usuario.github.io` o `portafolio`).
2. Sube todos los archivos de esta carpeta a la rama `main`.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En unos segundos tu página estará publicada en GitHub Pages.

## Personalización rápida

- Cambia `juanpablo.mecatronica@correo.edu` en `index.html` y `experiencia.html` por tu correo real.
- Edita las fichas técnicas de cada proyecto dentro de `PROJECT_DETAILS` en `assets/js/main.js`.
