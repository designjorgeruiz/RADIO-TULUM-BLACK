# Radio Tulum Black

Astro site for Radio Tulum. Pages and media tracked in this repository can be built as a static site. No database or secret is needed to build it.

## Local preview

With Node.js 22 and npm installed, run these commands from the repository root:

```sh
npm ci
npm run dev
```

Astro prints the preview URL in the terminal. To check the static output, run `npm run build` and then `npm run preview`. The build writes the site to `dist/`.

## Staging

The [GitHub Pages preview](https://designjorgeruiz.github.io/RADIO-TULUM-BLACK/) is built from `codex/cambios-radio-tulum` by the `Deploy staging to GitHub Pages` workflow. It runs on pushes to that branch and can also be run manually from Actions. Pages serves the compiled `dist/` folder under `/RADIO-TULUM-BLACK/`. The preview is public, but its pages are marked `noindex`.

### Independent staging with Docker

Use the repository's `Dockerfile` with an independent staging service. Set `SITE_URL` to the staging origin at build time so generated canonical URLs and the sitemap use that hostname.

```sh
docker build --build-arg SITE_URL=https://staging.example.com -t radio-tulum-black:staging .
docker run --rm -p 127.0.0.1:8080:8080 radio-tulum-black:staging
```

Replace `staging.example.com` with the actual staging host. Nginx serves the site on port `8080`; the health endpoint is `/healthz`. On a hosted preview, put authentication or an IP allowlist in front of it. Automatic `noindex` in the current Astro build only applies to hostnames ending in `athaleo.dev`.

The legacy `deploy.yml` workflow is not used for staging. Don't copy any deployment secrets. The live stream and some archive media are hosted externally and need network access when viewed.
