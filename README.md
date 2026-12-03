# Ikram for Catering Company

Static Astro website for شركة إكرام لخدمات الإعاشة in Makkah, Saudi Arabia. Phase 04 is approved and the four localized homepages have the shared header and hero carousel. The next implementation brief covers About Ikram, the first section below the hero. [Project plan](docs/PROJECT_PLAN.md)

## Local development

Use Node.js 24.11.1 or later and npm 11.6.2 or later. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:4321/](http://127.0.0.1:4321/). The root takes visitors to `/ar/`. The other locale routes are `/en/`, `/tr/`, and `/id/`.

```sh
npm run typecheck
npm run check
npm run build
npm run preview
```

TypeScript syncs Astro's generated types before checking. Astro checks the components and templates. The build writes to `dist/`. Stop the development server before starting preview on the same port. Once browser specs are added to `tests/`, run them with `npx playwright test`.

## Build configuration

For a metadata check in PowerShell, run:

```powershell
$env:SITE_URL = 'https://ikram.example'
npm run build
```

Use the approved HTTPS origin as `SITE_URL` in the Cloudflare build environment for release. With no configured origin, canonical and hreflang tags are omitted.

## Cloudflare Workers deployment

The root [Wrangler configuration](wrangler.jsonc) defines the `ikram-website` Worker and serves Astro’s static `dist/` output directly. Set the Workers project root to this directory and match the dashboard Worker name to `ikram-website`.

Pin Wrangler as a project development dependency and commit both npm manifest files together. If the checkout does not yet have the pin, initialize it with `npm install --save-dev --save-exact wrangler@4.170.0` using a terminal with registry access. With Wrangler installed locally, run the following from the project root:

```sh
npm run build
npm exec --no -- wrangler dev --config wrangler.jsonc
```

Use `npm exec --no -- wrangler deploy --config wrangler.jsonc --dry-run` to check the deployment configuration without publishing. For an approved release, set the Workers build command to `npm run build` and the deploy command to `npm exec --no -- wrangler deploy --config wrangler.jsonc`.

The build copies `public/_redirects` into `dist/`, where Workers Static Assets uses it to send `/` to `/ar/`. Astro emits locale pages as directory indexes for trailing-slash URLs. Keep the build adapter-free and the asset directory at `./dist`.

Use a clean checkout for release builds. If Wrangler reports configuration redirection, inspect `.wrangler/deploy/config.json` in the project and its ancestor directories for a stale generated-config pointer before continuing. See [Cloudflare’s generated configuration documentation](https://developers.cloudflare.com/workers/wrangler/configuration/#generated-wrangler-configuration).

## Project documentation

- [Agent instructions and skill usage](AGENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Project plan](docs/PROJECT_PLAN.md)
- [Provisional brand guidelines](docs/BRAND_GUIDELINES.md)
- [Provisional design system](docs/DESIGN_SYSTEM.md)
- [Image guide](docs/IMAGE_GUIDE.md)
