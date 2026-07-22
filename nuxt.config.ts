import { projectSlug } from "./src/utils/slug";
import esProjects from "./src/API/DB/ES/es.json";

const siteUrl = "https://luisan.dev";

const projectRoutes = (
  esProjects as { es: { proyectos: Array<{ image: string; year: string }> } }
).es.proyectos.map(
  (project) => `/proyecto/${projectSlug(project.image, project.year)}`
);

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  srcDir: "src/",
  dir: {
    public: "public",
  },
  ssr: true,
  typescript: {
    strict: true,
    typeCheck: false,
  },
  css: ["~/assets/css/tailwind.css"],
  modules: ["@nuxtjs/sitemap"],
  site: {
    url: siteUrl,
    name: "Luis Annunziato — Full Stack Developer",
  },
  runtimeConfig: {
    public: {
      siteUrl,
      defaultLang: "es",
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "es" },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Luis Annunziato — Full Stack Developer",
      titleTemplate: "%s",
      meta: [
        { name: "theme-color", content: "#161e2d" },
        { name: "author", content: "Luis Annunziato" },
        { name: "robots", content: "index, follow" },
        {
          name: "description",
          content:
            "Portafolio de Luis Annunziato — Ingeniero en Informática y Full Stack Developer. Proyectos web, CRM, eCommerce, eLearning y más.",
        },
      ],
      link: [
        { rel: "canonical", href: siteUrl },
        { rel: "icon", href: "/assets/img/favicon/favicon.ico", sizes: "any" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/assets/img/favicon/favicon-16x16.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/assets/img/favicon/favicon-32x32.png",
        },
        {
          rel: "apple-touch-icon",
          href: "/assets/img/favicon/apple-touch-icon.png",
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap",
        },
      ],
    },
    pageTransition: false,
  },
  routeRules: {
    "/": { prerender: true },
    "/proyecto/**": { prerender: true },
    "/sitemap.xml": { prerender: true },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", ...projectRoutes],
    },
  },
  sitemap: {
    zeroRuntime: true,
    defaults: {
      changefreq: "monthly",
      priority: 0.7,
    },
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
