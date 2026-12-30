import { published } from "../data/ecosystem";
import { withBase } from "../utils/paths";

const routes = [
  "/",
  "/shop",
  "/radio",
  "/radio-shows",
  "/tv",
  "/the-space",
  "/listening-room",
  "/magazine",
  "/production",
  "/privacy-policy",
  "/library",
  "/vinyls",
  ...published.flatMap((entry) => entry.href?.startsWith("/") && !entry.href.includes("#") ? [entry.href] : [])
];

export function GET({ site }: { site: URL | undefined }) {
  const base = site ?? new URL("https://radio-tulum.athaleo.dev");
  const urls = [...new Set(routes)]
    .map((route) => `  <url><loc>${new URL(withBase(route), base).toString()}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
}
