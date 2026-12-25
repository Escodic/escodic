import { SERVICES } from '../data/services.jsx';

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="reveal">
          <span className="label">// what we do</span>
          <h2>Software that moves your<br />business forward</h2>
        </div>
        <div className="grid">
          {SERVICES.map((s) => (
            <a className="card reveal" key={s.slug} href={`/services/${s.slug}/`}>
              <div className="icon"><svg viewBox="0 0 24 24">{s.icon}</svg></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="more">Learn more →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
