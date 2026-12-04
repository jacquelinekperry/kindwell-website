import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { PATHS } from '../site.js';
import { IndustryCards } from './Industries.jsx';

export const PILLARS = [
  {
    n: '01',
    key: 'paid',
    name: 'Paid media growth',
    goal: 'More leads and revenue, faster',
    body: 'A media strategy built for your business, with campaigns aimed at leads or revenue, whichever matters most to you. You own your ad accounts and your data, always.',
    items: ['Google Search and Local Services Ads', 'Meta (Facebook and Instagram)', 'Yelp, Angi and lead partners', 'Reporting tied to leads and revenue'],
  },
  {
    n: '02',
    key: 'brand',
    name: 'Brand and AI search',
    goal: 'Get recommended',
    body: 'More people now ask ChatGPT, Gemini and Google AI who to hire. We build the brand story and content that gets your business named in those answers.',
    items: ['Brand positioning and story', 'Content strategy', 'AI search visibility', 'Organic social'],
  },
  {
    n: '03',
    key: 'web',
    name: 'Website management',
    goal: 'Turn visits into customers',
    body: 'Fast, search-friendly websites built around the services you sell and the areas you serve, so your ads and search traffic have somewhere strong to land.',
    items: ['New builds and redesigns', 'Moves off WordPress or Wix', 'Service and location pages', 'Ongoing updates'],
  },
  {
    n: '04',
    key: 'local',
    name: 'Local search and reviews',
    goal: 'Get found and chosen nearby',
    body: 'The basics that turn nearby searches into calls: a complete Google Business Profile, a steady flow of reviews and accurate listings everywhere.',
    items: ['Google Business Profile', 'Reviews and responses', 'Listings and local search', 'Google Maps visibility'],
  },
];

const FIXES = [
  ['Reporting you can actually read.', 'We keep tracking and reporting simple, so you always know what your money is doing.'],
  ['Every dollar tied to your goals.', 'Spend is measured against leads, revenue or growth. Not vanity metrics.'],
  ['No long-term contracts.', 'Terms that work for you. You stay because it is working.'],
  ['No over-prescribing.', 'Fractional and flexible. Pick the services you need and skip the ones you don’t.'],
  ['Everything working together.', 'Your ads, website, reviews and AI search presence should tell one story. We connect them.'],
];

const COMMITMENTS = [
  ['Honest recommendations', 'We only recommend what fits your goals and budget right now. If you don’t need it, we will tell you. Sometimes that means spending less.', true],
  ['No hand-offs', 'You work with senior marketers directly. No hand-offs to junior staff or analysts, just high-quality work.'],
  ['Lower fees', 'We work within your budget and charge less than big agencies, because we don’t carry their overhead.'],
  ['A short client list', 'We keep the roster small on purpose, so every account gets real time and attention.'],
  ['We add to your team', 'We don’t replace your in-house people. We give them more support and help them look good.'],
  ['No long lock-ins', 'A short first term, then month to month. You stay because it’s working.'],
];

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Results-driven growth marketing</span>
          <h1>An honest marketing partner in your corner.</h1>
          <p className="lead muted">
            Kindwell is a growth marketing and consulting agency. We build a strategy around your goals, do
            the work, and tie every dollar to the results you care about. And we always tell you what you
            actually need.
          </p>
          <div className="btn-row">
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free audit</Link>
            <Link to={PATHS['How We Work']} className="btn btn--ghost">See how we work</Link>
          </div>
          <div className="hero__proof">
            <span><strong>No long-term</strong> contracts</span>
            <span><strong>Former CMO</strong> with 10+ years of experience</span>
            <span><strong>Billion-dollar brands</strong> and small businesses</span>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">The problem</span>
            <h2>Most businesses can't tell what their marketing is actually doing.</h2>
            <p className="muted">
              Customers now find businesses through AI answers, Google, reviews and ads. Most businesses aren’t
              set up to show up in all of them. Here’s how we fix that.
            </p>
          </div>
          <ul className="list-check fixes">
            {FIXES.map(([b, t]) => (
              <li key={b}><strong>{b}</strong> {t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where every engagement starts</span>
            <h2>What do you want your marketing to do for you?</h2>
            <p className="lead muted">
              We customize everything around your answer. It sets the plan, the channels and the budget, and
              holding steady is a perfectly good answer. Hire us for the full program or just the pieces you
              need.
            </p>
          </div>
          <div className="goals">
            <span className="goal">More leads</span>
            <span className="goal">More revenue</span>
            <span className="goal">More brand awareness</span>
            <span className="goal">Sustain what's working</span>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Four ways we help you grow</h2>
            <p className="lead muted">Choose one or combine them. Each one maps to a business goal.</p>
          </div>
          <div className="grid grid--2">
            {PILLARS.map((p) => (
              <article className="card" key={p.n}>
                <span className="card__num">{p.n}</span>
                <h3>{p.name}</h3>
                <span className="card__goal">{p.goal}</span>
                <p className="muted">{p.body}</p>
                <ul className="list-check" style={{ fontSize: 15 }}>
                  {p.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <Link to={PATHS.Services} className="btn btn--ghost btn--sm">Explore services</Link>
          </p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our commitments</span>
            <h2>The marketing partner we wanted to hire when we were in-house.</h2>
          </div>
          <div className="grid grid--3">
            {COMMITMENTS.map(([h, b, featured]) => (
              <div className={`card${featured ? ' card--featured' : ''}`} key={h}>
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
            <span className="eyebrow">Who we work with</span>
            <h2>From small local businesses to growing companies.</h2>
            <p className="lead muted">
              Whether you run one location or many, you get the same honest advice and hands-on work.
            </p>
          </div>
          <IndustryCards />
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div className="founder">
            <img src="/assets/jacqueline-perry.jpg" alt="Jacqueline Perry, founder of Kindwell Marketing" width="800" height="1000" loading="lazy" />
            <blockquote className="quote">
              "Every business deserves marketing help it can trust. That's why I started Kindwell."
            </blockquote>
          </div>
          <div>
            <span className="eyebrow">About the founder</span>
            <p>
              Jacqueline Perry has led marketing at billion-dollar companies and helped family-run small
              businesses grow. She started Kindwell to give more businesses access to honest, ethical
              marketing support from people who care about getting it right.
            </p>
            <Link to={PATHS.About} className="btn btn--ghost btn--sm">Read the story</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
