---
name: LuisAnDev Portfolio
description: Portafolio de Luis Annunziato en violeta profundo y azul de acción; una sola familia tipográfica, listas con reglas de 1px y dos campos de color de marca a escala de página.
colors:
  brand-violet: "#4733cc"
  signal-blue: "#0498f4"
  signal-blue-ink-night: "#4db7fa"
  signal-blue-ink-lavender: "#0369a1"
  signal-on: "#04111f"
  night-base: "#160226"
  night-raised: "#1f0a32"
  night-surface: "#26133c"
  night-surface-hi: "#341e50"
  night-ink: "#e8e3f5"
  night-ink-strong: "#ffffff"
  night-ink-muted: "#b0a6ca"
  lavender-base: "#f6f3fb"
  lavender-raised: "#ffffff"
  lavender-surface-hi: "#ebe4f6"
  lavender-ink: "#342a4a"
  lavender-ink-strong: "#19022d"
  lavender-ink-muted: "#5f5675"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 700
    lineHeight: 0.97
    letterSpacing: "-0.03em"
  contact:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 0.97
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  stack-core:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  subtitle:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  focus: "4px"
  chip: "6px"
  control: "8px"
  media: "12px"
  door: "16px"
  pill: "999px"
spacing:
  chip-gap: "8px"
  stack: "16px"
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  section-head-gap: "48px"
  section-mobile: "80px"
  section-desktop: "112px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.signal-on}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
  filter-select:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 36px 8px 14px"
    height: "44px"
  door-brand:
    backgroundColor: "{colors.brand-violet}"
    textColor: "{colors.night-ink-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.door}"
    padding: "28px 32px"
    height: "272px"
  door-plain:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.door}"
    padding: "28px 32px"
    height: "272px"
  door-chip:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 15px"
    height: "36px"
  door-go:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.signal-on}"
    rounded: "{rounded.pill}"
    size: "56px"
  contact-pill:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "9px 21px"
    height: "48px"
  nav-link:
    textColor: "{colors.night-ink-muted}"
    typography: "{typography.label}"
    padding: "8px 12px"
  nav-link-active:
    textColor: "{colors.night-ink-strong}"
  stack-row:
    textColor: "{colors.night-ink-strong}"
    typography: "{typography.stack-core}"
    padding: "44px 0"
  index-row:
    textColor: "{colors.night-ink-strong}"
    typography: "{typography.subtitle}"
    padding: "22px 12px"
---

# Design System: LuisAnDev Portfolio

## Overview

**Creative North Star: "La Sala de Dos Puertas"**

El sitio no presenta un perfil: hace una pregunta y ofrece dos entradas (el equipo que contrata, el proyecto por construir) hacia recorridos distintos de la misma página. Todo lo demás es la sala detrás de esas puertas: un fondo violeta de noche (o lavanda suave en claro), listas con reglas de 1px y dos campos de color de marca a escala de página, la puerta de contratación y la sección de contacto. El azul `#0498f4` no decora: marca acción.

La voz visual es de oficio, no de espectáculo. Una sola familia (Bricolage Grotesque) en peso 700 con interletraje apretado carga toda la jerarquía; el cuerpo es la misma familia en 400. La estructura se lee como un documento reglado (periodo a la izquierda, contenido a la derecha, línea fina entre filas), no como un muro de tarjetas iguales. El movimiento es CSS puro más un único IntersectionObserver, siempre transform y opacity.

La evolución conservó la paleta violeta/azul y el isotipo de la marca; se renovaron tipografía, layout, jerarquía y movimiento. Ambos temas existen: oscuro por defecto (noche de trabajo) y claro (lavanda suave); el campo de marca `#4733cc` es idéntico en los dos.

**Key Characteristics:**
- Violeta de marca como superficie comprometida (puerta 1, contacto), azul solo como acento y acción.
- Una familia tipográfica, un peso de display (700), cifras tabulares en años y periodos.
- Reglas de 1px con alpha 0.12 en lugar de cards; las listas separan, no encierran.
- Titulares enormes alineados a la izquierda con `text-wrap: balance`; cuerpo con `text-wrap: pretty`.
- Plano por defecto: la profundidad aparece solo en medios (capturas) y en respuesta a hover.
- Movimiento ligero, único por momento, desactivado bajo `prefers-reduced-motion`.

## Colors

Paleta de dos tonos de marca sobre neutros teñidos de violeta; los neutros cambian con el tema, el violeta y el azul de marca no.

### Primary
- **Campo Violeta de Marca** (`#4733cc`): relleno de la puerta 1 del hero y de toda la sección de contacto, y color de selección de texto. Siempre con texto blanco (contraste ≈ 8:1). Es el único color que se usa en grandes superficies.

### Secondary
- **Azul de Acción** (`#0498f4`): botón primario, indicador de estado "disponible", botón circular de la puerta 2, píldora "actual" en experiencia, subrayado activo de navegación, anillo de foco, barra de progreso y cursor de inputs. Sobre él va siempre el texto `#04111f`.
- **Tinta Azul Legible** (`#4db7fa` en oscuro, `#0369a1` en claro): el azul cuando es texto o enlace (años, empresa, hover de títulos, flechas). Existe porque el azul de acción no alcanza contraste como texto sobre lavanda.

### Neutral
- **Noche Base** (`#160226`): fondo oscuro de página. **Noche Elevada** (`#1f0a32`): bandas de experiencia y footer. **Noche Superficie** (`#26133c`): puerta 2, selects, vista previa del índice. **Noche Superficie Alta** (`#341e50`): marcos de captura y placeholder de imágenes diferidas (mientras carga o si falla, el hueco ya es del tono del medio).
- **Tinta Nocturna** (`#e8e3f5`) cuerpo, **Tinta Fuerte** (`#ffffff`) titulares, **Tinta Atenuada** (`#b0a6ca`) apoyo y metadatos.
- **Lavanda Base** (`#f6f3fb`) fondo claro; **Blanco Elevado** (`#ffffff`) bandas y superficies; **Lavanda Superficie Alta** (`#ebe4f6`) marcos de captura y placeholders.
- **Tinta Lavanda** (`#342a4a`) cuerpo, **Tinta Lavanda Fuerte** (`#19022d`) titulares, **Tinta Lavanda Atenuada** (`#5f5675`) apoyo.
- **Regla** (blanco en oscuro, `#19022d` en claro, alpha 0.12; 0.15 a 0.22 en chips y bordes interactivos): todas las divisiones de 1px.

### Named Rules
**The Field-Not-Spot Rule.** El violeta de marca se usa como campo (una puerta, una sección) o no se usa como relleno. Nunca como manchas pequeñas de decoración ni como degradado entre dos tonos.

**The Blue-Means-Act Rule.** `#0498f4` aparece solo donde algo se puede pulsar, está activo o está en vivo. Si un elemento azul no responde a la interacción, sobra.

**The Ink-Pair Rule.** Texto azul usa la tinta azul legible del tema, nunca `#0498f4` directo; texto sobre azul usa `#04111f`, nunca blanco.

## Typography

**Display Font:** Bricolage Grotesque Variable (con `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** la misma familia
**Label/Mono Font:** ninguna; etiquetas en la misma familia

**Character:** una grotesca variable con carácter, usada en una sola voz. La jerarquía sale de tamaño, interletraje negativo y contraste de color (tinta fuerte frente a atenuada), no de cambiar de familia. Se carga solo el eje de peso (`wght`), autoalojado; no se usan ejes de ancho ni de tamaño óptico.

### Hierarchy
- **Display** (700, `2.75rem` móvil / `3.75rem` sm / `4.75rem` lg, 0.97, -0.03em): titular del hero y de la página de caso; la segunda línea va en tinta atenuada y entra enmascarada por líneas.
- **Contact** (700, `3.25rem` / `4.5rem` sm / `6rem` lg, 0.97, -0.03em): titular de contacto, máximo 12ch. El correo usa `clamp(1.65rem, 5.2vw, 4.5rem)` en 700.
- **Headline** (700, `2.25rem` / `3.75rem` md, 1.02, -0.03em): título de sección en `section-head`.
- **Title** (700, `1.9rem` / `2.5rem` md, 1.05, -0.03em; hasta `3rem` en el caso destacado principal): títulos de puerta y de caso.
- **Stack Core** (700, `2.25rem` móvil / `3.75rem` md, 1.08, -0.03em, tinta fuerte): las tecnologías núcleo de cada grupo en Habilidades, en línea corrida con `gap-x` de 28px (de 36px a 60px de alto de letra). El resto del grupo va debajo como texto corrido en cuerpo `1rem` en tinta atenuada, separado por ` · `, máximo `48rem`. El rótulo del grupo (columna de `13rem`) es `1.25rem` en 700 atenuado, no Subtitle.
- **Subtitle** (700, `1.5rem` a `1.75rem`, 1.25, -0.02em): roles de Experiencia, filas del índice (`1.25rem` a `1.5rem`, -0.015em).
- **Body** (400, `1.0625rem`, 1.6): párrafo base; lead de sección a `1rem` / `1.0625rem` en tinta atenuada; descripciones de caso a `1rem`, máximo ~36rem.
- **Label** (500 a 600, `0.875rem` a `0.95rem`): navegación, chips, selects, botones (600); sin mayúsculas forzadas. El interruptor de idioma usa `0.75rem` en 700 con `0.04em`.

### Named Rules
**The One-Voice Rule.** Una familia, un peso de display (700). Si algo necesita énfasis, cambia de tamaño o de color de tinta, no de familia ni de peso.

**The Tabular Rule.** Años, periodos y cifras llevan `tabular-nums` para que las columnas reglen.

**The Balance Rule.** Titulares con `text-wrap: balance`, párrafos con `text-wrap: pretty`; el interletraje negativo se reserva a 1.5rem y más.

## Layout

Un contenedor único de `1200px` (`container-page`) con gutters de 20px móvil y 32px desde `md`. Las secciones respiran `80px` verticales (112px desde `md`); las bandas de Experiencia y Footer se separan del fondo con regla y la tinta elevada, no con sombras.

El hero es un grid asimétrico: titular en la columna fluida y lead + estado "Disponible remoto" en una columna de `24rem` alineada al borde inferior (desde `lg`). Debajo, la pregunta y dos puertas lado a lado (`md`) de ~272px de alto mínimo, una sobre otra en móvil. Cada `section-head` es una regla superior de 1px con el título a la izquierda y la bajada (máx. 26rem) a la derecha, alineadas al borde inferior. `SectionHeader` tiene además la variante `stack` (usada en Habilidades): una sola columna, bajada bajo el título (máx. `36rem`) alineada arriba con 20px de separación, para que el titular no compita con las filas tipográficas de debajo.

Las listas reglan en dos columnas: `13rem` para el rótulo (periodo, grupo de stack, campo del caso) y el resto para el contenido, con `gap-x` de 48px y filas de 28 a 44px de padding vertical (Habilidades, la más alta, usa 32px móvil y 44px desde `md`). Proyectos: el primer caso destacado ocupa 12 columnas (imagen 7, texto 5), los siguientes 6 de 12; el resto va a un índice de filas con año, nombre, stack y flecha (el stack se oculta bajo `md`). Responsive: la navegación pasa a cajón (`grid-template-rows` 0fr a 1fr) bajo `lg`; el interruptor de idioma y el botón "Contáctame" aparecen desde `sm`. Cabecera sticky de 64px, `scroll-padding-top` y `scroll-margin-top` de 5rem.

## Elevation & Depth

Plano por defecto. La jerarquía de superficie es tonal (base, elevada, superficie, superficie alta) más reglas de 1px, no sombras. La única sombra del sistema pertenece a los medios (capturas de proyecto y su vista previa), con una sombra larga y desplazada hacia abajo que cambia de opacidad según el tema. La cabecera es la excepción de material: fondo semitransparente con `backdrop-filter: blur(14px) saturate(1.2)`.

### Shadow Vocabulary
- **Sombra de medio, noche** (`box-shadow: 0 24px 48px -28px rgb(0 0 0 / 0.7)`): capturas y vista previa del índice en oscuro.
- **Sombra de medio, lavanda** (`box-shadow: 0 24px 48px -30px rgb(25 2 45 / 0.35)`): lo mismo en claro.
- **Cabecera de vidrio** (`background: rgb(22 2 38 / 0.82)` oscuro, `rgb(246 243 251 / 0.86)` claro, `backdrop-filter: blur(14px) saturate(1.2)`): barra sticky con regla inferior.
- **Resplandor de fondo** (`.ground`): dos gradientes radiales fijos arriba (violeta `rgb(71 51 204 / 0.32)` y azul `rgb(4 152 244 / 0.12)` en oscuro; 0.14 y 0.08 en claro), solo en hero y página de caso.

### Named Rules
**The Flat-Until-Media Rule.** Texto, listas, chips y botones no llevan sombra. Solo una imagen real (captura) puede elevarse.

**The Spotlight-Is-Light Rule.** El foco que sigue al puntero en las puertas es luz (gradiente radial blanco 0.16 en la puerta de marca, azul 0.18 en la plana), nunca una sombra ni un borde brillante.

## Shapes

Radios por función, no por moda: `4px` anillo de foco, `6px` chips de datos, `8px` botones, selects, interruptores e iconos, `12px` medios (capturas), `16px` puertas. Lo redondo total (`999px`) se reserva a los elementos de acción de las puertas y del contacto: chips de acción, botón circular de flecha de `56px`, píldoras de contacto. Bordes de 1px a baja opacidad; el resto de la separación son reglas horizontales. Las capturas se recortan con 16:10 y `object-fit: cover` anclado arriba (`object-position: top center`): en capturas de sitios web lo importante, cabecera y titular, está arriba, y el recorte se come el pie. El isotipo va en círculo sobre fondo blanco (`36px` cabecera, `40px` footer).

## Components

### Buttons
- **Shape:** esquinas suaves (8px), altura mínima 44px, padding 10px 20px, peso 600.
- **Primary:** azul de acción con texto `#04111f`; hover `brightness(1.1)`, presionado baja 1px. Es la acción única de cabecera ("Contáctame") y del caso (ver sitio).
- **Ghost:** borde 1px a 20% de la tinta fuerte; hover cambia el borde a azul y el texto a la tinta azul legible.
- **Foco:** anillo azul de 2px con 3px de separación en todo el sitio; en el campo de contacto el anillo es blanco.

### Chips
- **Datos (stack de cada experiencia, tecnologías y etiquetas de caso):** sin relleno, borde 1px al 15%, radio 6px, `0.875rem` en 500, padding 4px 10px. Son etiquetas, no botones.
- **Acción en puertas:** píldora de 36px con borde 1px; en la puerta de marca el borde es blanco al 40% y el hover invierte a relleno blanco con texto violeta; en la plana el hover rellena de azul con texto oscuro.

### Cards / Containers
- **Puertas (signature):** ver abajo. Fuera de ellas no hay cards: los casos son medio + texto sin contenedor, y las listas son filas con reglas.
- **Medios:** radio 12px, borde 1px, fondo de superficie alta (también placeholder mientras carga la imagen), sombra de medio; la imagen escala 1.035 en hover del caso.

### Inputs / Fields
- **Select de filtro:** radio 8px, borde 1px al 20%, fondo de superficie, altura 44px, chevron propio a la derecha en `#857d9c` (un violeta grisáceo que se lee igual sobre superficie oscura y clara, por eso no cambia con el tema); hover cambia el borde a azul. El cursor de escritura es azul.

### Navigation
- Cabecera sticky de 64px: isotipo + nombre, cuatro enlaces (`0.9rem`, 500, tinta atenuada) con subrayado azul de 2px que crece de izquierda a derecha en hover y en la sección activa (detectada con IntersectionObserver), alternador de tema, interruptor ES/US con segmento activo invertido (tinta fuerte sobre fondo) y botón primario. Bajo `lg` el menú es un cajón con filas de `1.5rem` en 700 reglado entre sí.

### Puertas (signature)
Dos artículos de radio 16px y mínimo ~272px: la 1 (contratación) rellena de violeta de marca con texto blanco; la 2 (proyecto) en superficie con borde fino y apoyo en tinta atenuada. Título a 2.5rem con enlace estirado sobre toda la puerta, una línea de apoyo, chips de acción reales (la 1 lleva cuatro: CV, ver stack, LinkedIn, GitHub; la 2 solo dos: WhatsApp y correo) y un botón circular de flecha que en hover se desplaza 4px y gira -45°. Un foco de luz radial sigue al puntero (solo ratón) actualizando dos variables CSS por cuadro.

### Fila de índice y vista previa
Fila reglada de cuatro columnas (año tabular, nombre en 700, stack, flecha). Hover: fondo tinta al 4.5%, el padding izquierdo crece a 20px y el nombre toma la tinta azul. Con puntero fino y desde `lg` aparece una vista previa de 16rem girada 1.5° que carga su imagen en el primer hover o foco.

### Habilidades (pieza tipográfica)
No hay chips ni tarjetas: cada grupo (frontend, backend, base de datos, herramientas) es una fila reglada con el rótulo atenuado a la izquierda y, a la derecha, las tecnologías núcleo como titulares en línea (36px a 60px, 700, tinta fuerte) y debajo el resto como una sola línea de texto corrido atenuado separada por puntos medios. La jerarquía sale solo de tamaño y tinta: lo que uso a diario grita, lo demás susurra. Cada fila entra con `v-reveal.fade` (solo opacidad) y el encabezado usa la variante `stack`.

### Contacto
Campo de color de marca a ancho de sección: titular de 6rem, correo como acción principal (subrayado blanco de 3px que se llena al hover y vuelve el texto violeta) y píldoras de 48px para LinkedIn, WhatsApp, GitHub y CV.

### Motion
Todo es `transform` y `opacity`, con una sola curva (`cubic-bezier(0.16, 1, 0.3, 1)`). Hero: líneas del titular enmascaradas que suben (800ms, 90ms de escalón) y bloques que suben 18px (700ms, 60ms de escalón), una sola vez y sin depender de hidratación. Scroll: la directiva `v-reveal` (un IntersectionObserver compartido) hace subir cada bloque 18px en 750ms, escalonado hasta 6 pasos; el modificador `v-reveal.fade` anima solo la opacidad (1s, sin desplazamiento) para variar el ritmo en bloques grandes como las filas de Habilidades; sin JS o con `prefers-reduced-motion` todo es visible. Barra de progreso de lectura de 2px dirigida por scroll nativo (`animation-timeline: scroll()`), view transitions de 0.4s/0.5s entre home y caso, y un punto de estado que pulsa a 2.4s.

## Do's and Don'ts

### Do:
- **Do** usar el violeta de marca (`#4733cc`) como campo completo (puerta 1, contacto) con texto blanco.
- **Do** reservar `#0498f4` para acción y estado activo; texto azul con la tinta legible del tema.
- **Do** separar con reglas de 1px (alpha 0.12) y listas en dos columnas de `13rem` en lugar de agrupar en cards.
- **Do** componer toda jerarquía con una sola familia: 700 con -0.03em en titulares de 1.9rem o más, 400 en cuerpo, `tabular-nums` en años y periodos.
- **Do** dar voz por tamaño y tinta, no por contenedores: lo central de una lista (tecnologías núcleo) va a 36px a 60px en tinta fuerte y lo accesorio como texto corrido atenuado.
- **Do** anclar las capturas arriba (`object-position: top center`) y dejar que el placeholder sea el tono de superficie alta.
- **Do** mantener los objetivos táctiles en 44px o más (36px solo para chips de acción dentro de una puerta cuyo enlace principal cubre todo el bloque).
- **Do** animar solo `transform` y `opacity` con la curva `cubic-bezier(0.16, 1, 0.3, 1)`, una vez por entrada, y respetar `prefers-reduced-motion`.
- **Do** definir cada color nuevo como canal RGB en las variables de ambos temas, de modo que `rgb(var(--x) / alpha)` funcione.

### Don't:
- **Don't** presentar una pared de cards iguales: las listas son filas reglas; los casos son medio más texto.
- **Don't** usar orbes de neón, degradados decorativos de texto ni resplandores fuera del fondo `.ground`.
- **Don't** secuestrar el scroll ni sumar motion con librerías pesadas (GSAP, Lenis, SplitType quedaron fuera por decisión del dueño).
- **Don't** volver a convertir el stack en nubes de chips: los chips son etiquetas de dato dentro de una experiencia o un caso, no la pieza principal de una sección.
- **Don't** poner sombras en texto, botones, chips o cards; solo los medios llevan sombra.
- **Don't** usar `#0498f4` como color de texto ni texto blanco sobre él.
- **Don't** introducir una segunda familia tipográfica ni pesos de display distintos de 700.
- **Don't** fabricar prueba: sin testimonios, logos ni métricas de cliente que el dueño no haya aportado.
