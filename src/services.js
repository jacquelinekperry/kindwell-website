// Service content: used by the homepage cards, the Services overview,
// each service's own page, the nav dropdown, sitemap and prerender.

export const servicePath = (slug) => `/services/${slug}/`;

export const SERVICES = [
  {
    n: '01',
    key: 'paid',
    slug: 'paid-media',
    name: 'Paid media',
    goal: 'More customers, leads and revenue',
    body: 'Strategy, launch and ongoing management of your ad campaigns, with reporting tied to real conversions and revenue instead of clicks. You own your ad accounts and data, always.',
    items: ['Google Search and Local Services Ads', 'Meta, TikTok and Microsoft Ads', 'Lead partners', 'Reporting on conversions and revenue'],
    help: [
      'Account builds, restructures and launches',
      'Channel mix and budget plan built around your goals',
      'Ongoing bid, budget and conversion optimization',
      'Monthly reporting on your key performance metrics',
      'Landing page optimization and tracking',
      'You own your ad accounts and data, always',
    ],
    channels: 'Channels can include Google Search, Local Services Ads, Meta, Microsoft Ads, TikTok and lead partners.',
    title: 'Paid Media Management | Google Ads, Local Services Ads, Meta | Kindwell',
    description:
      'Paid media management for Google Search, Local Services Ads, Meta, Microsoft Ads, TikTok and lead partners. You own your accounts. Reporting tied to conversions and revenue.',
    headline: 'Ad spend that shows up in your revenue.',
    intro:
      'We build and run paid campaigns around the result you want, whether that is more leads, more booked customers or more revenue. Every account stays in your name, and every report shows what your money actually brought in.',
    why: [
      ['You own everything', 'Many agencies build ads in their own accounts. We set them up in yours, so the history and data stay with you.'],
      ['Real conversion reporting', 'We report on calls, form fills, bookings and revenue. Clicks and impressions only matter if they lead there.'],
      ['Lower fees', 'Full management runs at 8% of ad spend with a monthly minimum, below the 10 to 12% most agencies charge.'],
    ],
    faqs: [
      ['Which ad platforms do you manage?', 'Google Search, Performance Max, Local Services Ads, Meta, Microsoft Ads, TikTok and lead partners. We recommend the mix that fits your goals rather than running every channel.'],
      ['Do I pay for ads through you?', 'No. You pay the platforms directly from your own accounts. Our fee is separate.'],
      ['How soon will I see results?', 'Most accounts show meaningful changes within the first 30 to 60 days, with steadier gains as campaigns learn and we optimize.'],
    ],
  },
  {
    n: '02',
    key: 'brand',
    slug: 'brand-ai-search',
    name: 'Brand and AI search',
    goal: 'Long-term brand demand',
    body: 'More people now ask ChatGPT, Gemini and Google AI who to hire. We build the brand story and content that gets your business named in those answers.',
    items: ['Brand and messaging strategy', 'Website content', 'AI optimization and tracking', 'Organic social and search content'],
    help: [
      'A clear brand and messaging strategy',
      'Website content that reflects your brand',
      'AI optimization for your website',
      'AI visibility tracking, tools and reporting',
      'Organic social and search content plans',
    ],
    title: 'Brand Strategy and AI Search Optimization | ChatGPT, Google AI | Kindwell',
    description:
      'Brand and messaging strategy plus AI search optimization, so ChatGPT, Gemini, Perplexity and Google AI recommend your business. Includes AI visibility tracking and reporting.',
    headline: 'Be the business AI recommends.',
    intro:
      'When someone asks an AI tool who to call, it pulls from your website, your reviews and what others say about you. We sharpen your brand and messaging, then build the content and tracking that help you show up in those answers.',
    why: [
      ['Brand first', 'AI tools favor businesses with a clear, consistent story. We start there.'],
      ['Tracked, not guessed', 'We monitor how ChatGPT, Perplexity and Google AI describe you and report on it over time.'],
      ['Built to last', 'This is long-term demand, not a quick fix. The same work strengthens your search rankings and reputation.'],
    ],
    faqs: [
      ['What is AI search optimization?', 'Making sure tools like ChatGPT, Gemini, Perplexity and Google AI Overviews understand your business and recommend it when people ask for options.'],
      ['How do you measure AI visibility?', 'We track a set of key questions your customers ask and watch how often, and how favorably, your business shows up in the answers.'],
      ['Is this different from SEO?', 'It overlaps. Good SEO helps AI visibility, but AI answers also weigh brand clarity, reviews and mentions across the web.'],
    ],
  },
  {
    n: '03',
    key: 'web',
    slug: 'websites',
    name: 'Website management',
    goal: 'Turn visits into customers',
    body: 'Fast, search-friendly websites built around the services you sell and the areas you serve, so your ads and search traffic have somewhere strong to land.',
    items: ['New sites and redesigns', 'Custom pages and content', 'Content management', 'SEO optimization'],
    help: [
      'Full redesigns and new sites built for speed, mobile and search rankings',
      'Custom pages and content for your business',
      'Clear calls to action and up-to-date pages',
      'Content management and SEO optimization, available as separate services',
    ],
    title: 'Website Design and Management for Small Businesses | Kindwell',
    description:
      'Website redesigns, new sites and ongoing website management built for speed, mobile and search rankings, with custom pages, clear calls to action and SEO.',
    headline: 'A website that works as hard as your ads.',
    intro:
      'Your website is where ads, search and word of mouth all end up. We build and manage fast, clear sites with pages for the services you sell, so more visitors call, book or buy.',
    why: [
      ['Built for search', 'Fast load times, mobile-first layouts and pages structured for Google and AI tools.'],
      ['Written for your customers', 'Custom pages and content that answer what people actually ask before they hire you.'],
      ['Kept current', 'Ongoing updates so your site never falls behind your business.'],
    ],
    faqs: [
      ['Can you redesign my current site?', 'Yes. We can refresh what you have or rebuild it, and we protect your existing search rankings along the way.'],
      ['Do you write the content?', 'Yes. We write custom pages and content for your business, and you review everything before it goes live.'],
      ['Is ongoing management required?', 'No. Content management and SEO are separate services you can add if and when you want them.'],
    ],
  },
  {
    n: '04',
    key: 'local',
    slug: 'local-search',
    name: 'Local search and reviews',
    goal: 'Get found and chosen nearby',
    body: 'The basics that turn nearby searches into calls: a complete Google Business Profile, a steady flow of reviews and accurate listings everywhere.',
    items: ['Google Business Profile', 'Reviews and responses', 'Listings and local search', 'Google Maps visibility'],
    help: [
      'Google Business Profile setup, cleanup and ongoing posts',
      'Local Services Ads profile and verification',
      'Review generation and responses in your voice',
      'Consistent name, address and phone across listings',
    ],
    title: 'Local SEO, Google Business Profile and Reviews Management | Kindwell',
    description:
      'Local search marketing: Google Business Profile management, review generation and responses, listings cleanup and Google Maps visibility for local businesses.',
    headline: 'Show up first when customers search nearby.',
    intro:
      'For most local businesses, the Google map results are where new customers decide. We make your profile complete and active, help you earn steady reviews and fix the listings that send people the wrong way.',
    why: [
      ['Fast wins', 'Profile and listing fixes often show results within weeks.'],
      ['Reviews that compound', 'A simple routine to earn reviews and reply to every one in a real, human voice.'],
      ['No guarantees we can’t keep', 'No one controls Google’s rankings. We focus on what moves them and report honestly.'],
    ],
    faqs: [
      ['How long until I rank higher on Google Maps?', 'Profile and listing fixes can show results within a few weeks. Reviews and local content build over a few months.'],
      ['Do you write review responses?', 'Yes, in your voice, and we can set up a simple process for your team to ask happy customers for reviews.'],
      ['Do you work outside San Diego?', 'Yes. Local search work is done remotely for businesses anywhere in the US.'],
    ],
  },
];
