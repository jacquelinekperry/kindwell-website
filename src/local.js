// Local marketing content: the San Diego hub and one page per city.
// Each city needs its own real local detail so the pages read as useful,
// not as copies with the city name swapped (search engines treat those as thin).

export const LOCAL_BASE = '/san-diego-marketing-agency/';
export const cityPath = (slug) => `${LOCAL_BASE}${slug}/`;

export const CITIES = [
  {
    slug: 'chula-vista',
    name: 'Chula Vista',
    region: 'South Bay',
    areas: ['Eastlake', 'Otay Ranch', 'Rancho del Rey', 'Third Avenue Village', 'Bayfront', 'Sunbow'],
    intro:
      'Chula Vista is home base. We run marketing for a local practice here, so we see firsthand how customers in Eastlake, Otay Ranch and western Chula Vista search for services.',
    market:
      'The city splits into distinct markets. Western Chula Vista and Third Avenue Village are older, walkable neighborhoods with long-running family businesses. Eastlake and Otay Ranch are newer, fast-growing communities full of young families looking for providers close to home. A business near one side often struggles to show up for searches on the other.',
    tips: [
      'Build service pages and Google Business Profile posts that name the neighborhoods you actually serve',
      'Plan for customers who search in Spanish as well as English',
      'Use Local Services Ads to reach the east side if your office sits west of the 805, or the reverse',
    ],
  },
  {
    slug: 'bonita',
    name: 'Bonita',
    region: 'South Bay',
    areas: ['Bonita', 'Sunnyside', 'Sweetwater', 'Bonita Highlands'],
    intro:
      'Bonita is a small, close-knit community between Chula Vista and National City, known for its equestrian trails and quiet neighborhoods.',
    market:
      'As an unincorporated area, Bonita often gets lumped in with Chula Vista or National City in search results and map listings. Businesses here compete with neighbors a few miles away, and residents lean heavily on reviews and word of mouth.',
    tips: [
      'Make sure your address and service area display correctly on Google, Apple Maps and Yelp',
      'Earn reviews that mention Bonita by name so you rank for nearby searches',
      'Target the surrounding South Bay cities in ads, not just Bonita itself',
    ],
  },
  {
    slug: 'national-city',
    name: 'National City',
    region: 'South Bay',
    areas: ['Downtown', 'Westfield Plaza Bonita area', 'Mile of Cars', 'Lincoln Acres', 'Paradise Hills border'],
    intro:
      'National City has a dense mix of family-owned shops, auto businesses, restaurants and service providers competing for the same nearby customers.',
    market:
      'Search here is very local and very mobile. Customers want someone close, open now and well reviewed. Many local businesses still rely on walk-in traffic and have incomplete Google profiles, which is an opening for anyone who gets the basics right.',
    tips: [
      'Keep hours, photos and categories current on your Google Business Profile',
      'Answer reviews in the language the customer wrote in',
      'Use call-focused ads during the hours you can actually pick up the phone',
    ],
  },
  {
    slug: 'la-mesa',
    name: 'La Mesa',
    region: 'East County',
    areas: ['La Mesa Village', 'Grossmont', 'Mount Helix area', 'Lake Murray', 'Fletcher Hills border'],
    intro:
      'La Mesa blends a walkable downtown village with established residential neighborhoods, and its businesses serve customers across East County and the College Area.',
    market:
      'Homeowners in La Mesa and the surrounding hills are a strong market for home services, while the Village and Grossmont area support retail, dining and medical offices. Competition comes from both local businesses and San Diego companies that advertise into East County.',
    tips: [
      'Separate home service campaigns by city so La Mesa budgets are not spent in Mission Valley',
      'Use Google Posts and offers to drive foot traffic in the Village',
      'Build reviews steadily rather than in bursts',
    ],
  },
  {
    slug: 'el-cajon',
    name: 'El Cajon',
    region: 'East County',
    areas: ['Downtown El Cajon', 'Fletcher Hills', 'Granite Hills', 'Rancho San Diego border', 'Bostonia'],
    intro:
      'El Cajon is one of East County’s busiest service markets, with a large base of homeowners, contractors, auto shops and medical practices.',
    market:
      'Home services companies here cover a wide territory, from Fletcher Hills to Rancho San Diego and out toward Lakeside and Santee. Ads that are not tightly targeted waste money on calls from outside the service area, and summer heat makes HVAC demand swing hard by season.',
    tips: [
      'Set ad geography by ZIP code to match where your trucks actually go',
      'Plan budgets around seasonal demand instead of a flat monthly number',
      'Use Local Services Ads to show up first on high-intent calls',
    ],
  },
  {
    slug: 'coronado',
    name: 'Coronado',
    region: 'Central',
    areas: ['Orange Avenue', 'Coronado Village', 'Coronado Cays', 'Coronado Shores'],
    intro:
      'Coronado businesses serve two audiences at once: a loyal resident community and a steady stream of visitors.',
    market:
      'Visitors search on the spot, on their phones, often with "near me" queries. Residents rely on referrals and reviews. A strong Google Business Profile and consistent listings matter more here than almost anywhere else in the county.',
    tips: [
      'Optimize for "near me" and map searches with complete profiles and fresh photos',
      'Keep holiday and seasonal hours accurate on every listing',
      'Use reviews to win both visitors and repeat local customers',
    ],
  },
  {
    slug: 'carlsbad',
    name: 'Carlsbad',
    region: 'North County',
    areas: ['Carlsbad Village', 'La Costa', 'Aviara', 'Bressi Ranch', 'Calavera Hills'],
    intro:
      'Carlsbad combines a busy coastal village, newer master-planned neighborhoods and a growing base of tech and life sciences companies.',
    market:
      'Customers here expect polish. Medical practices, wellness studios and premium home services compete on reputation, and the business parks are home to smaller tech companies that need a go-to-market partner rather than a large agency.',
    tips: [
      'Lead with reviews and credentials in ads and on your profile',
      'Build pages for La Costa, Aviara and the Village separately if you serve them',
      'For tech companies, start with a strategy sprint before scaling paid spend',
    ],
  },
  {
    slug: 'escondido',
    name: 'Escondido',
    region: 'North County',
    areas: ['Downtown and Grand Avenue', 'San Pasqual Valley', 'Felicita', 'Hidden Meadows', 'Old Escondido'],
    intro:
      'Escondido is the inland hub of North County, with a strong downtown and a large homeowner base spread across valleys and hillsides.',
    market:
      'Home services companies here travel long distances, and inland heat drives big seasonal swings for HVAC and pool services. Downtown businesses on Grand Avenue depend on local foot traffic and events.',
    tips: [
      'Price your ads by service area so long drives still pay off',
      'Run seasonal campaigns ahead of the first heat wave',
      'Keep your Google Business Profile active with posts about local events',
    ],
  },
];

export const LOCAL_FAQS = [
  [
    'Are you a San Diego marketing agency?',
    'Yes. Kindwell is a San Diego growth consulting and marketing practice based in San Diego. We work with local businesses across the county, and with companies outside San Diego on paid growth and strategy.',
  ],
  [
    'Do you meet with clients in person?',
    'Yes, for San Diego clients. Many engagements run mostly over video calls, but we are happy to meet at your office or shop, especially at the start.',
  ],
  [
    'How long does it take to rank higher on Google Maps?',
    'Fixing your Google Business Profile, categories and listings can show results within a few weeks. Building reviews and local content takes a few months to compound. Paid options like Local Services Ads can put you at the top right away while that work builds.',
  ],
  [
    'Do you guarantee rankings?',
    'No. No one controls Google’s rankings, and anyone who guarantees them is overselling. We focus on the things that move rankings and calls, and we report on the results honestly.',
  ],
  [
    'What does local marketing cost?',
    'Local visibility work can be scoped as a one-time cleanup or an ongoing monthly engagement. Paid campaigns are managed at 8% of ad spend with a monthly minimum. The free audit gives you a clear recommendation before you spend anything.',
  ],
];
