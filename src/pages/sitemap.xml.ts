import { articles } from "../data/magazine";

const routes = [
  "/",
  "/shop",
  "/radio-shows",
  "/the-space",
  "/listening-room",
  "/magazine",
  "/production",
  "/privacy-policy",
  ...articles.map((article) => `/magazine/${article.slug}`)
];

export function GET({ site }: { site: URL | undefined }) {
  const base = site ?? new URL("https://radio-tulum.athaleo.dev");
  const urls = routes
    .map((route) => `  <url><loc>${new URL(route, base).toString()}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
}
