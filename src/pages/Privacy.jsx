import PageHeader from '../components/PageHeader.jsx';
import { EMAIL } from '../config.js';

const UPDATED = '25 December 2026';

export default function Privacy() {
  return (
    <>
      <PageHeader crumbs={[['Privacy policy']]} label="// privacy" title="Privacy policy" intro={`Last updated: ${UPDATED}`} />
      <main>
        <section>
          <div className="wrap"><div className="prose">
            <p>
              This policy explains what personal data Escodic collects when you visit escodic.com or contact us, why
              we collect it, and what rights you have under the EU General Data Protection Regulation (GDPR).
            </p>

            <h2>Who is responsible for your data</h2>
            <p>
              Escodic, Stockholm, Sweden, is the data controller. For anything about your personal data, email us at{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>

            <h2>What we collect and why</h2>
            <h3>When you contact us</h3>
            <p>
              When you send the contact form or email us, we receive your name, your email address and your message.
              We use this only to reply to you and to discuss and deliver a project you ask us about. The legal basis
              is taking steps at your request before entering into a contract (GDPR Article 6(1)(b)) and our
              legitimate interest in answering enquiries (Article 6(1)(f)).
            </p>
            <h3>When you visit the website</h3>
            <p>
              We do not use cookies, analytics or advertising trackers, and we do not build profiles of visitors. Like
              every website, the services below receive your IP address and basic browser information when your
              browser loads the site. This is needed to show the site to you securely (legitimate interest, Article
              6(1)(f)).
            </p>

            <h2>Services we use</h2>
            <ul>
              <li><strong>GitHub Pages</strong> (GitHub, Inc.) hosts the website and may keep technical server logs, including IP addresses, for security.</li>
              <li><strong>Google Fonts</strong> (Google) serves the fonts used on the site. Your browser sends your IP address to Google when it loads them.</li>
              <li><strong>Web3Forms</strong> delivers messages sent through the contact form to our inbox.</li>
              <li><strong>Zoho Mail</strong> (Zoho Corporation) hosts our email, where your message is stored.</li>
            </ul>
            <p>
              Some of these providers may process data outside the EU/EEA. Where they do, the transfer relies on
              safeguards such as the EU–US Data Privacy Framework or the European Commission's standard contractual
              clauses. We never sell your personal data or share it for marketing.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep messages for as long as needed to handle your enquiry and any project that follows, and to meet
              legal requirements such as Swedish bookkeeping rules if you become a client. Enquiries that don't lead
              to a project are deleted within 24 months.
            </p>

            <h2>Your rights</h2>
            <p>Under the GDPR you have the right to:</p>
            <ul>
              <li>get a copy of the personal data we hold about you;</li>
              <li>have incorrect data corrected;</li>
              <li>have your data deleted;</li>
              <li>restrict or object to how we use your data;</li>
              <li>receive your data in a portable format.</li>
            </ul>
            <p>
              To use any of these rights, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If you think we handle your
              data incorrectly, you can also complain to the Swedish Authority for Privacy Protection
              (Integritetsskyddsmyndigheten, IMY) at{' '}
              <a href="https://www.imy.se/en/" target="_blank" rel="noopener">imy.se</a>.
            </p>

            <h2>Changes to this policy</h2>
            <p>If we change this policy, we will update it on this page and change the date at the top.</p>
          </div>
          </div>
        </section>
      </main>
    </>
  );
}
