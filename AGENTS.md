# Repository Guidelines

## Project Structure & Module Organization

- `src/` contains the Vue 3 application. Page-level components live in `src/components/`, shared composition logic in `src/composables/`, and normalized data access in `src/services/`.
- `public/` contains files copied directly into the static build: legacy scripts under `public/js/`, runtime JSON under `public/data/`, and product imagery under `public/assets/`.
- `css/style.css` is the global responsive stylesheet imported by the Vite entry point.
- `scripts/` contains data conversion, minification, validation, and maintenance utilities.
- `product_data.json` is the source for BOM data. Generated artifacts include `public/js/data/peidan.js` and `public/data/bom-catalog.json`. Its upstream is the public ID-BOM reference site; `scripts/sync-id-bom.js` rewrites it in place (26-column camera rows / 10-column accessory rows, `相机`/`配件` labels, `CAM/` and `ACC/` prefixes).
- `dist/` is generated output and should not be edited manually.

## Build, Test, and Development Commands

```bash
npm install            # Install dependencies
npm run dev            # Start the Vite development server
npm run build          # Create the production build in dist/
npm run preview        # Preview the production build locally
npm run test:data      # Validate BOM and runtime data bridges
npm run data:runtime   # Rebuild normalized runtime JSON
npm run data:convert   # Rebuild BOM source and catalog
npm run minify:js      # Regenerate legacy .min.js files
node scripts/sync-id-bom.js  # Pull the latest ID BOM rows from the ID-BOM reference site
```

Run `npm run build` and the relevant data command before submitting changes. For broader legacy checks, use `node scripts/test-stress.js`.

## Coding Style & Naming Conventions

Use two-space indentation in Vue, JavaScript, JSON, and CSS. Follow existing Vue Single-File Component patterns and prefer descriptive camelCase variables, PascalCase component names (`PageBom.vue`), and kebab-case asset names. No formatter or linter is enforced, so match nearby code. Do not edit generated `.min.js` or runtime JSON by hand; update the source and rerun its generator.

## Testing Guidelines

Data tests are Node-based scripts in `scripts/`, named `test-*.mjs` or `test-*.js`. Add focused assertions when changing data schemas, converters, or repositories. Verify responsive UI changes in both desktop and mobile widths, and include a production build check.

## Commit & Pull Request Guidelines

Recent history uses concise Conventional Commit-style subjects such as `feat:`, `fix:`, and `data:`. Keep each commit scoped to one change. Pull requests should explain the user-visible impact, list validation commands, link related issues, and include screenshots for layout or interaction changes. Call out regenerated data files explicitly.

## Security & Configuration Tips

The site is deployed as static files. Never commit credentials, private endpoints, or local environment files. Preserve `vite.config.js` relative-path behavior so GitHub Pages subpath deployments continue to work.
