import Layout, { CtaBand } from '../components/Layout.jsx';

export default function About() {
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="container">
          <span className="eyebrow">About Kindwell</span>
          <h1>Built by someone who has been the client.</h1>
          <p className="lead muted">
            Kindwell is a growth consulting practice based in San Diego. We bring in-house marketing
            leadership to businesses that aren't ready to hire a full-time executive.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">The story</span>
            <h2>The consulting partner I always wanted to hire.</h2>
          </div>
          <div>
            <p>
              After more than 10 years leading marketing, much of it hiring and managing agencies, I kept
              seeing the same pattern. Long contracts. Accounts quietly handed to junior staff. Spend that
              never tied back to results.
            </p>
            <p>
              Business owners deserve better than that, so I started Kindwell. It's a small, senior practice
              that learns your business first, recommends only what you need right now, and earns the work
              every month.
            </p>
            <p className="muted">Jacqueline Perry, Founder and Principal Consultant</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Background</span>
            <h2>Operator experience, applied to your business.</h2>
          </div>
          <div className="stat-row">
            <div className="stat">
              <strong>Multi-brand home services CMO</strong>
              <span className="muted">Led marketing across nine HVAC, plumbing, electrical and water treatment brands, including paid search, local, brand and sponsorships.</span>
            </div>
            <div className="stat">
              <strong>Performance marketing at scale</strong>
              <span className="muted">App growth and incrementality testing at Uber, with a focus on proving which spend actually drives new customers.</span>
            </div>
            <div className="stat">
              <strong>Small business, hands on</strong>
              <span className="muted">Co-owner of a local healthcare practice, running its local search, reviews and website day to day.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How we sound</span>
            <h2>What you can expect from us</h2>
          </div>
          <table className="compare">
            <thead>
              <tr><th>We are</th><th>We are not</th></tr>
            </thead>
            <tbody>
              <tr><td>Direct and plain-spoken</td><td className="muted" style={{ fontWeight: 400 }}>Full of marketing jargon</td></tr>
              <tr><td>Honest about what will and won't work</td><td className="muted" style={{ fontWeight: 400 }}>Promising rankings or guaranteed leads</td></tr>
              <tr><td>Confident and experienced</td><td className="muted" style={{ fontWeight: 400 }}>Salesy or pushy</td></tr>
              <tr><td>Focused on customers and dollars</td><td className="muted" style={{ fontWeight: 400 }}>Focused on clicks and impressions</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand title="Let's talk about what you want marketing to do." />
    </Layout>
  );
}
