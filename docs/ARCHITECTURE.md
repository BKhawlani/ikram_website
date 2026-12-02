# Architecture

## Runtime and project boundaries

- Astro prerenders HTML and CSS to `dist/`. Tailwind 4 enters through `@tailwindcss/vite` and native CSS lives in `src/styles/`. Lucide Astro components are available for future icons rendered as SVG at build time.
- `src/config/` defines supported locales and direction. `src/content/{ar,en,tr,id}/` contains JSON dictionaries. `src/i18n/` resolves typed keys, directions, and localized paths.
- `src/pages/` owns routes. `src/layouts/` sets the document shell and metadata. Use `src/components/layout/` for shared site chrome, `src/components/sections/` for page sections, and `src/components/ui/` for reusable interface elements as approved designs are implemented.
- `public/images/` and `public/fonts/` are for approved assets served as-is. Place future transformable photos under Astro's source tree when image processing is required. `tests/` is reserved for Playwright specs.

## Localized routing and content

| URL | HTML language | Direction |
| --- | --- | --- |
| `/ar/` | `ar` | `rtl` |
| `/en/` | `en` | `ltr` |
| `/tr/` | `tr` | `ltr` |
| `/id/` | `id` | `ltr` |

The root serves a zero-delay HTML refresh and a plain Arabic link on generic static hosts. Cloudflare Pages applies the `301` in the copied `_redirects` file. The locale route enumerates only supported languages at build time. Directory-format output provides trailing-slash URLs.

Arabic defines the translation keys. Empty, whitespace-only, or missing translations resolve to Arabic with Arabic language and direction metadata for the translated element. Add new keys to Arabic, then populate all other locales. The placeholders use the supplied English company name in the non-Arabic dictionaries pending approved localized names.

The shared layout emits an absolute canonical URL and reciprocal hreflang links when `SITE_URL` is supplied as the public HTTPS origin. The Arabic route is `x-default`. The route helper produces same-path locale alternatives. Before publishing pages whose translations launch at different times or have different slugs, pass their actual available equivalents so navigation and metadata point to built pages. The Phase 01 routes remain `noindex` until replaced by approved content.

## Build verification

Run `npm run typecheck`, `npm run check`, and `npm run build`. With `SITE_URL` configured, check `dist/index.html`, `dist/_redirects`, and each `dist/<locale>/index.html` for the redirect, document language and direction, and all expected canonical and alternate links. Use Playwright against development and production preview for root navigation, language switching, and keyboard focus. Compare the emitted files to the route list and confirm the build has no server runtime.

### Phase 01 validation results

Validated on 2 December 2026 with Node.js 24.11.1, npm 11.6.2, and Git 2.49.0.windows.1.

| Check | Result |
| --- | --- |
| Registry provenance and compatibility | All eight pinned versions matched the installed packages and cached `registry.npmjs.org` tarballs. Their SHA-512 digests matched `package-lock.json`. A clean `npm ci --offline --strict-peer-deps --engine-strict --no-audit --no-fund` installed 287 packages successfully. All pins were retained. Astro and Tailwind resolved the same Vite 8.4.1 version. |
| TypeScript and Astro | `npm run typecheck` passed. `npm run check` checked nine files with zero errors, warnings, or hints. |
| Static build | `npm run build` produced five HTML pages, compiled CSS, and the Cloudflare `_redirects` file. The output contained no server runtime or client JavaScript files. |
| Development and preview | Playwright 1.61.1 drove local Chromium at a 375 px viewport with page JavaScript disabled. All four routes returned HTTP 200 and exposed the expected document language, direction, and computed CSS direction. Language switching and keyboard focus passed. |
| Redirects | Chromium followed the root HTML refresh to `/ar/` in development and preview. The emitted `_redirects` file contained `/ /ar/ 301`. Cloudflare's deployed HTTP response was outside this local validation. |
| Translation fallback | An isolated Turkish test build replaced one message with whitespace and removed another. Both rendered the Arabic text and element attributes `lang="ar" dir="rtl"` inside an LTR Turkish document. |
| SEO | With `SITE_URL=https://ikram.example`, all four locale pages emitted a self-canonical, four alternate language URLs, Arabic `x-default`, and `noindex`. A build without `SITE_URL` omitted canonical and hreflang links. |
| Git ignore | Dependencies, build output, Astro metadata, local cache files, environment files, logs, and browser reports matched the ignore rules. The npm lockfile was eligible for tracking. |
| Git initialization and commit | Initialized the local repository on `main`. The workspace denied creation of `.git/index.lock` during staging. The initial commit is pending write access to Git metadata. |

The workspace blocked live npm registry calls with `EACCES`. Registry verification used cached artifacts, and browser checks used the installed Playwright library with an available local Chromium executable because the separate `@playwright/cli` was unavailable. npm lists the optional `@img/sharp-wasm32@0.35.6` package as extraneous on this Windows installation. The clean install and static build both passed.

## Phase 01 skill inventory

The audit found 51 skill definitions in the user, shared-agent, and plugin-cache directories. The session skill catalog lists the definitions available for use. Project roles for relevant skills are listed in [AGENTS.md](../AGENTS.md#installed-skills).

| Directory | Skill definitions |
| --- | --- |
| Codex and system | `create-statusline`, `frontend-skill`, `imagegen`, `openai-docs`, `playwright`, `review-agent`, `skill-creator`, `skill-installer`, `ui-ux-pro-max` |
| Shared agents | `accessibility`, `best-practices`, `core-web-vitals`, `design-taste-frontend`, `find-skills`, `frontend-design`, `impeccable`, `performance`, `seo`, `web-design-guidelines`, `web-quality-audit` |
| Plugin workflows | Pages `maintain-space`, `manage-schedules`, `organize-space`, `write-page`. Sites `sites`, `sites-remix`. Work Pets `create-pet`, `pets`, `update-pet`. Also `plugin-management` and `visualize`. |
| Artifact templates | `artifact-template-` prefix followed by `analytics-dashboard`, `business-review`, `design-report`, `experiment-analysis`, `financial-budget`, `investment-committee-memo`, `legal-memorandum`, `market-trends-report`, `minimal-letterhead`, `operating-calendar`, `operating-review`, `project-kickoff`, `project-tracker`, `sales-pipeline`, `simple-dark-mode`, `simple-light-mode`, `strategy-memorandum`, `system-design`, `team-alignment`, `three-statement-forecast`. |
