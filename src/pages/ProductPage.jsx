import PageHeader from '../components/PageHeader.jsx';
import Screens from '../components/Screens.jsx';
import Cta from '../components/Cta.jsx';

export default function ProductPage({ product: p }) {
  const live = p.status === 'live';
  return (
    <>
      <PageHeader
        crumbs={[['Products', '/#products'], [p.name]]}
        label={live ? '// case study' : '// coming soon'}
        title={p.name}
        intro={p.summary}
      >
        <div className="tags">
          {p.tags.map((t) => <span key={t}>{t}</span>)}
          {!live && <span className="soon">Coming soon</span>}
        </div>
        {p.website && (
          <div className="cta left">
            <a href={p.website} className="btn btn-p" target="_blank" rel="noopener">Visit {p.name}</a>
          </div>
        )}
      </PageHeader>
      <main>
        {live ? (
          <>
            <section>
              <div className="wrap">
                <figure className="shot reveal">
                  <a href={p.website} target="_blank" rel="noopener">
                    <img src={p.hero.src} alt={p.hero.alt} loading="lazy" />
                  </a>
                </figure>
                <div className="case reveal">
                  <span className="label">// the goal</span>
                  <h2>One place for learning and everyday tools</h2>
                  <p>{p.goal}</p>
                </div>
                <div className="reveal">
                  <span className="label">// what we built</span>
                  <h2>What we built</h2>
                </div>
                <div className="features">
                  {p.built.map(([title, text]) => (
                    <div className="feature reveal" key={title}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            {p.app && (
              <section className="alt">
                <div className="wrap reveal">
                  <div className="app-head">
                    <h2>{p.app.title}</h2>
                    <span className="soon">Coming soon</span>
                  </div>
                  <p className="case-text">{p.app.text}</p>
                  <Screens dir={p.app.dir} screens={p.app.screens} app={p.name} />
                </div>
              </section>
            )}
            <section>
              <div className="wrap case reveal">
                <span className="label">// the result</span>
                <h2>The result</h2>
                <p>{p.result}</p>
              </div>
            </section>
          </>
        ) : (
          <section>
            <div className="wrap">
              <div className="reveal">
                <Screens dir={p.dir} screens={p.screens} app={p.name} />
              </div>
              <div className="reveal" style={{ marginTop: 70 }}>
                <span className="label">// features</span>
                <h2>What {p.name} does</h2>
              </div>
              <div className="features">
                {p.features.map(([title, text]) => (
                  <div className="feature reveal" key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        <Cta title="Want an app like this?" text="We design and build web and mobile products from idea to launch. Tell us about yours." />
      </main>
    </>
  );
}
