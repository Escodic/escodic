import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

const LINKS = [
  ['/#services', 'Services'],
  ['/#products', 'Products'],
  ['/#process', 'Process'],
  ['/#about', 'About'],
  ['/#team', 'Team'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="wrap">
        <Logo />
        <div className={`links${open ? ' open' : ''}`}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
          <a href="/#contact" className="btn btn-p" onClick={close}>Start a project</a>
        </div>
        <button className="menu" aria-label="Open menu" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
    </nav>
  );
}
