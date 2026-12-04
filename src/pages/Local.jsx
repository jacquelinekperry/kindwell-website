import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { CITIES, LOCAL_BASE, LOCAL_FAQS, cityPath } from '../local.js';
import { INDUSTRIES, industryPath } from '../industries.js';
import { PATHS } from '../site.js';

const REGIONS = ['South Bay', 'Central', 'East County', 'North County'];

function AreaLinks({ exclude }) {
  return (
    <div className="grid grid--4">
      {REGIONS.map((r) => {
        const list = CITIES.filter((c) => c.region === r && c.slug !== exclude);
        if (!list.length) return null;
        return (
          <div key={r}>
            <h3 style={{ fontSize: '1.05rem' }}>{r}</h3>
            <ul className="link-list">
              {list.map((c) => (
                <li key={c.slug}>
                  <Link to={cityPath(c.slug)}>Marketing in {c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

const LOCAL_SERVICES = [
  ['Google Business Profile', 'Setup, cleanup, categories, photos and weekly posts so you show up in the map results for nearby searches.'],
  ['Reviews', 'A simple routine to earn more reviews and reply to every one in a real, human voice.'],
  ['Websites and local pages', 'A fast website with service and neighborhood pages that match how San Diego customers search.'],
  ['Listings', 'Consistent name, address, phone and hours across Google, Apple Maps, Yelp, Bing and directories.'],
  ['Local Services Ads', 'Google Guaranteed and Google Screened profiles that put you at the top of local searches, paid per lead.'],
  ['AI visibility', 'Making sure ChatGPT, Gemini and Google AI describe and recommend your business correctly.'],
];

export function LocalHub() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">Local marketing · San Diego</span>
          <h1>A San Diego marketing agency built for local growth.</h1>
          <p className="lead muted">
            Kindwell is a San Diego growth consulting and marketing practice based in the South Bay. We help
            local businesses get found on Google Maps, earn more reviews, and turn nearby searches into calls,
            bookings and visits.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free local visibility audit</Link>
            <a href="#areas" className="btn btn--ghost">Areas we serve</a>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Why local matters</span>
            <h2>Your next customer is searching within a few miles of you.</h2>
          </div>
          <div>
            <p className="lead muted">
              When someone in Chula Vista or Escondido searches for a plumber, a chiropractor or a lawyer, Google
              shows the map first. The businesses in those top spots get most of the calls.
            </p>
            <p className="muted">
              Getting there takes a complete profile, steady reviews, accurate listings and a website that
              answers local questions. Most San Diego businesses are missing at least one of those, which is
              usually the fastest place to grow.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Local marketing services</span>
            <h2>What we do for San Diego businesses</h2>
          </div>
          <div className="grid grid--3">
            {LOCAL_SERVICES.map(([h, b]) => (
              <div className="card" key={h}>
                <h3>{h}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Need paid search too? See our <Link to={PATHS.Services}>full services</Link>.
          </p>
        </div>
      </section>

      <section className="section section--white" id="areas">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Areas we serve</span>
            <h2>Local marketing across San Diego County</h2>
            <p className="lead muted">
              We work with businesses throughout the county, with the deepest roots in the South Bay.
            </p>
          </div>
          <AreaLinks />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Industries</span>
            <h2>San Diego businesses we work with</h2>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} to={industryPath(i.slug)} className="goal" style={{ textDecoration: 'none' }}>
                {i.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Local marketing FAQ</h2>
          </div>
          <div className="faq">
            {LOCAL_FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="See how your business shows up in local search."
        body="Our free audit checks your Google Business Profile, reviews, listings and AI visibility against the competitors near you, and lists the first fixes to make."
      />
    </Layout>
  );
}

export function CityPage({ slug }) {
  const c = CITIES.find((x) => x.slug === slug);
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">
            <Link to={LOCAL_BASE} style={{ textDecoration: 'none' }}>San Diego</Link> / {c.name}
          </span>
          <h1>Marketing for {c.name} businesses.</h1>
          <p className="lead muted">{c.intro}</p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free local audit</Link>
          </div>
          <div className="goals" style={{ marginTop: 40 }}>
            {c.areas.map((a) => <span key={a} className="goal">{a}</span>)}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">The {c.name} market</span>
            <h2>What it takes to win local search in {c.name}</h2>
          </div>
          <div>
            <p className="lead muted">{c.market}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Where we'd start</span>
            <h2>Three quick wins for {c.name} businesses</h2>
          </div>
          <div className="card">
            <ul className="list-check">
              {c.tips.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How we help</span>
            <h2>Local marketing and growth consulting in {c.name}</h2>
            <p className="lead muted">
              Every engagement is led by our founder, a former in-house CMO who lives and works in the South Bay.
            </p>
          </div>
          <div className="grid grid--3">
            {LOCAL_SERVICES.slice(0, 3).map(([h, b]) => (
              <div className="card" key={h}>
                <h3>{h}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            Plus Google Search, Local Services Ads and Meta campaigns. <Link to={PATHS.Services}>See all services</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nearby</span>
            <h2>Other areas we serve</h2>
          </div>
          <AreaLinks exclude={slug} />
          <p style={{ marginTop: 24 }}>
            <Link to={LOCAL_BASE}>All San Diego local marketing</Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={`See how your ${c.name} business shows up locally.`}
        body="The free audit compares your Google profile, reviews and listings with nearby competitors and lists the first fixes to make."
      />
    </Layout>
  );
}
