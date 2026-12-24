import { useState } from 'react';

const EMAIL = 'info@escodic.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  // Opens the visitor's email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="alt contact">
      <div className="wrap reveal">
        <span className="label">// let's talk</span>
        <h2>Have an idea? Let's build it.</h2>
        <p>Tell us about your project and we'll get back to you within 1–2 business days.</p>
        <a href={`mailto:${EMAIL}`} className="btn btn-p">{EMAIL}</a>
        <form onSubmit={onSubmit}>
          <input type="text" placeholder="Your name" required value={form.name} onChange={update('name')} />
          <input type="email" placeholder="Your email" required value={form.email} onChange={update('email')} />
          <textarea placeholder="Tell us about your project" required value={form.message} onChange={update('message')} />
          <button className="btn btn-p" type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}
