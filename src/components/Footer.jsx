import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <code>// Escape Ordinary. Build Extraordinary.</code>
        <span>© {new Date().getFullYear()} Escodic</span>
      </div>
    </footer>
  );
}
