# Ikram Catering Services Company

Static Astro foundation for the multilingual corporate website of شركة إكرام لخدمات الإعاشة in Makkah, Saudi Arabia. Phase 01 provides four localized technical placeholder routes and project documentation.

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

Use the approved HTTPS origin as `SITE_URL` in the Cloudflare build environment for release. With no configured origin, canonical and hreflang tags are omitted. Cloudflare Pages can publish `dist/` using `npm run build` and applies the root redirect from `public/_redirects`. Phase 01 placeholders use `noindex`.

## Project documentation

- [Agent instructions and skill usage](AGENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Project plan](docs/PROJECT_PLAN.md)
- [Provisional brand guidelines](docs/BRAND_GUIDELINES.md)
- [Provisional design system](docs/DESIGN_SYSTEM.md)
- [Image guide](docs/IMAGE_GUIDE.md)
