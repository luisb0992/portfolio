# LuisAnDev — Portfolio

Portfolio personal de Luis Annunziato (Full Stack Developer), con Nuxt 3 (SSR/SSG) y Tailwind CSS. Motion ligero 100% nativo (CSS + un `IntersectionObserver`), sin librerías de animación.

## Stack

- Nuxt 3 + Vue 3 + TypeScript
- Tailwind CSS 3 (tokens semánticos por tema en `src/assets/css/tailwind.css`)
- Bricolage Grotesque (variable, autoalojada vía Fontsource)
- `@nuxtjs/sitemap` (SEO)
- Font Awesome

## Scripts

```bash
npm install
npm run dev       # desarrollo
npm run build     # producción (prerender + Nitro/Vercel)
npm run generate  # SSG completo a .output/public
npm run preview   # preview del build
npm run lint
npm run format
```

## SEO

- HTML prerenderizado de `/` y `/proyecto/:slug`
- Meta / Open Graph / Twitter por página
- JSON-LD (`Person` + `CreativeWork`)
- `sitemap.xml` y `robots.txt`

## Estructura

- `src/pages/index.vue` — home (hero con dos puertas, proyectos, experiencia, stack, contacto)
- `src/pages/proyecto/[slug].vue` — case study
- `src/public/` — assets estáticos + `robots.txt`
- `src/API/DB/` — datos de proyectos (ES / US)
- `src/plugins/reveal.ts` — directiva `v-reveal` (entrada al hacer scroll)
- `src/lang/` — i18n ES/US

## Deploy

Vercel detecta Nuxt automáticamente (`nuxt build`). Node.js 24.x recomendado.
