import { useState } from 'react';
import { EMAIL, BOOKING_URL } from '../config.js';

// Web3Forms access key (https://web3forms.com). It is safe to keep in the page:
// it can only send messages to the inbox it was created for.
// While it is empty, the form falls back to opening the visitor's email app.
const WEB3FORMS_KEY = '';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const openEmailApp = () => {
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_KEY) return openEmailApp();

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Project inquiry from ${form.name}`,
          from_name: 'Escodic website',
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: e.target.botcheck.checked,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="alt contact">
      <div className="wrap reveal">
        <span className="label">// let's talk</span>
        <h2>Have an idea? Let's build it.</h2>
        <p>Tell us about your project and we'll get back to you within 1–2 business days.</p>
        <div className="cta">
          <a href={`mailto:${EMAIL}`} className="btn btn-p">{EMAIL}</a>
          {BOOKING_URL && (
            <a href={BOOKING_URL} className="btn btn-o" target="_blank" rel="noopener">Book a free 30-min call</a>
          )}
        </div>
        <form onSubmit={onSubmit}>
          {/* Hidden from people; spam bots tick it and get rejected. */}
          <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" />
          <input type="text" placeholder="Your name" required value={form.name} onChange={update('name')} />
          <input type="email" placeholder="Your email" required value={form.email} onChange={update('email')} />
          <textarea placeholder="Tell us about your project" required value={form.message} onChange={update('message')} />
          <button className="btn btn-p" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="privacy-note">
            We only use your details to reply to you. See our <a href="/privacy/">privacy policy</a>.
          </p>
          {status === 'sent' && (
            <p className="form-msg ok" role="status">Thanks! Your message has been sent. We'll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="form-msg err" role="alert">
              Something went wrong. Please try again or email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
