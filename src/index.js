import run from '@cycle/run';
import { makeDOMDriver } from '@cycle/dom';
import singleSpaCycle from '@pcmnac/single-spa-cycle';
import rootComponent from './root.component.jsx';

// The id of the element the app renders into; it is created when missing (single-spa does not provide one).
export const CONTAINER_ID = 'app3';

const cycleLifecycles = singleSpaCycle({
  run,
  rootComponent,
  drivers: { DOM: makeDOMDriver(domElement()) },
});

// single-spa accepts a function or an array of functions for each lifecycle.
export const bootstrap = [cycleLifecycles.bootstrap];
export const mount = [cycleLifecycles.mount];
export const unmount = [cycleLifecycles.unmount];

function domElement() {
  let el = document.getElementById(CONTAINER_ID);
  if (!el) {
    el = document.createElement('div');
    el.id = CONTAINER_ID;
    document.body.appendChild(el);
  }
  return el;
}
