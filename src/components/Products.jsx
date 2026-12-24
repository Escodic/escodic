const SITE = 'https://www.aliflaameem.org/';
const TAGS = ['Prayer times', 'Hijri calendar', 'Tasbeeh', 'Lectures'];

const APP_SCREENS = [
  ['app-language.webp', 'Choose language'],
  ['app-home.webp', 'Home'],
  ['app-prayer.webp', 'Prayer times'],
  ['app-qibla.webp', 'Qibla direction'],
  ['app-calendar.webp', 'Hijri calendar'],
];

const SV_TAGS = ['Bite-sized lessons', 'Pronunciation', 'Real-life phrases', 'Works offline'];

const SV_SCREENS = [
  ['welcome.webp', 'Welcome'],
  ['home.webp', 'Home'],
  ['learn.webp', 'Learning path'],
  ['lesson.webp', 'Lesson'],
  ['word.webp', 'New word'],
  ['cafe.webp', 'At the café'],
];

const SL_TAGS = ['Settling-in checklist', 'Ask Sweden', 'Document help', 'Deadlines'];

const SL_SCREENS = [
  ['home.webp', 'Home'],
  ['checklist.webp', 'Checklist'],
  ['ask.webp', 'Ask Sweden'],
  ['documents.webp', 'Documents'],
  ['explore.webp', 'Explore'],
  ['nearby.webp', 'Nearby help'],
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
              <img src="screenshots/aliflaameem.webp" alt="Aliflaameem home page" loading="lazy" />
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

        <div className="product reveal">
          <div className="app-head">
            <h3>SvenskaVagen</h3>
            <span className="soon">Coming soon</span>
          </div>
          <p>
            A Swedish learning app that makes Swedish fun, one small step at a time. Lessons of about 5–10 minutes,
            a clear learning path, pronunciation guides for every new word and phrases you will actually use in
            Sweden. No account needed, and it works offline. Coming soon to Google Play.
          </p>
          <div className="tags">
            {SV_TAGS.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="phones six">
            {SV_SCREENS.map(([img, caption]) => (
              <figure key={img}>
                <div className="phone">
                  <img src={`screenshots/svenskavagen/${img}`} alt={`SvenskaVagen: ${caption}`} loading="lazy" />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="product reveal">
          <div className="app-head">
            <h3>SwedenLifeOS</h3>
            <span className="soon">Coming soon</span>
          </div>
          <p>
            Your guide to settling in Sweden. A personal checklist for your situation, plain-English help with Swedish
            letters, answers about everyday life from official sources, deadline reminders and nearby help, in English
            and Swedish. Coming soon to Google Play.
          </p>
          <div className="tags">
            {SL_TAGS.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="phones six">
            {SL_SCREENS.map(([img, caption]) => (
              <figure key={img}>
                <div className="phone">
                  <img src={`screenshots/swedenlifeos/${img}`} alt={`SwedenLifeOS: ${caption}`} loading="lazy" />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
