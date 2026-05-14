export function GET({ site }: { site: URL | undefined }) {
  const base = site ?? new URL("https://radio-tulum.athaleo.dev");
  const isStaging = base.hostname.endsWith("athaleo.dev");
  const body = [
    "User-agent: *",
    isStaging ? "Disallow: /" : "Allow: /",
    `Sitemap: ${new URL("/sitemap.xml", base).toString()}`
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}
