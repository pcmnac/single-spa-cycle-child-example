/** @jsx html */
import xs from 'xstream';
import { html } from 'snabbdom-jsx';

// The Cycle `main` function: no sources are needed, it only sends a virtual DOM tree to the DOM driver.
export default function App() {
  const vtree$ = xs.of(
    <div style={{ marginTop: '100px' }}>
      <p>My Awesome Cycle.js child app built with JSX</p>
    </div>,
  );

  return { DOM: vtree$ };
}
