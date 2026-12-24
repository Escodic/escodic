const REASONS = [
  ['Clean code, built to last', "Software that's easy to maintain and extend."],
  ['Clear communication', 'Regular updates, honest timelines, no jargon.'],
  ['Partners, not vendors', 'We care about your results, not just the delivery.'],
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap two">
        <div className="reveal">
          <span className="label">// why escodic</span>
          <h2>Built different, on purpose</h2>
          <p>Too many businesses settle for software that's clunky, slow, or almost right. We exist to change that.</p>
          <p className="based">Based in Stockholm, Sweden, we work with clients all over the world.</p>
          <div className="why">
            {REASONS.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="code reveal">
          <div className="bar"><i /><i /><i /></div>
          <pre>
<span className="m">// escodic.js</span>{'\n'}
<span className="k">const</span> project = {'{'}{'\n'}
{'  '}idea: <span className="s">"yours"</span>,{'\n'}
{'  '}code: <span className="s">"clean"</span>,{'\n'}
{'  '}result: <span className="s">"extraordinary"</span>{'\n'}
{'}'};{'\n'}
{'\n'}
<span className="k">function</span> <span className="f">escapeOrdinary</span>(project) {'{'}{'\n'}
{'  '}<span className="k">return</span> <span className="f">build</span>(project){'\n'}
{'    '}.<span className="f">test</span>(){'\n'}
{'    '}.<span className="f">launch</span>();{'\n'}
{'}'}
          </pre>
        </div>
      </div>
    </section>
  );
}
