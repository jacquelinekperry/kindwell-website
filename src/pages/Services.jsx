import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { SERVICES, servicePath } from '../services.js';
import { INDUSTRIES, industryPath } from '../industries.js';
import { PATHS } from '../site.js';

const PLAIN = [
  ['Paid media management', 'Running your ads and growth campaigns'],
  ['SEO and local SEO', 'Getting found when people search for what you do'],
  ['Reputation management', 'Getting more great reviews and handling the rest'],
  ['AI optimization (GEO)', 'Showing up when people ask AI for a recommendation'],
  ['Attribution', 'Knowing which marketing brings in customers'],
];

function HelpCard({ s }) {
  return (
    <div className="card">
      <h3>How we can help</h3>
      <ul className="list-check">
        {s.help.map((d) => <li key={d}>{d}</li>)}
      </ul>
      {s.channels && <p className="muted" style={{ fontSize: 15, marginTop: 16 }}>{s.channels}</p>}
      <p className="muted" style={{ fontSize: 14, marginTop: 12, marginBottom: 0 }}>
        Every engagement is customized. We recommend only what fits your goals.
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Strategy and execution, scoped to what you actually need.</h1>
          <p className="lead muted">
            We give you honest recommendations and flexible, scalable services, so you only pay for what
            moves your business forward. Work with us on a single channel or the whole program.
          </p>
        </div>
      </section>

      {SERVICES.map((s, idx) => (
        <section key={s.slug} className={`section${idx % 2 === 0 ? ' section--white' : ''}`}>
          <div className="container split" style={{ alignItems: 'start' }}>
            <div>
              <span className="card__num">{s.n}</span>
              <h2>{s.name}</h2>
              <span className="card__goal">{s.goal}</span>
              <p className="lead muted">{s.body}</p>
              <Link to={servicePath(s.slug)} className="btn btn--ghost btn--sm">More about {s.name.toLowerCase()}</Link>
            </div>
            <HelpCard s={s} />
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Plain language</span>
            <h2>No jargon. Here's what we mean.</h2>
          </div>
          <table className="compare">
            <thead>
              <tr><th>Agencies say</th><th>We say</th></tr>
            </thead>
            <tbody>
              {PLAIN.map(([a, b]) => (
                <tr key={a}><td className="muted">{a}</td><td>{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}

export function ServicePage({ slug }) {
  const s = SERVICES.find((x) => x.slug === slug);
  const others = SERVICES.filter((x) => x.slug !== slug);
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">
            <Link to={PATHS.Services} style={{ textDecoration: 'none' }}>Services</Link> / {s.name}
          </span>
          <h1>{s.headline}</h1>
          <p className="lead muted">{s.intro}</p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free audit</Link>
            <Link to={PATHS['How We Work']} className="btn btn--ghost">Pricing and how we work</Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="card__goal">{s.goal}</span>
            <h2>What we do</h2>
            <p className="lead muted">{s.body}</p>
          </div>
          <HelpCard s={s} />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Kindwell</span>
            <h2>Honest {s.name.toLowerCase()}, done right.</h2>
          </div>
          <div className="grid grid--3">
            {s.why.map(([h, b]) => (
              <div className="card" key={h}>
                <h3>{h}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Industries</span>
            <h2>Who we do this for</h2>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} to={industryPath(i.slug)} className="goal" style={{ textDecoration: 'none' }}>{i.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>{s.name} FAQ</h2>
          </div>
          <div className="faq">
            {s.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Other services</span>
            <h2>Pair it with</h2>
          </div>
          <div className="grid grid--3">
            {others.map((o) => (
              <Link key={o.slug} to={servicePath(o.slug)} className="card card--link">
                <h3>{o.name}</h3>
                <p className="muted">{o.goal}</p>
                <span className="card__more">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
