import Screens from './Screens.jsx';
import { PRODUCTS, productPath } from '../data/products.js';

export default function Products() {
  return (
    <section id="products">
      <div className="wrap">
        <div className="reveal">
          <span className="label">// our products</span>
          <h2>Products</h2>
        </div>
        {PRODUCTS.map((p) => (
          <div className="product reveal" key={p.slug}>
            <div className="app-head">
              <h3>{p.name}</h3>
              {p.status === 'soon' && <span className="soon">Coming soon</span>}
            </div>
            <p>{p.summary}</p>
            <div className="tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            {p.status === 'live' ? (
              <>
                <figure className="shot">
                  <a href={p.website} target="_blank" rel="noopener">
                    <img src={p.hero.src} alt={p.hero.alt} loading="lazy" />
                  </a>
                </figure>
                <div className="cta left">
                  <a href={p.website} className="btn btn-p" target="_blank" rel="noopener">Visit {p.name}</a>
                  <a href={productPath(p)} className="btn btn-o">Read the case study</a>
                </div>
                {p.app && (
                  <div className="app">
                    <div className="app-head">
                      <h4>{p.app.title}</h4>
                      <span className="soon">Coming soon</span>
                    </div>
                    <p>{p.app.text}</p>
                    <Screens dir={p.app.dir} screens={p.app.screens} app={`${p.name} app`} />
                  </div>
                )}
              </>
            ) : (
              <>
                <Screens dir={p.dir} screens={p.screens} app={p.name} />
                <a href={productPath(p)} className="more-link">More about {p.name} →</a>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
