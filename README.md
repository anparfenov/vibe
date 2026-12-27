# My Site

Two implementations of Andrey Parfenov’s personal site share English and Russian content, CSS Modules, and PWA assets. Both include Home, CV, and a 404 page. The Preact app also has a movable info window.

## Getting started

Use Node.js 24 LTS and pnpm 10.13.1. See `package.json` for the supported Node.js versions.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed for each app. To run a single app, use `pnpm dev:preact` or `pnpm dev:vue`.

## Workspace commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start both Vite dev servers |
| `pnpm build` | Type-check and build both apps into their respective `dist` directories |
| `pnpm build:preact` or `pnpm build:vue` | Build one app |
| `pnpm preview` | Serve both production builds locally |
| `pnpm lint` | Check lint rules, import order, and formatting across the workspace |
| `pnpm lint:fix` | Apply safe Biome fixes |
| `pnpm format` | Format the workspace |
| `pnpm format:check` | Check formatting without writing |
| `pnpm typecheck` | Type-check both apps and browser tests |
| `pnpm test` | Run Vitest unit tests |
| `pnpm test:e2e` | Test both production builds with Playwright |

## Browser tests

```sh
pnpm exec playwright install chromium
pnpm build
pnpm test:e2e
```

Playwright starts its own preview servers on ports 4173 and 4174. Stop any existing previews on those ports first. To use an installed Google Chrome instead of downloading Chromium, run `PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e` on macOS or Linux.

## Project structure

- [Preact](packages/my-site-preact/) uses wouter-preact and Preact hooks.
- [Vue](packages/my-site-vue/) uses Vue 3 and Vue Router.
- [Shared resources](packages/shared/) include the locale factory, styles, Vite PWA configuration, and public icons. Add shared static assets to `packages/shared/public`.

Deploy one app’s `dist` directory at the origin root. Configure the host to serve `index.html` for client-side routes on direct visits. Production builds register an auto-updating service worker on HTTPS or localhost. Set `VITE_ENABLE_SW=false` at build time to skip registration.

## License

This project is personal and proprietary unless otherwise specified.
