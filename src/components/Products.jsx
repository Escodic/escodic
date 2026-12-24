const SITE = 'https://www.aliflaameem.org/';
const TAGS = ['Prayer times', 'Hijri calendar', 'Tasbeeh', 'Lectures'];

export default function Products() {
  return (
    <section id="products">
      <div className="wrap">
        <div className="reveal">
          <span className="label">// our products</span>
          <h2>Products</h2>
        </div>
        <div className="product reveal">
          <h3>Aliflaameem</h3>
          <p>
            An Islamic knowledge platform with Quran, Hadees, Seerat, Fiqh and Islamic history lectures, plus prayer
            times, a Hijri calendar and a digital tasbeeh. A mobile app is coming soon to Google Play.
          </p>
          <div className="tags">
            {TAGS.map((t) => <span key={t}>{t}</span>)}
          </div>
          <figure className="shot">
            <a href={SITE} target="_blank" rel="noopener">
              <img src="screenshots/aliflaameem.png" alt="Aliflaameem home page" loading="lazy" />
            </a>
          </figure>
          <a href={SITE} className="btn btn-p" target="_blank" rel="noopener">Visit Aliflaameem</a>
        </div>
      </div>
    </section>
  );
}
