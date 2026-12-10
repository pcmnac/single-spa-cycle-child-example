# 0002. Vite library build emitting an ES module

- Status: Accepted
- Date: 2026-12-09

## Context

The app was bundled with webpack 3, Babel 6 and ts-loader into an AMD module (there was no TypeScript in the repo).
Those tools no longer install or run on current Node.

## Decision

- Replace them with Vite 8 in library mode: `dist/cycle-child-example.js`, one ES module with a source map, all dependencies
  bundled. It exports `bootstrap`, `mount` and `unmount`, each an array of functions as before.
- JSX uses the classic runtime (`snabbdom-jsx`); the component lives in `src/root.component.jsx`.
- `npm run dev` serves `index.html`, which loads `src/standalone.js` and runs the lifecycles like single-spa would.
- Tests use Vitest in jsdom: the root component, container creation and reuse, lifecycle exports, and mount, unmount, mount again.
- The package is `private` (it is not on npm).

## Consequences

- A root config that loads SystemJS or AMD needs `build.lib.formats` changed in `vite.config.js`.
- The bundle is self-contained, so it does not share dependencies with other applications.
