import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';
import { findRoute } from './routes.jsx';

export default function App({ path = '/' }) {
  useReveal();
  const route = findRoute(path);
  return (
    <>
      <Nav />
      {route.render()}
      <Footer />
    </>
  );
}
