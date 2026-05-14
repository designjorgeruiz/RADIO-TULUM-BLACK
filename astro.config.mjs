import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? process.env.PUBLIC_SITE_URL ?? "https://radio-tulum.athaleo.dev";

export default defineConfig({
  site,
  server: {
    host: "100.120.25.61"
  }
});
