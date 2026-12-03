# Ikram for Catering Company website

Build and maintain a premium, multilingual corporate website for شركة إكرام لخدمات الإعاشة in Makkah, Saudi Arabia. Arabic is the default language, with English, Turkish, and Indonesian as first-class locales. Work inside the authorized phase and preserve existing files and supplied assets.

## Technical conventions

- Use Astro static output, strict TypeScript, npm, Tailwind CSS through its Vite plugin, native CSS, and Astro-compatible Lucide icons. Keep presentation, localized JSON, configuration, and route logic in their respective folders.
- Build for static Cloudflare hosting. Prefer plain HTML, links, and CSS. Add client JavaScript only where an approved interaction requires it. Keep secrets, credentials, and local environment files outside Git and out of public or build output.
- Use semantic headings, landmarks, controls, and reusable Astro components. Consolidate patterns as they emerge. Check TypeScript, Astro, and the production build before closing an implementation phase.

## Installed skills

| Skill | When to apply |
| --- | --- |
| `design-taste-frontend` | Anti-slop rules, authentic service photography and future visual finish checks |
| `frontend-skill` | Full-bleed composition, one editorial job per section and restrained motion |
| `frontend-design` | Original art direction, Arabic-first typography and evidence-led visual language |
| `impeccable` | Visual authority, visitor goals, option trade-offs and the decision brief |
| `ui-ux-pro-max` | Regional layout, RTL limits, responsive disclosure, control states and touch guidance |
| `accessibility` | WCAG 2.2 AA, keyboard and assistive technology acceptance |
| `web-design-guidelines` | Focus, semantics, localization and interaction review against the bundled interface guidelines |
| `performance` | Image and font budgets, loading strategy and repeatable lab validation |
| `core-web-vitals` | Field thresholds and diagnostic follow-up |
| `seo` | Localized metadata, crawlability, canonicals, and hreflang |
| `playwright` | Rendered reference inspection and future responsive, RTL, keyboard and navigation checks |
| `best-practices` and `web-quality-audit` | Cross-discipline engineering and prelaunch audits |
| `imagegen` | Approved original raster imagery when the brief calls for it |

Read applicable skill instructions before using a skill. Get approval before installing any additional skill.

Apply the project brief and approved assets before generic defaults from a skill. Phase 02 uses skills for research and planning. Apply implementation recipes and browser finish gates after visual implementation is authorized.

## Phase workflow and approvals

1. Establish and verify the static multilingual foundation. Phase 01 includes technical placeholders and planning documents only.
2. After Phase 01 approval, propose visual direction, brand and design system decisions, and navigation behavior. Use [Catrion's Arabic site](https://www.catrion.com/ar) as the primary reference and create an original Ikram design.
3. Implement the approved global header, language switching and navigation. The Phase 03 header is approved.
4. Implement and review the hero carousel and overlay-to-solid header behavior. Phase 04 is approved.
5. Await the detailed Phase 05 brief for About Ikram. From Phase 05 onward, design, implement, visually review, and obtain approval for one section at a time in the approved homepage order. [Project plan](docs/PROJECT_PLAN.md#approved-homepage-sequence)
6. Review content, accessibility, mobile behavior, performance, and SEO across all languages. Obtain approval before publishing.

Get explicit approval before moving to each next phase, adopting colors or fonts, publishing, or adding React, Vue, a backend, database, or CMS. Preserve existing assets and obtain approval before destructive operations.

## Language and direction

- Maintain `/ar/`, `/en/`, `/tr/`, and `/id/`. Keep the root redirect to Arabic static-compatible. Set document `lang` and `dir`. Prefer CSS logical properties and test both display and keyboard order.
- Put UI strings in the dictionaries under `src/content/`. Keep Arabic complete for fallback and mark the language and direction of any fallback text. Confirm all production translations before launch.
- Link to the equivalent page when switching languages. Use self-canonicals and reciprocal hreflang with an Arabic `x-default` on published pages with equivalents.
- Arabic navigation places the logo at the far right, navigation links toward the left, and the globe language switcher at the far left. Mirror those positions for LTR and use an accessible language switcher name in each locale.
- Follow the approved navigation plan for homepage anchors, sticky offsets, and active states as sections are implemented. Keep Careers on its dedicated localized route. [Navigation plan](docs/ARCHITECTURE.md#phase-05-onward-homepage-and-navigation)

## Design, accessibility, and performance

- Avoid decorative emojis, generic AI-generated layouts, neon gradients, unnecessary glassmorphism, excessive rounded cards, repetitive card grids, unnecessary animation, generic marketing copy, and unapproved colors or fonts.
- Start at mobile widths and verify readable sizing, usable targets, visible focus, keyboard access, sufficient contrast, RTL order, and reduced-motion behavior. Target WCAG 2.2 AA.
- Serve appropriately sized imagery, reserve media dimensions to prevent layout shifts, and keep JavaScript minimal. Review Core Web Vitals during visual implementation and before launch.

## Content and assets

- Preserve the official logo without modification. Keep originals intact and store licensed, approved assets in the relevant folders. Record their source and usage rights.
- Treat section copy as temporary until the company content team approves it. Verify statistics, certifications, projects, partners, and contact details with the company. Leave unconfirmed claims and details out of public pages.
- Follow the approved [brand guidelines](docs/BRAND_GUIDELINES.md) and [design system](docs/DESIGN_SYSTEM.md). Use the [image guide](docs/IMAGE_GUIDE.md) to prepare authentic Ikram photography.
- Review the [reference evidence](docs/REFERENCE_ANALYSIS.md), [approved art direction](docs/ART_DIRECTION.md) and [design rules](docs/DESIGN_RULES.md) before seeking approval for each new visual surface.
