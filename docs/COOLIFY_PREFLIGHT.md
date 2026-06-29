# Coolify Preflight

Fecha de verificacion: 2026-06-10

## Repo

- Repo local: `sites/rt-web`
- Remote: `git@github.com:JnL-Studio/rt-web.git`
- Branch local: `main`
- Cambios locales detectados: ninguno

## Runtime

- Tipo: sitio Astro compilado a estatico y servido con Nginx
- Dockerfile: `Dockerfile`
- .dockerignore: `.dockerignore`
- Puerto expuesto: `8080`
- Healthcheck interno: `GET /healthz`

## Build para Coolify

- Build context: raiz del repo
- Dockerfile path: `Dockerfile`
- Build arg opcional: `SITE_URL`
- Variables utiles:
  - `SITE_URL`: URL canonica del sitio en produccion
  - `PUBLIC_SITE_URL`: fallback compatible con Astro si se prefiere exponerla asi

## Notas

- `astro.config.mjs` resuelve `SITE_URL` y luego `PUBLIC_SITE_URL`.
- El contenedor final usa Nginx y responde `200 ok` en `/healthz`.
- No se detecto un repo local con nombre `rt-kiosk`; este repo es el candidato local mas claro para la capa web de Radio Tulum ya preparada para Coolify.
