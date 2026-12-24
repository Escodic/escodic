import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Products from './components/Products.jsx';
import Process from './components/Process.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Services />
        <Products />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
