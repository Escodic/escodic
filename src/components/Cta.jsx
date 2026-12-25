import { BOOKING_URL } from '../config.js';

// "Let's talk" block at the bottom of inner pages.
export default function Cta({ title = 'Have a project in mind?', text = "Tell us about it and we'll get back to you within 1–2 business days." }) {
  return (
    <section className="cta-block alt">
      <div className="wrap reveal">
        <span className="label">// let's talk</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta">
          <a href="/#contact" className="btn btn-p">Start a project</a>
          {BOOKING_URL && (
            <a href={BOOKING_URL} className="btn btn-o" target="_blank" rel="noopener">Book a free 30-min call</a>
          )}
        </div>
      </div>
    </section>
  );
}
