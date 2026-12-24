const SITE = 'https://www.aliflaameem.org/';
const TAGS = ['Prayer times', 'Hijri calendar', 'Tasbeeh', 'Lectures'];

const APP_SCREENS = [
  ['app-language.png', 'Choose language'],
  ['app-home.png', 'Home'],
  ['app-prayer.png', 'Prayer times'],
  ['app-qibla.png', 'Qibla direction'],
  ['app-calendar.png', 'Hijri calendar'],
];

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
            times, a Hijri calendar and a digital tasbeeh.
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

          <div className="app">
            <div className="app-head">
              <h4>Aliflaameem mobile app</h4>
              <span className="soon">Coming soon</span>
            </div>
            <p>
              Prayer times with reminders, Qibla direction, a Hijri calendar and a digital tasbeeh, in English,
              Urdu and Arabic. Coming soon to Google Play.
            </p>
            <div className="phones">
              {APP_SCREENS.map(([img, caption]) => (
                <figure key={img}>
                  <div className="phone">
                    <img src={`screenshots/${img}`} alt={`Aliflaameem app: ${caption}`} loading="lazy" />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
