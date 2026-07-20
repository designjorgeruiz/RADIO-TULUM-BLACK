import { defineConfig } from "astro/config";
import react from "@astrojs/react";

const site = process.env.SITE_URL ?? process.env.PUBLIC_SITE_URL ?? "https://radio-tulum.athaleo.dev";
const devHost = process.env.ASTRO_HOST ?? "127.0.0.1";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  server: {
    host: devHost
  },
  integrations: [react()]
});
