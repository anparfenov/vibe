# Preact site

From the workspace root, run `pnpm dev:preact` or `pnpm build:preact`. See the [workspace guide](../../README.md) for installation and tests.

- `src/App/App.tsx` defines the site shell and wouter-preact routes.
- `src/pages` contains page components that set titles with `usePageTitle`.
- `src/components/FloatingWindow` contains the window controls, pointer handling, and tested geometry functions.
- `src/i18n/i18n.tsx` provides translations from [shared locales](../shared/locales/).

Open the info window with the arrow button in the header. Drag the title to move it or an edge to resize it. With the keyboard, tab to the title or an edge and use the arrow keys. Hold Shift for one-pixel steps. Escape closes the window and returns focus to the opener.
