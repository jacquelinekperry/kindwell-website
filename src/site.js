// Single source of truth for URLs, page metadata and contact details.
// Used by the app, the sitemap generator and the prerender script.

import { INDUSTRIES, industryPath } from './industries.js';
import { CITIES, LOCAL_BASE, cityPath } from './local.js';

export const SITE_URL = 'https://kindwellmarketing.com';
export const BRAND = 'Kindwell Marketing';

// TODO: swap for the real inbox once the domain email is set up.
export const CONTACT_EMAIL = 'hello@kindwellmarketing.com';

// Audit requests post here. FormSubmit forwards each submission to the inbox
// above (the first submission triggers a one-time confirmation email).
export const FORM_ENDPOINT = `https://formsubmit.co/${CONTACT_EMAIL}`;

export const LINKEDIN_URL = ''; // add when the company page exists

export const PAGES = [
  {
    name: 'Home',
    path: '/',
    title: 'Kindwell Marketing | San Diego Marketing Agency and Growth Consulting',
    description:
      'San Diego growth consulting and marketing for home services, health care, law firms and local businesses. Paid search, Local Services Ads and local SEO, led by a former CMO.',
  },
  {
    name: 'Services',
    path: '/services/',
    title: 'Consulting Services | Paid Growth, Local Visibility, AI Search | Kindwell',
    description:
      'Growth strategy and execution across Google Search, Local Services Ads, Meta, Yelp, Google Business Profile, reviews and AI search visibility.',
  },
  {
    name: 'Industries',
    path: '/industries/',
    title: 'Industries We Serve | Home Services, Health Care, Legal, Tech | Kindwell',
    description:
      'Growth consulting for home services companies, health care practices, law firms, consumer tech companies and local businesses.',
  },
  ...INDUSTRIES.map((i) => ({
    name: `Industry: ${i.name}`,
    path: industryPath(i.slug),
    title: i.title,
    description: i.description,
  })),
  {
    name: 'Local Marketing',
    path: LOCAL_BASE,
    title: 'San Diego Marketing Agency | Local SEO and Google Maps Marketing | Kindwell',
    description:
      'San Diego marketing agency for local businesses. Google Business Profile, reviews, local SEO, Local Services Ads and AI visibility across San Diego County.',
  },
  ...CITIES.map((c) => ({
    name: `City: ${c.name}`,
    path: cityPath(c.slug),
    title: `${c.name} Marketing Agency | Local SEO and Google Ads | Kindwell`,
    description: `Local marketing for ${c.name} businesses: Google Business Profile, reviews, local SEO and Google Ads from a San Diego growth consultant based in the South Bay.`,
  })),
  {
    name: 'How We Work',
    path: '/how-we-work/',
    title: 'How We Work and Pricing | Kindwell Marketing',
    description:
      'Start with a free growth audit, then a strategy sprint, a fractional growth lead or full management at 8% of ad spend. No 12-month contracts.',
  },
  {
    name: 'About',
    path: '/about/',
    title: 'About | Kindwell Marketing',
    description:
      'Meet Jacqueline Perry, founder of Kindwell. 10+ years leading marketing in-house, including CMO of a nine-brand home services platform and app growth at Uber.',
  },
  {
    name: 'Free Audit',
    path: '/free-audit/',
    title: 'Request a Free Growth Audit | Kindwell Marketing',
    description:
      'Get a plain-language review of your ads, Google Business Profile, reviews, website and AI visibility, with the first fixes to make.',
  },
];

export const PATHS = Object.fromEntries(PAGES.map((p) => [p.name, p.path]));
