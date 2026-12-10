# single-spa-cycle-child-example

An example [single-spa](https://single-spa.js.org/) child application built with [Cycle.js](https://cycle.js.org/). It
renders one JSX paragraph (with `snabbdom-jsx`) and uses
[@pcmnac/single-spa-cycle](https://github.com/pcmnac/single-spa-cycle) to expose the `bootstrap`, `mount` and `unmount`
lifecycles that single-spa needs. The package is `private`: it is a demo, not a library.

## Requirements

Node.js >= 22.

## Install

```sh
npm ci
```

## Run it standalone

```sh
npm run dev
```

Vite serves `index.html`, which loads `src/standalone.js`; that file calls `bootstrap` and `mount` the way single-spa
would and renders the app into a `<div id="app3">` (created when the page has none).

## Use it as a single-spa child application

```sh
npm run build
```

`vite build` writes `dist/cycle-child-example.js`, one self-contained ES module (dependencies bundled, with a source map)
whose exports are the lifecycles: `bootstrap`, `mount` and `unmount`, each an array of functions as single-spa allows.
Serve that file and register it in your root config, for example with native modules and an import map:

```javascript
import { registerApplication, start } from 'single-spa';

registerApplication({
  name: 'cycle-child-example',
  app: () => import('http://localhost:8080/cycle-child-example.js'),
  activeWhen: '/cycle',
});
start();
```

(Any server and any loader that can load an ES module works; the URL above is only an example. Loaders that need the
SystemJS format would need `build.lib.formats` changed in `vite.config.js`.)

## Scripts

| Script                          | What it does                                                       |
| ------------------------------- | ------------------------------------------------------------------ |
| `npm run dev`                   | Vite dev server for the standalone page (stop it when done).       |
| `npm run build`                 | Bundles the child application into `dist/`.                        |
| `npm test`                      | Vitest in jsdom: the root component and the single-spa lifecycles. |
| `npm run lint` / `format:check` | ESLint 9 (flat config) and Prettier.                               |
| `npm run check`                 | lint, format check, test and build (what CI runs).                 |

## Layout

- `src/root.component.jsx`: the Cycle `main` function (sends a virtual DOM tree to the DOM driver).
- `src/index.js`: wires `@cycle/run`, the DOM driver and the plugin; exports the lifecycles.
- `src/standalone.js` + `index.html`: standalone runner. `vite.config.js`: library build and test setup.
- Key decision: the webpack 3/Babel 6 AMD bundle was replaced by a Vite library build that emits an ES module.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `dependencies`/`devDependencies` entry is exact. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (notes for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
