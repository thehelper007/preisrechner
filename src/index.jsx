import { h, render } from 'preact';
import { App } from './App.jsx';
import styles from './styles/widget.css?inline';

(function () {
  const script = document.currentScript;
  const config = {
    container: script?.dataset?.container || null,
    apiEndpoint: script?.dataset?.apiEndpoint || null,
  };

  const host = document.createElement('div');
  host.setAttribute('id', 'sg-calculator-host');
  const shadow = host.attachShadow({ mode: 'open' });

  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  shadow.appendChild(styleEl);

  const appRoot = document.createElement('div');
  shadow.appendChild(appRoot);

  render(h(App, { config }), appRoot);

  const target = config.container
    ? document.querySelector(config.container)
    : script?.parentElement || document.body;
  target.appendChild(host);
})();
