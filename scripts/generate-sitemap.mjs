import fs from "node:fs/promises";

await fs.copyFile("dist/index.html", "dist/404.html");

const baseUrl = process.env.VITE_PUBLIC_SITE_URL?.replace(/\/+$/, "");

if (!baseUrl) {
  console.warn("Skipping sitemap generation: set VITE_PUBLIC_SITE_URL to the verified production domain.");
  process.exit(0);
}

const routes = [
  "/",
  "/about",
  "/services",
  "/services/venture-advisory",
  "/services/financial-strategy",
  "/services/technology-ai",
  "/services/people-operations",
  "/services/growth-venture-studio",
  "/industries",
  "/venture-studio",
  "/insights",
  "/insights/the-idea-is-only-the-beginning",
  "/insights/strategy-that-changes-the-work",
  "/insights/start-with-the-problem",
  "/insights/a-financial-model-you-can-use",
  "/insights/the-operating-model-behind-growth",
  "/insights/five-questions-before-you-build",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms",
];
const entries = routes.map(route => `  <url><loc>${baseUrl}${route}</loc></url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
await fs.writeFile("dist/sitemap.xml", sitemap);
await fs.writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
console.log(`Generated sitemap for ${routes.length} routes at ${baseUrl}.`);
