# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dos audiencias de igual peso, confirmadas por el dueño:
- Reclutadores y líderes técnicos de empresas que contratan roles remotos senior / liderazgo técnico. Evalúan en pocos minutos si Luis es senior de verdad: trayectoria, stack, impacto, y buscan contacto o el CV.
- Clientes directos y startups que buscan contratar a un desarrollador freelance para un producto web. Quieren ver trabajo real en producción y saber cómo escribirle.

## Product Purpose
Portafolio personal de Luis Annunziato (LuisAnDev): Ingeniero en Informática, Full Stack con más de 10 años, DevOps & Cloud y liderazgo técnico. Sirve para convertir visitas en conversaciones: contacto por correo, LinkedIn o WhatsApp, y descarga del CV de 1 página. Éxito: un reclutador o cliente entiende en segundos quién es, qué ha construido y cómo contactarlo.

## Positioning
Un senior que cubre producto, backend, infraestructura en AWS y liderazgo técnico, con casos reales en producción (CRM, eCommerce, eLearning, fintech, redes sociales con tiempo real) para clientes internacionales.

## Operating Context
- Sitio estático prerenderizado (Nuxt 3, SSR + prerender) publicado en luisan.dev (Vercel), con SEO, sitemap y JSON-LD.
- Bilingüe es/us con cambio en caliente, tema claro/oscuro con persistencia, descarga directa del CV.
- Detalle por proyecto en /proyecto/[slug] con view transitions.

## Capabilities and Constraints
- Stack a conservar: Nuxt 3, Vue 3, Tailwind 3, FontAwesome. Decisión del rediseño: el motion pasa a CSS nativo + IntersectionObserver; GSAP, Lenis y SplitType se retiran.
- Rendimiento: las animaciones deben ser ligeras (transform/opacity, sin efectos de pintura costosos), respetar prefers-reduced-motion y no bloquear el LCP.
- Debe seguir funcionando: filtros de proyectos por tecnología/año, páginas de caso, cambio de idioma, tema claro/oscuro, anclas de navegación, descarga de CV.
- Contenido y claims existentes (años de experiencia, +322 mil clientes de Luppro, etc.) provienen del sitio actual; no se inventan nuevos.

## Brand Commitments
- Nombre: Luis Annunziato / LuisAnDev. Se conserva el isotipo (src/public/assets/img/isotipo-luisandev.webp).
- Decisión del dueño: evolucionar, no reemplazar. Se conserva el logo y la paleta morado profundo + azul (#160226 base, #4733cc marca, #0498f4 acento) y se renueva tipografía, layout, jerarquía y movimiento.
- Idioma de trabajo y de copy: español (con versión us).

## Evidence on Hand
- 32 proyectos reales con capturas en src/public/assets/img/projects/ (datos en src/API/DB/ES/es.json y US/us.json).
- 7 experiencias laborales (2017–actualidad) en src/data/experience.ts.
- CV PDF de 1 página en src/public/assets/cv/Luis-Annunziato-CV.pdf.
- No hay testimonios, métricas de clientes verificadas ni logos de clientes: no se fabrican.

## Product Principles
- Prueba antes que adjetivos: mostrar proyectos reales, roles y stack concreto por encima de eslóganes.
- Escaneable en dos minutos: un reclutador debe llegar a trayectoria, stack y contacto sin esfuerzo.
- Movimiento con propósito y presupuesto: ligero, con significado, nunca a costa del rendimiento ni de la legibilidad.
- Una sola marca, dos audiencias: el mismo sitio sirve a empleo senior y a trabajo freelance sin partirse en dos.

## Accessibility & Inclusion
- Contraste mínimo WCAG AA en ambos temas, foco visible, navegación por teclado, respeto de prefers-reduced-motion.
