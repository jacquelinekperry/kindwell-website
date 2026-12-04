import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { INDUSTRIES, industryPath } from '../industries.js';
import { PATHS } from '../site.js';

const OTHER_BUSINESSES = [
  'Pest control',
  'Landscaping and pools',
  'Auto services',
  'Senior living',
  'Real estate',
  'Fitness studios',
  'Salons and spas',
  'Restaurants',
  'Professional services',
  'E-commerce brands',
  'Nonprofits',
  'Franchises',
];

export function IndustryCards({ exclude }) {
  return (
    <div className={`grid ${exclude ? 'grid--3' : 'grid--4'}`}>
      {INDUSTRIES.filter((i) => i.slug !== exclude).map((i) => (
        <Link key={i.slug} to={industryPath(i.slug)} className="card card--link">
          <h3>{i.name}</h3>
          <p className="muted">{i.short}</p>
          <span className="card__more">Learn more</span>
        </Link>
      ))}
    </div>
  );
}

export function IndustriesHub() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">Industries</span>
          <h1>Growth marketing for businesses ready for the next level.</h1>
          <p className="lead muted">
            Every business is different, and knowing how to optimize for each industry is at the core of what
            we do. A home emergency, a new patient visit and brand awareness for a new local business each need
            their own plan. These are the industries we know best.
          </p>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <IndustryCards />
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">And many more</span>
            <h2>Other businesses we work with</h2>
            <p className="muted">
              Don’t see your industry? If your business grows by bringing in new customers, we can likely help.
              The free audit is the easiest way to find out.
            </p>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {OTHER_BUSINESSES.map((b) => <span key={b} className="goal">{b}</span>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </Layout>
  );
}

export function IndustryPage({ slug }) {
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">
            <Link to={PATHS.Industries} style={{ textDecoration: 'none' }}>Industries</Link> / {ind.name}
          </span>
          <h1>{ind.headline}</h1>
          <p className="lead muted">{ind.intro}</p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free audit</Link>
          </div>
          <div className="goals" style={{ marginTop: 40 }}>
            {ind.who.map((w) => <span key={w} className="goal">{w}</span>)}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">What we hear</span>
            <h2>What we hear from owners</h2>
          </div>
          <ul className="list-check">
            {ind.challenges.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      {ind.stats && (
        <section className="section section--dark">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Track record</span>
              <h2>What we've done in {ind.name.toLowerCase()}</h2>
              <p className="lead muted">{ind.trackIntro}</p>
            </div>
            <div className="stat-band">
              {ind.stats.map(([n, l]) => (
                <div key={l}>
                  <strong>{n}</strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
            {ind.brands?.length > 0 && (
              <div className="brand-strip">
                <span>Experience includes</span>
                {ind.brands.map((b) => <strong key={b}>{b}</strong>)}
              </div>
            )}
            <div className="grid grid--3" style={{ marginTop: 48 }}>
              {ind.wins.map(([h, b]) => (
                <div className="card" key={h}>
                  <h3>{h}</h3>
                  <p className="muted">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where we focus</span>
            <h2>Our focus in {ind.name.toLowerCase()}</h2>
          </div>
          <div className="grid grid--2">
            {ind.focus.map(([h, b]) => (
              <div className="card" key={h}>
                <h3>{h}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div>
            <span className="eyebrow">Relevant experience</span>
            <p className="quote" style={{ fontSize: '1.3rem' }}>{ind.proof}</p>
          </div>
          <div>
            <p className="muted">
              Every engagement is led by our founder, with no hand-offs to junior staff. We start with what you
              want marketing to do for you and build the plan from there.
            </p>
            <Link to={PATHS.About} className="btn btn--ghost btn--sm">About our experience</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Other industries</span>
            <h2>We also work with</h2>
          </div>
          <IndustryCards exclude={slug} />
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
