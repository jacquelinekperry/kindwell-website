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
    slug: 'law-firms',
    name: 'Law Firms',
    short: 'Personal injury, family law, estate planning, immigration and other consumer practices.',
    title: 'Law Firm Marketing Consulting | Local Services Ads, Google Ads | Kindwell',
    description:
      'Client growth consulting for consumer law firms. Google Local Services Ads, paid search, Google Business Profile, reviews and AI visibility, with reporting tied to signed cases.',
    headline: 'Signed cases, not just more form fills.',
    intro:
      'Legal search terms are some of the most expensive on Google, which makes waste painful. Consumer law firms grow on the same channels as home services: Local Services Ads, paid search, a strong local profile and great reviews. We bring that discipline to your intake numbers.',
    who: ['Personal injury', 'Family law', 'Estate planning', 'Criminal defense', 'Immigration', 'Employment law'],
    challenges: [
      'Cost per click is high and much of the spend goes to unqualified inquiries',
      'Marketing reports stop at leads and never reach signed cases',
      'Local Services Ads profiles that are unverified or underused',
      'Firm reputation online lags behind its reputation in the courtroom',
    ],
    focus: [
      ['Local Services Ads for legal', 'Verification, budgets, practice area setup and lead dispute management.'],
      ['Paid search', 'Tight keyword and geo targeting so budget goes to the cases you actually take.'],
      ['Reviews and local profile', 'A steady flow of client reviews and a Google Business Profile that converts.'],
      ['Intake reporting', 'Following each source from first call to signed case so spend follows results.'],
    ],
    proof: 'Years of running Google Search and Local Services Ads for high-ticket local services, where every call is measured against booked revenue.',
  },
  {
    slug: 'technology',
    name: 'Technology',
    short: 'Consumer apps, subscription products and early-stage tech companies.',
    title: 'Consumer Tech Growth Consulting | App Growth, Go-to-Market | Kindwell',
    description:
      'Growth consulting for consumer apps and smaller tech companies. Go-to-market planning, paid acquisition, app install campaigns and incrementality testing.',
    headline: 'A customer acquisition engine you can measure.',
    intro:
      'Smaller tech companies often have a great product and no one who has built an acquisition program before. We bring growth leadership from consumer tech at scale, sized for a team that can’t yet hire a full-time head of growth.',
    who: ['Consumer apps', 'Subscription products', 'Marketplaces', 'Home and smart home tech', 'Early-stage startups'],
    challenges: [
      'No clear go-to-market plan or channel strategy',
      'Paid acquisition that looks good in-platform but doesn’t move revenue',
      'No way to tell which spend is incremental',
      'A small team spread across too many channels',
    ],
    focus: [
      ['Go-to-market strategy', 'Who to target first, which channels to test, and what success looks like at each stage.'],
      ['Paid acquisition', 'Search, Meta and app install campaigns built around cost per customer, not cost per click.'],
      ['Measurement', 'Incrementality and holdout testing so budget goes where it creates new customers.'],
      ['Fractional growth lead', 'Ongoing leadership for your team or contractors until you are ready to hire.'],
    ],
    proof: 'Worked on app install campaigns and incrementality testing at Uber, measuring which spend truly drove new riders and drivers.',
  },
  {
    slug: 'local-businesses',
    name: 'Local Businesses',
    short: 'Storefronts, studios, salons, retail and any business that runs on foot traffic.',
    title: 'Local Business Marketing Consulting | Google Business Profile, Reviews | Kindwell',
    description:
      'Growth consulting for local businesses: retail, fitness studios, salons, restaurants and services. Google Business Profile, reviews, local ads and AI visibility.',
    headline: 'Be the first name people find nearby.',
    intro:
      'For most local businesses, the Google Business Profile is now the real homepage. We make sure yours is complete and active, then add paid campaigns only where they pay for themselves.',
    who: ['Retail and storefronts', 'Fitness and wellness studios', 'Salons and spas', 'Restaurants and cafes', 'Senior living', 'Professional services'],
    challenges: [
      'Not showing up in the map results for nearby searches',
      'Wrong or outdated details across Google, Yelp, Apple Maps and directories',
      'Few recent reviews compared with competitors',
      'Paying for ads or listings with no idea whether they work',
    ],
    focus: [
      ['Google Business Profile', 'Setup, cleanup, photos, posts and the categories that drive map visibility.'],
      ['Reviews', 'An easy routine to earn reviews and reply to every one.'],
      ['Local ads', 'Google, Meta and Yelp campaigns sized to your area and budget.'],
      ['AI visibility', 'Consistent details and content so AI tools recommend you by name.'],
    ],
    proof: 'Local search and review programs run hands-on for a neighborhood practice, plus the locations of a nine-brand home services company.',
  },
];

export const industryPath = (slug) => `/industries/${slug}/`;
