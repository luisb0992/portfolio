# LuisAnDev — Portfolio

Portfolio personal de Luis Annunziato (Full Stack Developer), con Nuxt 3 (SSR/SSG), Tailwind CSS y GSAP.

## Stack

- Nuxt 3 + Vue 3 + TypeScript
- Tailwind CSS 3
- GSAP + SplitType + Lenis (smooth scroll)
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

- `src/pages/index.vue` — home (hero, experiencia, proyectos, skills, contacto)
- `src/pages/proyecto/[slug].vue` — case study
- `src/public/` — assets estáticos + `robots.txt`
- `src/API/DB/` — datos de proyectos (ES / US)
- `src/composables/` — animaciones GSAP
- `src/lang/` — i18n ES/US

## Deploy

Vercel detecta Nuxt automáticamente (`nuxt build`). Node.js 24.x recomendado.
