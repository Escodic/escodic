import { useEffect, useState } from 'react';
import { BOOKING_URL } from '../config.js';

const PARTS = [
  { text: '// Escape Ordinary. ', className: '' },
  { text: 'Build Extraordinary.', className: 'c' },
];
const TOTAL = PARTS.reduce((n, p) => n + p.text.length, 0);

export default function Hero() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= TOTAL) return;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 600 : 55);
    return () => clearTimeout(t);
  }, [count]);

  let left = count;
  const typed = PARTS.map((p, i) => {
    const shown = p.text.slice(0, Math.max(0, left));
    left -= p.text.length;
    return shown ? <span key={i} className={p.className}>{shown}</span> : null;
  });

  return (
    <header className="hero">
      <div className="glow" />
      <div className="wrap">
        <h1 className="biglogo">
          <span className="key" aria-hidden="true"><span>ESC</span></span>
          <b aria-hidden="true">odic</b>
          <span className="sr-only">Escodic: custom software, web and mobile app development</span>
        </h1>
        <div className="slogan" aria-label="Escape Ordinary. Build Extraordinary.">
          <span>{typed}</span>
          <span className="cursor" />
        </div>
        <p className="sub">
          We design and build software that's fast, reliable, and made to fit your business, not the other way around.
        </p>
        <div className="cta">
          <a href="#contact" className="btn btn-p">Start a project</a>
          {BOOKING_URL ? (
            <a href={BOOKING_URL} className="btn btn-o" target="_blank" rel="noopener">Book a free call</a>
          ) : (
            <a href="#services" className="btn btn-o">What we do</a>
          )}
        </div>
      </div>
    </header>
  );
}
