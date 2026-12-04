import { createServer } from 'vite';
import { renderToString } from 'react-dom/server';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIST = path.join(ROOT, 'dist');

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function main() {
  const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    ssr: { noExternal: ['react-router-dom', 'react-router'] },
    resolve: {
      alias: {
        'react-router-dom': path.join(ROOT, 'node_modules/react-router-dom/dist/index.mjs'),
      },
    },
  });

  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { StaticRouter } = await vite.ssrLoadModule('react-router-dom');
  const { PAGES, SITE_URL, BRAND, CONTACT_EMAIL } = await vite.ssrLoadModule('/src/site.js');
  const { FAQS } = await vite.ssrLoadModule('/src/pages/HowWeWork.jsx');
  const { LOCAL_FAQS, CITIES } = await vite.ssrLoadModule('/src/local.js');
  const { SERVICES } = await vite.ssrLoadModule('/src/services.js');

  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: BRAND,
    url: SITE_URL + '/',
    email: CONTACT_EMAIL,
    description: 'Growth consulting for home services companies, local practices and consumer brands.',
    areaServed: [{ '@type': 'AdministrativeArea', name: 'San Diego County, CA' }, ...CITIES.map((c) => ({ '@type': 'City', name: `${c.name}, CA` }))],
    image: SITE_URL + '/assets/jacqueline-perry.jpg',
    address: { '@type': 'PostalAddress', addressLocality: 'San Diego', addressRegion: 'CA', addressCountry: 'US' },
    founder: { '@type': 'Person', name: 'Jacqueline Perry', jobTitle: 'Founder and Principal Consultant' },
    knowsAbout: ['Paid search', 'Local Services Ads', 'Google Business Profile', 'Local SEO', 'AI search visibility'],
  };

  for (const page of PAGES) {
    const canonical = SITE_URL + page.path;
    const appHtml = renderToString(
      React.createElement(StaticRouter, { location: page.path }, React.createElement(App))
    );

    const ld = [org];
    const svc = SERVICES.find((s) => page.name === `Service: ${s.name}`);
    const faqs = page.name === 'How We Work' ? FAQS : page.name === 'Local Marketing' ? LOCAL_FAQS : svc ? svc.faqs : null;
    if (faqs) {
      ld.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      });
    }

    const t = escapeHtml(page.title);
    const d = escapeHtml(page.description);
    let html = shell
      .replace(/<title>.*?<\/title>/s, `<title>${t}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`)
      .replace(/<script type="application\/ld\+json">.*?<\/script>/s,
        ld.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n'))
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const outDir = path.join(DIST, page.path.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log('prerendered', page.path);
  }

  await vite.close();
}

main().catch((err) => { console.error(err); process.exit(1); });
