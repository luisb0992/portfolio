---
version: 1
slug: "src-pages-index-vue"
primary_target: "src/pages/index.vue"
related_targets: ["src/pages/proyecto/[slug].vue"]
---

## Scope and visitor mode
Home (`/`) and case pages (`/proyecto/[slug]`). Mode: Persuade con tono Experience (portafolio). Dos visitantes: reclutador/lider tecnico y cliente/startup.

## Audience, job, action, proof, constraints
- Reclutador: valida seniority en minutos -> Trayectoria, Stack, CV de 1 pagina, contacto.
- Cliente: valida trabajo real -> casos de produccion, escribir por correo/WhatsApp.
- Prueba disponible: 34 proyectos con captura, 7 experiencias, CV PDF. Sin testimonios ni logos (no se fabrican).
- Restricciones: es/us, claro/oscuro, filtros de proyectos, view transitions, SSR/prerender, sin dependencias de motion JS pesadas (GSAP/Lenis fuera), prefers-reduced-motion respetado.

## Direction contract

THESIS: El hero no presenta un perfil, hace una pregunta y ofrece dos puertas (equipo que contrata / proyecto a construir) que llevan a recorridos distintos de la misma pagina. Rechaza el hero centrado con orbes de neon, el stack de cards iguales y el scroll jacking.

OWN-WORLD: Violeta profundo de la marca (#160226 base, #4733cc como campo de color, #0498f4 solo como acento y accion). Una sola familia, Bricolage Grotesque (display con ancho y opsz, cuerpo en la misma familia, cifras tabulares). Reglas de 1px, radios 12-16px, listas regladas en vez de cards. El color se compromete a escala de pagina: la puerta 1 y la seccion de contacto son campos de violeta de marca.

STORY: En 10 segundos el visitante entiende quien es Luis, que hace y elige su camino. El reclutador cae en Trayectoria y Stack con CV a un click; el cliente cae en casos reales y un contacto directo. Cierra con una gran seccion de contacto violeta con el correo como accion principal.

FIRST VIEWPORT: Header sticky (marca, 4 enlaces, tema, idioma, Contactame). Titular a 96px "Luis Annunziato construye y opera productos web." alineado a la izquierda, con una linea de lead y estado "Disponible remoto"; debajo, dos puertas lado a lado de ~340px: puerta 1 en violeta de marca con texto blanco, puerta 2 superficie con borde fino; cada una con titulo, una linea, chips de accion (enlaces reales) y flecha circular. Accion primaria: dentro de cada puerta.

FORM: Dos puertas (indice 1 de la mano dealt; no era el lead), seed:464d9aad7fcc6273. Momento firmado: entrada del titular por lineas enmascaradas + puertas con foco de luz que sigue el puntero; scroll reveals ligeros con IntersectionObserver y animaciones CSS (sin GSAP/Lenis).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
