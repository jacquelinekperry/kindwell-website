import Layout, { CtaBand } from '../components/Layout.jsx';
import { PILLARS } from './Home.jsx';

const PLAIN = [
  ['Paid media management', 'Running your ads and growth campaigns'],
  ['SEO and local SEO', 'Getting found when people search for what you do'],
  ['Reputation management', 'Getting more great reviews and handling the rest'],
  ['AI optimization (GEO)', 'Showing up when people ask AI for a recommendation'],
  ['Attribution', 'Knowing which marketing brings in customers'],
];

const DETAIL = {
  paid: [
    'You own your ad accounts and data, always',
    'Channel mix and budget plan built from your goal, market and margins',
    'Account builds, restructures and launches',
    'Ongoing bid, budget and creative management',
    'Monthly reporting on calls, booked jobs and revenue',
    'Guidance on landing pages and call tracking',
  ],
  local: [
    'Google Business Profile setup, cleanup and ongoing posts',
    'Local Services Ads profile and verification',
    'Review generation and responses in your voice',
    'Consistent name, address and phone across listings',
    'Service page and website recommendations',
  ],
  web: [
    'New sites and redesigns built for speed and mobile',
    'Moves from WordPress, Wix or Squarespace that keep your existing search rankings',
    'Service, condition and location pages written around real searches',
    'Clear calls to call, book or request a quote on every page',
    'Hosting, updates and new pages as your business grows',
  ],
  brand: [
    'A clear point of view that sets you apart locally',
    'Content that answers the questions customers actually ask',
    'Checks on how AI tools describe and recommend you',
    'Organic social and search content plans',
  ],
};

export default function Services() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Strategy and execution, scoped to what you actually need.</h1>
          <p className="lead muted">
            There is no fixed package. We recommend a mix based on your goal, your market and your budget,
            and you can engage us for a single channel or the whole program.
          </p>
        </div>
      </section>

      {PILLARS.map((p, idx) => (
        <section key={p.n} className={`section${idx % 2 === 0 ? ' section--white' : ''}`}>
          <div className="container split" style={{ alignItems: 'start' }}>
            <div>
              <span className="card__num">{p.n}</span>
              <h2>{p.name}</h2>
              <span className="card__goal">{p.goal}</span>
              <p className="lead muted">{p.body}</p>
            </div>
            <div className="card">
              <h3>What's included</h3>
              <ul className="list-check">
                {DETAIL[p.key].map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="muted" style={{ fontSize: 15, marginTop: 16 }}>
                {p.key === 'paid' ? 'Channels' : 'Includes'}: {p.items.join(', ')}
              </p>
            </div>
          </div>
        </section>
      ))}

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Why AI visibility matters</span>
            <h2>"Who should I call?" is now a question people ask AI.</h2>
          </div>
          <div>
            <p className="lead muted">
              The businesses that get recommended tend to have a clear point of view, consistent details
              across every profile, strong reviews, and content that answers real customer questions.
            </p>
            <p className="muted">
              We treat this as a long-term strategy that builds on your local foundation, not a one-time fix.
            </p>
          </div>
        </div>
      </section>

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
