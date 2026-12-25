import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { ROUTES, NOT_FOUND } from './routes.jsx';

export function render(path) {
  return renderToString(<App path={path} />);
}
