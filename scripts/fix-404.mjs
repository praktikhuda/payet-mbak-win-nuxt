// Pasca-build: isi <title> dan noindex di 404.html (shell client-side dari Nuxt).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const f = ".output/public/404.html";
if (!existsSync(f)) process.exit(0);
let h = readFileSync(f, "utf8");
h = h.replace(/<title>[^<]*<\/title>/, "<title>Halaman Tidak Ditemukan · Payet Mbak Win</title>");
if (!/name="robots"/.test(h)) h = h.replace("</head>", '<meta name="robots" content="noindex"></head>');
writeFileSync(f, h);
console.log("fix-404: ok");
