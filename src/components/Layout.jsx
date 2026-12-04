import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PATHS, CONTACT_EMAIL, LINKEDIN_URL } from '../site.js';
import { CITIES, cityPath } from '../local.js';
import { SERVICES, servicePath } from '../services.js';
import { INDUSTRIES, industryPath } from '../industries.js';

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo${light ? ' logo--light' : ''}`} aria-label="Kindwell Marketing home">
      k
      <span className="logo__i">
        ı<span className="logo__dot" aria-hidden="true" />
      </span>
      ndwell
    </Link>
  );
}

const NAV = [
  ['Services', PATHS.Services, SERVICES.map((x) => [x.name, servicePath(x.slug)])],
  ['Industries', PATHS.Industries, INDUSTRIES.map((x) => [x.name, industryPath(x.slug)])],
  ['Local Marketing', PATHS['Local Marketing']],
  ['How We Work', PATHS['How We Work']],
  ['About', PATHS.About],
];

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`nav${open ? ' open' : ''}`} aria-label="Main">
          {NAV.map(([label, to, children]) =>
            children ? (
              <div className="nav-item" key={to}>
                <NavLink to={to} className="nav-item__top" aria-haspopup="true">
                  {label} <span className="nav-caret" aria-hidden="true">▾</span>
                </NavLink>
                <div className="dropdown">
                  <Link to={to} className="dropdown__all">All {label.toLowerCase()}</Link>
                  {children.map(([cl, ct]) => (
                    <NavLink key={ct} to={ct}>{cl}</NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            )
          )}
          <Link to={PATHS['Free Audit']} className="btn btn--primary btn--sm">
            Free audit
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div style={{ maxWidth: 360 }}>
            <Logo light />
            <p style={{ marginTop: 16 }}>
              An honest marketing partner in your corner. Seasoned, hands-on growth marketing without the
              price tag or the baggage of a big agency. Based in San Diego, working with clients across the US.
            </p>
          </div>
          <div>
            <div className="footer__nav">
              <Link to={PATHS.Services}>Services</Link>
              <Link to={PATHS.Industries}>Industries</Link>
              <Link to={PATHS['Local Marketing']}>Local Marketing</Link>
              <Link to={PATHS['How We Work']}>How We Work</Link>
              <Link to={PATHS.About}>About</Link>
              <Link to={PATHS['Free Audit']}>Free Audit</Link>
            </div>
            <p style={{ marginTop: 20 }}>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              {LINKEDIN_URL && (
                <>
                  {' · '}
                  <a href={LINKEDIN_URL}>LinkedIn</a>
                </>
              )}
            </p>
          </div>
        </div>
        <div className="footer__areas">
          <span>Serving San Diego County:</span>
          {CITIES.map((c) => (
            <Link key={c.slug} to={cityPath(c.slug)}>{c.name}</Link>
          ))}
        </div>
        <div className="footer__bottom">
          <span>© {year} Kindwell Marketing</span>
          <span>San Diego, California</span>
        </div>
      </div>
    </footer>
  );
}

export function CtaBand({
  title = 'Find out what your marketing should be doing for you.',
  body = 'Start with a free audit of what you are doing today. We look at where the biggest opportunities are and show you, honestly, where we can help.',
}) {
  return (
    <section className="section section--dark cta-band">
      <div className="container">
        <span className="eyebrow">Free audit</span>
        <h2>{title}</h2>
        <p className="lead muted" style={{ margin: '0 auto' }}>{body}</p>
        <div className="btn-row">
          <Link to={PATHS['Free Audit']} className="btn btn--primary">Request your audit</Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--ghost">Email me directly</a>
        </div>
      </div>
    </section>
  );
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
