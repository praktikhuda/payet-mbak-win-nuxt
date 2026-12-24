// Membangkitkan public/sitemap.xml & robots.txt dari konten statis. Dijalankan sebelum `nuxt generate`.
import { writeFileSync } from "node:fs";
import { services } from "../app/data/content.js";

const SITE = process.env.NUXT_PUBLIC_APP_URL || "https://payet-mbak-win.praktik.web.id";
const today = new Date().toISOString().slice(0, 10);
const routes = [
  ["/", "1.0", "weekly"],
  ["/layanan", "0.9", "weekly"],
  ...services.map((s) => [`/layanan/${s.slug}`, "0.8", "monthly"]),
  ["/portofolio", "0.8", "weekly"],
  ["/cara-pesan", "0.6", "monthly"],
  ["/tentang", "0.6", "monthly"],
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map(([p, pr, cf]) => `  <url>\n    <loc>${SITE}${p === "/" ? "" : p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${cf}</changefreq>\n    <priority>${pr}</priority>\n  </url>`).join("\n") + `\n</urlset>\n`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
writeFileSync(new URL("../public/robots.txt", import.meta.url),
`User-agent: *\nAllow: /\nAllow: /images/\n\nDisallow: /dashboard/\nDisallow: /login\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`seo files: ${routes.length} url`);
