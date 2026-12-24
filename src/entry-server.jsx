import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time to write the page's HTML into dist/index.html,
// so search engines and link previews see the full content.
export function render() {
  return renderToString(<App />);
}
