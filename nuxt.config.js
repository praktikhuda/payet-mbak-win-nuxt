import tailwindcss from "@tailwindcss/vite";

const SITE = process.env.NUXT_PUBLIC_APP_URL || "https://payet-mbak-win.praktik.web.id";

export default defineNuxtConfig({
  ssr: true, // prerender statis lewat `nuxt generate`, bukan SSR runtime
  devServer: { port: 3002, host: "0.0.0.0" },
  runtimeConfig: {
    public: {
      appUrl: SITE,
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "/api/v1",
    },
  },
  app: {
    head: {
      titleTemplate: "%s · Payet Mbak Win",
      htmlAttrs: { lang: "id", "data-theme": "payet" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#FAF7F2" },
        { property: "og:site_name", content: "Payet Mbak Win" },
        { property: "og:locale", content: "id_ID" },
      ],
      link: [
        { rel: "icon", type: "image/png", sizes: "48x48", href: "/images/brand/favicon-48.png" },
        { rel: "apple-touch-icon", href: "/images/brand/apple-touch-icon.png" },
      ],
    },
  },
  nitro: { prerender: { crawlLinks: true, routes: ["/"] } },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  css: ["~/assets/css/main.css"],
});
