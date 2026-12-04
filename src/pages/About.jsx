import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { PATHS } from '../site.js';

const ROLES = [
  {
    role: 'Chief Marketing Officer',
    org: 'Private equity-backed home services platform',
    summary:
      'Led marketing for a nine-brand platform across HVAC, plumbing, electrical and water treatment, reporting to the CEO and the board.',
    points: [
      'Built the marketing department from scratch in about 14 months and hired the full team across performance, brand and creative, lifecycle and SEO, and marketing operations',
      'Consolidated more than 12 outside agencies into a leaner in-house model with clear ownership by channel',
      'Ran Google Search, Local Services Ads, Meta, Yelp and lead partner programs across every brand',
      'Delivered board-level marketing reporting tied to calls, booked jobs and revenue',
      'Led a company rebrand, manufacturer co-op programs and pro sports sponsorships',
      'Built lifecycle programs for reengagement, remarketing and customer retention',
    ],
  },
  {
    role: 'Performance Marketing',
    org: 'Uber',
    summary: 'Worked on consumer app growth at global scale.',
    points: [
      'Managed app install campaigns focused on acquiring new users efficiently',
      'Ran incrementality and iROAS testing to separate spend that created new customers from spend that only took credit for them',
    ],
  },
  {
    role: 'Co-owner',
    org: 'Local chiropractic practice, San Diego',
    summary: 'Helped acquire a neighborhood practice and runs its marketing hands-on.',
    points: [
      'Rebuilt the website from WordPress to a fast modern site, keeping every existing search ranking URL',
      'Added search-friendly condition and treatment pages',
      'Runs the Google Business Profile, local search and review program',
      'Handles the business side too, from billing transitions to vendor decisions',
    ],
  },
];

export default function About() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container split about-hero">
          <div>
          <span className="eyebrow">About</span>
          <h1>I've been the client. That's why Kindwell works the way it does.</h1>
          <p className="lead muted">
            I'm Jacqueline Perry, founder and principal consultant at Kindwell. For more than 10 years I've
            led marketing in-house, at billion-dollar companies and at small businesses, and I spent a lot
            of that time hiring and managing agencies.
          </p>
          <p className="muted">Based in San Diego's South Bay.</p>
          </div>
          <img
            className="headshot"
            src="/assets/jacqueline-perry.jpg"
            alt="Jacqueline Perry, founder and principal consultant at Kindwell Marketing"
            width="800"
            height="1000"
          />
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Why I started Kindwell</span>
            <h2>The consulting partner I always wanted to hire.</h2>
          </div>
          <div>
            <p>
              On the client side, I kept seeing the same pattern. Long contracts. Accounts quietly handed to
              junior staff after the pitch. Monthly reports full of clicks and impressions that never tied back
              to revenue.
            </p>
            <p>
              Kindwell is my answer to that. I work directly with every client, keep the roster small, and only
              recommend spend that fits your goals right now. Engagements run on short terms because I'd rather
              earn the work each month than lock you in.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Experience</span>
            <h2>Where my experience comes from</h2>
          </div>
          <div className="ladder">
            {ROLES.map((r) => (
              <article className="card role" key={r.org}>
                <div>
                  <h3>{r.role}</h3>
                  <p className="role__org">{r.org}</p>
                </div>
                <div>
                  <p>{r.summary}</p>
                  <ul className="list-check" style={{ fontSize: 15 }}>
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What that means for you</span>
            <h2>Senior judgment on every account.</h2>
          </div>
          <div className="grid grid--2">
            <div className="card">
              <h3>I know where agency money gets wasted</h3>
              <p className="muted">I've audited and cut agency scopes myself, so I can spot spend that isn't pulling its weight quickly.</p>
            </div>
            <div className="card">
              <h3>I report the way owners think</h3>
              <p className="muted">Calls, booked jobs, new patients, signed cases and revenue. Clicks only matter if they lead there.</p>
            </div>
            <div className="card">
              <h3>I can lead a team or do the work</h3>
              <p className="muted">I've built departments and I've run campaigns by hand. Your engagement gets whichever you need.</p>
            </div>
            <div className="card">
              <h3>I run a small business too</h3>
              <p className="muted">Owning a practice keeps me honest about budgets, cash flow and what a new customer is really worth.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Areas of expertise</span>
            <h2>Deepest in paid growth and local visibility.</h2>
            <Link to={PATHS.Industries} className="btn btn--ghost btn--sm">Industries I work with</Link>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {[
              'Google Search',
              'Local Services Ads',
              'Meta',
              'Yelp and lead partners',
              'App install campaigns',
              'Incrementality testing',
              'Multi-brand strategy',
              'Google Business Profile',
              'Websites',
              'Reviews',
              'AI search visibility',
              'Team building',
              'Agency management',
              'Board reporting',
              'Sponsorships',
            ].map((t) => <span className="goal" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <CtaBand title="Let's talk about what you want marketing to do." />
    </Layout>
  );
}
