import Logo from './Logo.jsx';
import { InstagramIcon, LinkedInIcon } from './Icons.jsx';
import { INSTAGRAM, LINKEDIN } from '../config.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <code>// Escape Ordinary. Build Extraordinary.</code>
        <div className="foot-right">
          <a href={INSTAGRAM} target="_blank" rel="noopener" className="social" aria-label="Escodic on Instagram" title="Instagram">
            <InstagramIcon />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener" className="social" aria-label="Escodic on LinkedIn" title="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="/privacy/" className="foot-link">Privacy</a>
          <span>© {new Date().getFullYear()} Escodic</span>
        </div>
      </div>
    </footer>
  );
}
