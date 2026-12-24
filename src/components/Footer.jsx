import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <code>// Escape Ordinary. Build Extraordinary.</code>
        <span>
          <a href="https://www.instagram.com/escodics/" target="_blank" rel="noopener" className="social">Instagram</a>
          {' · '}© {new Date().getFullYear()} Escodic
        </span>
      </div>
    </footer>
  );
}
