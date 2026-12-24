const STEPS = [
  ['Discover', 'We learn your goals, users, and constraints before writing a line of code.'],
  ['Design', 'We plan the solution and shape an experience your users will love.'],
  ['Build', 'We develop in short cycles and share progress with you regularly.'],
  ['Launch & Support', 'We ship it, then keep it running smoothly as you grow.'],
];

export default function Process() {
  return (
    <section id="process" className="alt">
      <div className="wrap">
        <div className="reveal">
          <span className="label">// how we work</span>
          <h2>From idea to launch</h2>
        </div>
        <div className="steps">
          {STEPS.map(([title, text]) => (
            <div className="step reveal" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
