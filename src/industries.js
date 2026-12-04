// Content for the Industries hub and each vertical page.
// Adding an entry here adds a page, a nav card, a sitemap URL and prerendered HTML.

export const INDUSTRIES = [
  {
    slug: 'home-services',
    name: 'Home Services',
    short: 'HVAC, plumbing, electrical, restoration, roofing, solar, home security and smart home.',
    title: 'Home Services Marketing Consulting | HVAC, Plumbing, Roofing | Kindwell',
    description:
      'Growth consulting for HVAC, plumbing, electrical, roofing, restoration, solar and home security companies. Google Search, Local Services Ads, lead partners and local visibility.',
    headline: 'More booked jobs, not more invoices from your agency.',
    intro:
      'Home services is where we have the most experience. Our founder led marketing for a nine-brand home services platform, so we know how calls, booked jobs, technicians and seasonality fit together.',
    who: ['HVAC', 'Plumbing', 'Electrical', 'Water treatment', 'Restoration', 'Roofing', 'Solar', 'Home security and smart home'],
    challenges: [
      'Lead costs climb every season while call quality drops',
      'Local Services Ads, Google Search and lead partners compete for the same customer',
      'Agencies report on clicks while you care about booked jobs and average ticket',
      'Several brands or locations with no single view of what is working',
    ],
    focus: [
      ['Google Search and Local Services Ads', 'Account structure, budgets by service line and season, and LSA profile and dispute management.'],
      ['Lead partners', 'An honest look at Angi, Yelp and other lead sources, with cost per booked job by source.'],
      ['Google Business Profiles and reviews', 'Every location complete, active and earning reviews that mention the services you want to sell.'],
      ['Multi-brand and multi-location', 'Shared reporting and playbooks across brands without losing each brand’s local identity.'],
    ],
    proof: 'Built and ran the marketing department for a private equity-backed home services platform with nine brands across HVAC, plumbing, electrical and water treatment.',
    // Track record shown on the Home Services page.
    stats: [
      ['9', 'home services brands led as CMO'],
      ['4', 'trades: HVAC, plumbing, electrical and water treatment'],
      ['12+', 'outside agencies consolidated into one in-house team'],
      ['14 months', 'to build the full marketing department from scratch'],
    ],
    // Brand names to show as a logo strip. Leave empty to hide the strip.
    brands: [],
    wins: [
      ['Built the team', 'Hired every member of a new marketing department, covering performance marketing, brand and creative, lifecycle and SEO, and marketing operations.'],
      ['Cut agency sprawl', 'Moved from more than 12 agencies across nine brands to clear in-house ownership by channel, keeping outside partners only where they earned it.'],
      ['Ran paid growth across every brand', 'Google Search, Local Services Ads, Meta, Yelp and lead partners, with budgets set by brand, trade and season.'],
      ['Reported to the board', 'Board-level marketing reporting tied to calls, booked jobs and revenue for private equity ownership.'],
      ['Manufacturer co-op programs', 'Rolled out an HVAC manufacturer co-op marketing program across five brands.'],
      ['Brand and sponsorships', 'Led a company rebrand and negotiated sports sponsorships, including a pro team partnership, to build local brand awareness.'],
    ],
  },
  {
    slug: 'health-care',
    name: 'Health Care',
    short: 'Chiropractic, physical therapy, dental, med spa and independent medical practices.',
    title: 'Health Care Practice Marketing Consulting | Chiropractic, Dental, PT | Kindwell',
    description:
      'Patient growth consulting for chiropractic, physical therapy, dental, med spa and independent medical practices. Local search, reviews, Google Ads and AI visibility.',
    headline: 'Fill the schedule with the patients you want to see.',
    intro:
      'Independent practices compete with hospital systems and chains that outspend them. The ones that win are easy to find, easy to book and well reviewed. We co-own a local chiropractic practice, so we run this playbook on our own business every week.',
    who: ['Chiropractic', 'Physical therapy', 'Dental', 'Med spa and aesthetics', 'Optometry', 'Independent medical practices'],
    challenges: [
      'New patient numbers depend on referrals you can’t control',
      'Google Business Profile is incomplete or shows the wrong hours, address or phone',
      'Reviews are thin or go unanswered',
      'Website pages don’t match the conditions and treatments patients search for',
    ],
    focus: [
      ['Local search', 'Google Business Profile, listings and condition and treatment pages that match how patients search.'],
      ['Reviews', 'A simple, compliant way to ask for reviews and respond to them in a human voice.'],
      ['Paid search', 'Google Ads focused on high-intent searches near your office, with careful handling of patient privacy in tracking.'],
      ['AI visibility', 'Making sure AI tools describe your practice, providers and specialties correctly.'],
    ],
    proof: 'Co-owns and runs marketing for a local chiropractic practice, including its website rebuild, local search and review program.',
  },
  {
    slug: 'technology',
    name: 'Technology',
    short: 'B2B tech companies, startups and growing software and service businesses.',
    title: 'Tech Company Growth Marketing | B2B, Startups, Go-to-Market | Kindwell',
    description:
      'Growth marketing and consulting for B2B tech companies and startups. Brand positioning, customer acquisition, new lead sources and paid media.',
    headline: 'A customer acquisition engine you can measure.',
    intro:
      'Growing tech companies often have a great product and a small team stretched across too many channels. We help you sharpen your positioning, add lead sources and run paid media, while advising leadership on how to manage it all.',
    who: ['B2B software', 'B2B services', 'Early-stage startups', 'Growth-stage startups', 'Consumer apps'],
    challenges: [
      'No clear positioning or go-to-market plan',
      'Too few lead sources, or one channel carrying everything',
      'Paid campaigns that look good in-platform but don’t move pipeline or revenue',
      'A small team spread across too many priorities',
    ],
    focus: [
      ['Brand positioning', 'A clear story about who you serve and why you win, used across your site, sales and ads.'],
      ['New lead sources', 'Adding paid search, paid social and partner channels to what already works.'],
      ['Paid media, run for you', 'Campaigns built around pipeline and cost per customer, not clicks.'],
      ['Advising leadership', 'Fractional growth leadership for your team or contractors until you are ready to hire.'],
    ],
    proof: 'Led global paid media for Uber across 63 countries, and has consulted startups and B2B companies on positioning and customer acquisition.',
  },
  {
    slug: 'local-businesses',
    name: 'Small and Local Businesses',
    short: 'Storefronts, studios, salons, family-owned shops and any business that runs on its community.',
    title: 'Small Business Marketing | Local Business Marketing Agency | Kindwell',
    description:
      'Honest marketing help for small and local businesses. Google Business Profile, reviews, websites, local ads and AI visibility, sized to your budget.',
    headline: 'Big-agency know-how, sized for a small business.',
    intro:
      'Small businesses usually get the least attention from big agencies and pay the most for it. We work within your budget, recommend only what will make a difference, and treat your business like it matters, because it does.',
    who: ['Family-owned businesses', 'Retail and storefronts', 'Fitness and wellness studios', 'Salons and spas', 'Restaurants and cafes', 'Professional services'],
    challenges: [
      'Not showing up in the map results for nearby searches',
      'Wrong or outdated details across Google, Yelp, Apple Maps and directories',
      'Few recent reviews compared with competitors',
      'Paying for ads, listings or an agency with no idea whether they work',
    ],
    focus: [
      ['Google Business Profile', 'Setup, cleanup, photos, posts and the categories that drive map visibility.'],
      ['Reviews', 'An easy routine to earn reviews and reply to every one.'],
      ['A website that works', 'A simple, fast site that tells customers what you do and how to reach you.'],
      ['Local ads, if they make sense', 'Google, Meta and Yelp campaigns sized to your area and budget, only when they will pay for themselves.'],
    ],
    proof: 'Co-owns and runs marketing for a small, neighborhood health care practice, so the budget and time pressures of a small business are familiar.',
  },
];

export const industryPath = (slug) => `/industries/${slug}/`;
