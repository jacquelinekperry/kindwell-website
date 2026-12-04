// Single source of truth for URLs, page metadata and contact details.
// Used by the app, the sitemap generator and the prerender script.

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
    title: 'Kindwell Marketing | Growth Consulting for Local and Growing Businesses',
    description:
      'Senior growth consulting for home services companies, local practices and consumer brands. Strategy, paid search, Local Services Ads and local visibility, led by a former CMO.',
  },
  {
    name: 'Services',
    path: '/services/',
    title: 'Consulting Services | Paid Growth, Local Visibility, AI Search | Kindwell',
    description:
      'Growth strategy and execution across Google Search, Local Services Ads, Meta, Yelp, Google Business Profile, reviews and AI search visibility.',
  },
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
      'Kindwell is a growth consulting practice founded by a former multi-brand home services CMO with 10+ years leading marketing in-house.',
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
