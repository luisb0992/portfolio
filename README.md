# LuisAnDev — Portfolio

Portfolio personal de Luis Annunziato (Full Stack Developer), construido con Vue 3, Vite, Tailwind CSS, GSAP y Vue Router.

## Stack

- Vue 3 + TypeScript
- Vite 6
- Vue Router 4
- Tailwind CSS 3
- GSAP (animaciones)
- Font Awesome (iconos)

## Scripts

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción
npm run preview  # preview del build
npm run lint     # ESLint
npm run format   # Prettier
```

## Estructura

- `src/view/HomeView.vue` — landing (hero, proyectos, skills, contacto)
- `src/view/ProjectDetailView.vue` — case study por proyecto (`/proyecto/:slug`)
- `src/API/DB/` — datos de proyectos (ES / US)
- `src/composables/useGsap.ts` — animaciones reutilizables
- `src/lang/` — i18n simple ES/US

## Deploy

El build genera estáticos en `dist/`. Compatible con Vercel, Netlify u hosting estático. Para rutas del router en producción, configura fallback a `index.html`.
