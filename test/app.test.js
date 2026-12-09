import { afterEach, describe, expect, it, vi } from 'vitest';
import rootComponent from '../src/root.component.jsx';

const first = (stream$) =>
  new Promise((resolve, reject) =>
    stream$.take(1).addListener({ next: resolve, error: reject }),
  );

afterEach(() => {
  vi.resetModules();
  document.body.innerHTML = '';
});

describe('root component', () => {
  it('sends a single virtual DOM tree to the DOM driver', async () => {
    const vnode = await first(rootComponent().DOM);
    expect(vnode.sel).toBe('div');
    expect(vnode.children[0].sel).toBe('p');
    expect(vnode.children[0].children[0].text).toBe(
      'My Awesome Cycle.js child app built with JSX',
    );
  });
});

describe('single-spa lifecycles', () => {
  const load = async () => {
    const entry = await import('../src/index.js');
    const call = async (name) => {
      for (const fn of entry[name]) await fn();
    };
    return { entry, call };
  };

  it('exports bootstrap, mount and unmount as arrays of functions', async () => {
    const { entry } = await load();
    for (const name of ['bootstrap', 'mount', 'unmount']) {
      expect(Array.isArray(entry[name])).toBe(true);
      expect(entry[name].every((fn) => typeof fn === 'function')).toBe(true);
    }
  });

  it('creates the container when the page has none', async () => {
    const { entry } = await load();
    expect(document.getElementById(entry.CONTAINER_ID)).not.toBeNull();
  });

  it('reuses an existing container', async () => {
    document.body.innerHTML = '<div id="app3" class="given"></div>';
    await load();
    expect(document.querySelectorAll('#app3')).toHaveLength(1);
    expect(document.querySelector('#app3').className).toContain('given');
  });

  it('renders on mount and can be mounted again after an unmount', async () => {
    const { call } = await load();
    await call('bootstrap');
    await call('mount');
    expect(document.body.textContent).toContain(
      'My Awesome Cycle.js child app built with JSX',
    );
    await call('unmount');
    await call('mount');
    expect(document.body.textContent).toContain(
      'My Awesome Cycle.js child app built with JSX',
    );
    await call('unmount');
  });
});
