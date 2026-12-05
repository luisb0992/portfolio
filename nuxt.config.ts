import { projectSlug } from "./src/utils/slug";
import esProjects from "./src/API/DB/ES/es.json";

const siteUrl = "https://luisan.dev";

const projects = (
  esProjects as { es: { proyectos: Array<{ image: string; year: string }> } }
).es.proyectos;

const projectRoutes = projects.map(
  (project) => `/proyecto/${projectSlug(project.image, project.year)}`
);

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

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
  experimental: {
    viewTransition: true,
  },
  css: [
    "@fortawesome/fontawesome-svg-core/styles.css",
    "@fontsource-variable/bricolage-grotesque/wght.css",
    "~/assets/css/tailwind.css",
  ],
  modules: ["@nuxtjs/sitemap"],
  site: {
    url: siteUrl,
    name: "Luis Annunziato — Full Stack Developer",
  },
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || "",
    resendFrom: process.env.RESEND_FROM || "Luisandev - portfolio <onboarding@resend.dev>",
    resendTo: process.env.RESEND_TO || "luisbarrios0992@gmail.com",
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
        { name: "theme-color", content: "#19022d" },
        { name: "author", content: "Luis Annunziato" },
        { name: "robots", content: "index, follow" },
        {
          name: "description",
          content:
            "Portafolio de Luis Annunziato — Ingeniero en Informática y Full Stack Developer. Proyectos web, CRM, eCommerce, eLearning y más.",
        },
      ],
      link: [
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
        {
          rel: "preload",
          as: "image",
          href: "/assets/img/isotipo-luisandev.webp",
          type: "image/webp",
        },
      ],
      script: [
        {
          key: "boot",
          innerHTML:
            '(function(){try{var d=document.documentElement;var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.classList.add(r?"motion-reduce":"js-motion");var t=localStorage.getItem("luisandev-theme");if(t!=="light"&&t!=="dark")t="dark";d.classList.add(t==="light"?"theme-light":"theme-dark");d.style.colorScheme=t;}catch(e){document.documentElement.classList.add("js-motion","theme-dark");}})();',
          tagPosition: "head",
        },
      ],
    },
    pageTransition: false,
  },
  routeRules: {
    "/**": { headers: securityHeaders },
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
      changefreq: "monthly" as const,
      priority: 0.7,
    },
    urls: [
      {
        loc: "/",
        changefreq: "weekly",
        priority: 1,
      },
      ...projects.map((project) => ({
        loc: `/proyecto/${projectSlug(project.image, project.year)}`,
        changefreq: "monthly" as const,
        priority: 0.7,
        lastmod: `${project.year}-01-01`,
      })),
    ],
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
