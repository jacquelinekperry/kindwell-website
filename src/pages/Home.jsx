import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { PATHS } from '../site.js';
import { IndustryCards } from './Industries.jsx';
import { CITIES, cityPath } from '../local.js';

export const PILLARS = [
  {
    n: '01',
    name: 'Paid growth',
    goal: 'More leads and revenue, fast',
    body: 'Strategy, launch and ongoing management of your ad campaigns, with reporting tied to booked jobs and revenue instead of clicks.',
    items: ['Google Search', 'Local Services Ads', 'Meta (Facebook and Instagram)', 'Yelp, Angi and lead partners'],
  },
  {
    n: '02',
    name: 'Local visibility',
    goal: 'Get found and chosen nearby',
    body: 'The foundation that turns searches into calls: a complete Google Business Profile, a steady flow of reviews, and a website that answers real questions.',
    items: ['Google Business Profile', 'Reviews and responses', 'Local search and listings', 'Website guidance'],
  },
  {
    n: '03',
    name: 'Brand and AI visibility',
    goal: 'Long-term demand',
    body: 'More people now ask ChatGPT, Gemini and Google AI who to call. We build the point of view and content that gets your business recommended.',
    items: ['Brand story and point of view', 'Content strategy', 'AI search visibility', 'Organic social'],
  },
  {
    n: '04',
    name: 'Websites',
    goal: 'Turn visits into calls',
    body: 'Fast, search-friendly websites built around the services you sell and the areas you serve, so your ads and local search have somewhere strong to land.',
    items: ['New builds and redesigns', 'Moves off WordPress or Wix', 'Service and location pages', 'Ongoing updates'],
  },
];

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">San Diego growth consulting</span>
          <h1>Senior marketing leadership, without the agency baggage.</h1>
          <p className="lead muted">
            Kindwell is a growth consulting practice for home services companies, local practices and
            growing consumer brands. We set the strategy, run the work, and tie every dollar to the goal
            you care about.
          </p>
          <div className="btn-row">
            <Link to={PATHS['Free Audit']} className="btn btn--primary">Get a free growth audit</Link>
            <Link to={PATHS['How We Work']} className="btn btn--ghost">See how we work</Link>
          </div>
          <div className="hero__proof">
            <span><strong>10+ years</strong> leading marketing in-house</span>
            <span><strong>Former CMO</strong> of a nine-brand home services platform</span>
            <span><strong>No 12-month</strong> contracts</span>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div>
            <span className="eyebrow">The problem</span>
            <h2>Most businesses can't tell what their marketing is actually doing.</h2>
          </div>
          <div>
            <ul className="list-check">
              <li>Owners know marketing matters but can't see where the money goes or what it brings back.</li>
              <li>Big agencies sign you to long contracts, then hand your account to junior staff.</li>
              <li>
                Customers now find businesses through Google Business Profiles, Local Services Ads, reviews and
                AI answers. Most small businesses aren't set up to show up in them.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where every engagement starts</span>
            <h2>What do you want marketing to do for you?</h2>
            <p className="lead muted">
              Your answer sets the plan, the channels and the budget. Holding steady is a perfectly good
              answer. Our strength is leading growth: building the strategy, then putting it to work.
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
            <p className="lead muted">Hire us for one area or bring them together. Each one maps to a business goal.</p>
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
            <h2>The consulting partner we wanted to hire when we were in-house.</h2>
          </div>
          <div className="grid grid--2">
            <div className="card">
              <h3>You work with the founder</h3>
              <p className="muted">Jacqueline leads every engagement herself. No hand-offs to junior marketers or analysts.</p>
            </div>
            <div className="card">
              <h3>A short client list</h3>
              <p className="muted">We keep the roster small on purpose, so each account gets real time and attention to detail.</p>
            </div>
            <div className="card">
              <h3>Honest recommendations</h3>
              <p className="muted">We only recommend spend that fits your goals right now. Sometimes that means spending less.</p>
            </div>
            <div className="card">
              <h3>No long lock-ins</h3>
              <p className="muted">A 3 to 6 month first term, then month to month. You stay because it's working.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Industries</span>
            <h2>Built for businesses that grow one customer at a time.</h2>
            <p className="lead muted">
              Our focus is consumer-facing growth: bringing new customers through the door, onto the
              calendar, or into the app.
            </p>
          </div>
          <IndustryCards />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Local marketing</span>
            <h2>A San Diego marketing partner with South Bay roots.</h2>
            <p className="muted">
              We help San Diego businesses show up first on Google Maps, earn more reviews and turn nearby
              searches into calls. From Chula Vista to Escondido.
            </p>
            <Link to={PATHS['Local Marketing']} className="btn btn--primary btn--sm">San Diego local marketing</Link>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {CITIES.map((c) => (
              <Link key={c.slug} to={cityPath(c.slug)} className="goal" style={{ textDecoration: 'none' }}>{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div className="founder">
            <img src="/assets/jacqueline-perry.jpg" alt="Jacqueline Perry, founder of Kindwell Marketing" width="800" height="1000" loading="lazy" />
            <blockquote className="quote">
              "I spent years on the client side hiring agencies. Kindwell is how I wish those engagements had gone."
            </blockquote>
          </div>
          <div>
            <span className="eyebrow">About the founder</span>
            <p>
              Jacqueline Perry has led marketing for more than 10 years, at billion-dollar companies and at
              small businesses. Most recently she was CMO of a multi-brand home services platform, and earlier
              she worked on app growth and incrementality testing at Uber.
            </p>
            <Link to={PATHS.About} className="btn btn--ghost btn--sm">Read the story</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
