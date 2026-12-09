// Runs the child application on its own (`npm run dev`), without a single-spa root config:
// it calls the lifecycle functions in the order single-spa would.
import { bootstrap, mount } from './index.js';

for (const lifecycle of [bootstrap, mount]) {
  for (const fn of lifecycle) {
    await fn();
  }
}
