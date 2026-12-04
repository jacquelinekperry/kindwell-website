import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import { FORM_ENDPOINT, SITE_URL, CONTACT_EMAIL } from '../site.js';

export default function FreeAudit() {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    setSent(new URLSearchParams(window.location.search).has('sent'));
  }, []);

  return (
    <Layout>
      <section className="hero">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Free growth audit</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.2rem)' }}>See what your marketing is really doing.</h1>
            <p className="lead muted">
              Tell us a little about your business. We'll review your footprint and send back a
              plain-language summary of what's working, where money is leaking, and the first fixes to make.
            </p>
            <h3 style={{ marginTop: 40 }}>What we look at</h3>
            <ul className="list-check">
              <li>Google Search, Local Services Ads and social ad accounts (with your permission)</li>
              <li>Google Business Profile, listings and reviews</li>
              <li>Your website's service pages and calls to action</li>
              <li>How AI tools describe and recommend you</li>
            </ul>
            <p className="muted" style={{ marginTop: 24 }}>
              Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>

          {sent ? (
            <div className="card">
              <span className="card__goal">Request received</span>
              <h2>Thank you. Your audit is on its way.</h2>
              <p className="muted">
                We'll start with your public footprint and reach out within two business days to set up a
                short call and, if you'd like, review your ad accounts.
              </p>
            </div>
          ) : (
          <form className="card form" action={FORM_ENDPOINT} method="POST">
            <input type="hidden" name="_subject" value="New growth audit request" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`${SITE_URL}/free-audit/?sent=1`} />
            <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="form__row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="business">Business name</label>
                <input id="business" name="business" required autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" placeholder="yourbusiness.com" />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="industry">Industry</label>
                <select id="industry" name="industry" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  <option>Home services</option>
                  <option>Health care practice</option>
                  <option>Law firm</option>
                  <option>Local business</option>
                  <option>Consumer tech</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="spend">Monthly ad spend</label>
                <select id="spend" name="monthly_ad_spend" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  <option>Not advertising yet</option>
                  <option>Under $2,500</option>
                  <option>$2,500 to $10,000</option>
                  <option>$10,000 to $50,000</option>
                  <option>$50,000+</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="goal">What do you want marketing to do for you?</label>
              <textarea id="goal" name="goal" placeholder="More leads, more revenue, more awareness, or keeping what's working on track" />
            </div>
            <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
              Request my free audit
            </button>
            <p className="form__note">We reply within two business days. No sales sequence, no spam.</p>
          </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
