import PageHeader from '../components/PageHeader.jsx';
import Process from '../components/Process.jsx';
import Cta from '../components/Cta.jsx';
import { SERVICES } from '../data/services.jsx';
import { PRODUCTS, productPath } from '../data/products.js';

export default function ServicePage({ service }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  return (
    <>
      <PageHeader crumbs={[['Services', '/#services'], [service.title]]} label="// services" title={service.h1} intro={service.intro}>
        <div className="cta left">
          <a href="/#contact" className="btn btn-p">Start a project</a>
        </div>
      </PageHeader>
      <main>
        <section>
          <div className="wrap">
            <div className="reveal">
              <span className="label">// what we build</span>
              <h2>What we can build for you</h2>
            </div>
            <div className="features">
              {service.builds.map(([title, text]) => (
                <div className="feature reveal" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="reveal tech">
              <h3>Technologies we use</h3>
              <div className="tags">
                {service.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        </section>
        <Process />
        <section>
          <div className="wrap">
            <div className="reveal">
              <span className="label">// our work</span>
              <h2>Products we've built</h2>
            </div>
            <div className="mini-grid">
              {PRODUCTS.map((p) => (
                <a className="mini reveal" href={productPath(p)} key={p.slug}>
                  <h3>
                    {p.name} {p.status === 'soon' && <span className="soon">Coming soon</span>}
                  </h3>
                  <p>{p.tags.join(' · ')}</p>
                  <span className="more">Learn more →</span>
                </a>
              ))}
            </div>
            <div className="reveal other">
              <h3>Other services</h3>
              <div className="other-links">
                {others.map((s) => (
                  <a key={s.slug} href={`/services/${s.slug}/`}>{s.h1} →</a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Cta />
      </main>
    </>
  );
}
