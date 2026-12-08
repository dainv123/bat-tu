# Bát Tự

Static Vietnamese **Bát tự** (BaZi / Tứ trụ) app: birth datetime → tứ trụ, thập thần cơ bản, đại vận.

- Engine: [`shunshi-bazi-core@0.2.0`](https://www.npmjs.com/package/shunshi-bazi-core) (browser ESM via jsDelivr)
- UI: Vietnamese; toggles for 子时 sect and true solar time
- Deploy: Cloudflare Workers static assets (`wrangler.toml` → `[assets] directory = "."`)

## Preview

```bash
npm install
npm run preview   # http://localhost:4173
```

Or open `index.html` via any static server. Chart calc loads the pinned CDN ESM build.

## Smoke / goldens

```bash
npm install
npm run smoke
```

Fixtures: `tests/fixtures.json` (18 cases). See `docs/accuracy.md` for self-derived flags vs README cross-check.

## Deploy

```bash
npx wrangler deploy --dry-run   # must pass
npm run deploy                  # production
```

Workers Builds: deploy command `npx wrangler deploy` (or `npm run deploy`), production branch `main`.

## Stack layout

```
index.html
css/tokens.css
css/app.css
js/app.js
js/labels.js
assets/
_headers
.assetsignore
wrangler.toml
package.json
scripts/smoke.mjs
tests/fixtures.json
docs/accuracy.md
```
