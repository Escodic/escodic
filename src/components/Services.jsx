const SERVICES = [
  {
    title: 'Custom Software',
    text: 'Tools shaped around how your team actually works, so you spend less time on workarounds.',
    icon: (<><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>),
  },
  {
    title: 'Web Applications',
    text: 'Fast, responsive web apps, from customer portals to internal dashboards.',
    icon: (<><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></>),
  },
  {
    title: 'Mobile Apps',
    text: 'iOS and Android apps with smooth, intuitive design people keep on their phones.',
    icon: (<><rect x="6" y="2" width="12" height="20" rx="2" /><line x1="11" y1="18" x2="13" y2="18" /></>),
  },
  {
    title: 'Cloud & Integrations',
    text: 'Connect your tools, automate repetitive work, and scale without the headaches.',
    icon: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  },
];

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
            <div className="card reveal" key={s.title}>
              <div className="icon"><svg viewBox="0 0 24 24">{s.icon}</svg></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
