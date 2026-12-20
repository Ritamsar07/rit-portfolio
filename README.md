# rit-portfolio

Portfolio of Ritam Sarkar: web design and development, SEO, AEO and GEO.

```bash
pnpm install
pnpm dev
```

Environment variables are listed in `.env.example`.

## Checks

Run `pnpm lint` and `pnpm typecheck` before building.

For browser checks, install Chromium once with `pnpm exec playwright-core install chromium --only-shell` or set `CHROMIUM_PATH` to an existing Chromium executable. With the site running, use `pnpm smoke` for localhost on port 3000 or pass a URL such as `pnpm smoke http://127.0.0.1:3181`.
