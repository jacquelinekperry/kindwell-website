import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { PATHS } from '../site.js';

const STEPS = [
  {
    name: 'Growth audit',
    body: 'A review of your ads, website, Google Business Profile, reviews and AI visibility, with a plain-language list of what to fix first.',
    price: 'Free',
    note: 'No obligation',
  },
  {
    name: 'Strategy sprint',
    body: 'A 30 to 60 day engagement that sets your goals, channel mix and budget, and gives you a roadmap your team can run with.',
    price: 'Flat fee',
    note: 'Scoped up front',
  },
  {
    name: 'Fractional growth lead',
    body: 'Ongoing strategic leadership. We direct your in-house team or other vendors, own the plan, and report monthly.',
    price: 'Monthly retainer',
    note: 'Month to month after first term',
  },
  {
    name: 'Full management',
    body: 'We run your channels day to day: builds, budgets, creative testing and reporting tied to booked jobs and revenue.',
    price: '8% of ad spend',
    note: 'With a monthly minimum',
  },
];

export const FAQS = [
  [
    'How is this different from hiring an agency?',
    'You work directly with a senior consultant who has run marketing from the client side. There is no account manager in the middle, no junior team doing the work, and no long-term contract.',
  ],
  [
    'What does the 8% fee cover?',
    'For full management, our fee is 8% of monthly ad spend with a monthly minimum. Typical agencies charge 10 to 12%. Some clients prefer a fee tied to revenue instead, and we can set that up.',
  ],
  [
    'Do you take a cut of my ad spend?',
    'No. You pay the ad platforms directly from your own accounts. You own the accounts and the data, always.',
  ],
  [
    'How long is the commitment?',
    'Ongoing engagements start with a 3 to 6 month term, long enough to show results, then go month to month. If something is not working, we fix it together.',
  ],
  [
    'Can you work alongside my current team or agency?',
    'Yes. The fractional growth lead engagement is built for that. We can set strategy and direct the people already doing the work.',
  ],
  [
    'What happens in the free audit?',
    'We review your public footprint and, with your permission, your ad accounts. You get a short written summary with findings and priorities, and a call to walk through it.',
  ],
];

export default function HowWeWork() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">How we work</span>
          <h1>Start small. Grow into it when it's working.</h1>
          <p className="lead muted">
            Four ways to engage, from a free look at your marketing to a fully managed program. Most clients
            begin with the audit and move up from there.
          </p>
        </div>
      </section>

      <section className="section section--white" style={{ paddingTop: 64 }}>
        <div className="container ladder">
          {STEPS.map((s, i) => (
            <div className="step" key={s.name}>
              <div className="step__n">{i + 1}</div>
              <div>
                <h3>{s.name}</h3>
                <p className="muted">{s.body}</p>
              </div>
              <div className="step__price">
                {s.price}
                <small>{s.note}</small>
              </div>
            </div>
          ))}
          <p style={{ marginTop: 16 }}>
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Start with a free audit</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Pricing principles</span>
            <h2>Fair fees, clear terms.</h2>
          </div>
          <div className="grid grid--2">
            <div className="card">
              <h3>Lower than big agencies</h3>
              <p className="muted">8% of ad spend versus the typical 10 to 12%, with a monthly minimum so smaller accounts still get full attention.</p>
            </div>
            <div className="card">
              <h3>Tied to results where we can</h3>
              <p className="muted">For the right fit, a lower base fee plus a performance tier on booked jobs or revenue.</p>
            </div>
            <div className="card">
              <h3>Short first term</h3>
              <p className="muted">3 to 6 months to prove it out, then month to month. No long-term lock-ins.</p>
            </div>
            <div className="card">
              <h3>Your accounts, your data</h3>
              <p className="muted">Ad spend goes straight from you to the platforms, never through us.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Frequently asked</h2>
          </div>
          <div className="faq">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
