import { Link } from 'react-router-dom';
import Layout, { CtaBand } from '../components/Layout.jsx';
import { PATHS } from '../site.js';

const ROLES = [
  {
    role: 'Chief Marketing Officer',
    org: 'Private equity and venture-backed companies',
    summary:
      'Led marketing for multi-location, locally focused companies with more than $150M in revenue and paid media budgets from $30,000 a month and up.',
    points: [
      'Ran Google Search, Local Services Ads, Meta, Yelp and lead partner programs',
      'Built the marketing department from the ground up across performance marketing, brand and creative, lifecycle and SEO, and marketing operations',
      'Delivered board-level marketing reporting tied to leads and revenue',
      'Led company rebrands',
      'Built lifecycle and organic marketing programs',
    ],
  },
  {
    role: 'Global Performance Marketing',
    org: 'Uber',
    summary: 'Led paid media and digital marketing for Uber Eats and rider products across 63 countries.',
    points: [
      'Managed paid media budgets from $4M to more than $16M a year',
      'Ran campaigns that brought new customers to the Uber and Uber Eats apps',
      'Partnered with creative teams on ads for markets around the world',
    ],
  },
  {
    role: 'Growth Consultant',
    org: 'Tech companies and startups',
    summary: 'Advised small and large startups and B2B companies on how to take their business to the next level.',
    points: [
      'Shaped brand positioning and customer acquisition strategy',
      'Added new lead sources and paid media campaigns to existing programs, and ran them',
      'Advised senior leadership on how to manage and grow their marketing',
    ],
  },
  {
    role: 'Co-owner and Small Business Owner',
    org: 'Neighborhood chiropractic practice, San Diego',
    summary: 'Helped acquire a local practice and runs its marketing hands-on.',
    points: [
      'Rebuilt the website and added search-friendly condition and treatment pages',
      'Leads brand awareness and the practice’s brand redesign',
      'Runs the Google Business Profile, local search and reviews',
    ],
  },
];

const BENEFITS = [
  ['I report the way owners think', 'Leads, booked jobs, new patients and revenue. Clicks only matter if they lead there.'],
  ['High-level strategy and hands-on work', 'I set the plan and I do the work. You get both from the same person.'],
  ['I know where marketing money works hardest', 'I’ve seen what drives results at every budget size, and where spend tends to go to waste.'],
  ['I understand small businesses', 'As a small business owner myself, I know every dollar and every hour counts.'],
];

const SKILLS = [
  'AI search visibility',
  'Paid media management',
  'Google Business Profile',
  'Reviews',
  'Websites',
  'Google Search',
  'Local Services Ads',
  'Meta',
  'Yelp and lead partners',
  'Brand positioning',
  'Multi-brand strategy',
  'Marketing reporting',
  'Team building',
  'Agency management',
];

export default function About() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container split about-hero">
          <div>
            <span className="eyebrow">About</span>
            <h1>Big-company marketing experience, sized for your business.</h1>
            <p className="lead muted">
              I'm Jacqueline Perry, founder of Kindwell. For more than 10 years I've led marketing in-house,
              at billion-dollar companies and at small businesses, and I spent a lot of that time hiring and
              managing agencies.
            </p>
            <p className="muted">Based in San Diego. Working with clients across the US.</p>
          </div>
          <img
            className="headshot"
            src="/assets/jacqueline-perry.jpg"
            alt="Jacqueline Perry, founder of Kindwell Marketing"
            width="800"
            height="1000"
          />
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Why I started Kindwell</span>
            <h2>The marketing partner I always wanted to hire.</h2>
          </div>
          <div>
            <p>
              I've been in-house. I know how much work goes into marketing and how much your team already puts
              in. My goal isn't to replace your team or anything you already have. It's to add resources and
              support, make your work easier, and help your team and your company look good.
            </p>
            <p>
              Too many agency relationships felt one-sided. With Kindwell, owners and operators get a real
              thought partner and a seat at the table in deciding what they get. I give honest recommendations,
              even when the honest answer is to spend less.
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
              <article className="card role" key={r.role}>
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
            <h2>Senior, high-quality work on every account.</h2>
          </div>
          <div className="grid grid--2">
            {BENEFITS.map(([h, b]) => (
              <div className="card" key={h}>
                <h3>{h}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Areas of expertise</span>
            <h2>An honest look at what you need.</h2>
            <p className="muted">
              Every engagement starts with an honest analysis of where you are, then a proposal built around
              what will actually help.
            </p>
            <Link to={PATHS.Industries} className="btn btn--ghost btn--sm">Industries I work with</Link>
          </div>
          <div className="goals" style={{ margin: 0 }}>
            {SKILLS.map((t) => <span className="goal" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <CtaBand title="Let's talk about what you want marketing to do." />
    </Layout>
  );
}
