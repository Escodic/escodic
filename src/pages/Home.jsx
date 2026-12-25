import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Products from '../components/Products.jsx';
import Process from '../components/Process.jsx';
import About from '../components/About.jsx';
import Team from '../components/Team.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Services />
        <Products />
        <Process />
        <About />
        <Team />
        <Contact />
      </main>
    </>
  );
}
