# AGENTS.md

Example single-spa child application built with Cycle.js. It renders one JSX paragraph and uses `@pcmnac/single-spa-cycle`
to export the `bootstrap`, `mount` and `unmount` lifecycles. The package is `private`: a demo, not a library.

## Layout

- `src/root.component.jsx`: the Cycle `main` function.
- `src/index.js`: wires `@cycle/run`, the DOM driver and the plugin; exports the lifecycles.
- `src/standalone.js`, `index.html`: standalone runner used by `npm run dev`.
- `vite.config.js`: library build (`dist/cycle-child-example.js`, one ES module) and Vitest setup (jsdom).
- `test/app.test.js`: Vitest tests.
- `.github/workflows/`: `ci.yml` (check, audit, dependency review) and `codeql.yml`.
- `docs/adr/`: decision records.

## Commands

- `npm ci`: install (npm, `package-lock.json`).
- `npm run check`: lint, format check, tests and `vite build`. This is what CI runs.
- `npm run lint`, `npm run format` (writes), `npm run format:check`, `npm test`, `npm run build`.
- `npm run dev` is a long-running Vite server; start it only when asked and stop it.

## Conventions

- Every dependency is an exact version. `.npmrc`: `save-exact`, `ignore-scripts`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- Node >= 22 (`engines`); `packageManager` pins npm.
- `@pcmnac/single-spa-cycle` is pinned to the published version from npm, not a local path.
- GitHub Actions are pinned by commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits use the `⬆️` prefix; `eslint` and `@eslint/js` are grouped.
- The lifecycles are exported as arrays of functions, as single-spa allows; the bundle is ES module format.

## Do not

- Do not add `^`/`~` ranges, loosen `.npmrc`, or switch package manager.
- Do not remove `private: true` or publish this package.
- Do not commit `dist/` or secrets.
- Do not push to `main`; open a PR.
