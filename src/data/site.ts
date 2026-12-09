// One place for facts and prices used across pages. Prices mirror the
// "Misterio Studio Pricing Model" sheet; change them here and every page follows.

export const site = {
  name: 'Misterio Studio',
  url: 'https://misterio.bronson.co.za',
  founder: 'Bronson Harrington',
  founderUrl: 'https://bronson.co.za',
  legalStatus: 'Sole proprietor',
  address: {
    street: 'Hacienda Paraiso, Piedades',
    locality: 'Santa Ana',
    region: 'San José',
    postalCode: '10905',
    country: 'Costa Rica',
    countryCode: 'CR',
  },
  // Enquiries: FormSubmit emails every form post to this address.
  email: 'im@bronson.co.za',
  // Support requests and complaints from clients.
  supportEmail: 'support@bronson.co.za',
  phone: '+506 6182-5718',
  phoneHref: 'tel:+50661825718',
  whatsapp: 'https://wa.me/50661825718',
  paymentMethods: ['Bank transfer', 'Wise', 'Cryptocurrency'],
  sameAs: [
    'https://bronson.co.za',
    'https://www.linkedin.com/in/bronsonharrington/',
    'https://www.youtube.com/@MisterioStudios',
  ],
};

export const nav = [
  { label: 'Studio', href: '/studio/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Notes', href: '/notes/' },
  { label: 'About', href: '/about/' },
];

export const prices = {
  roadmap: 350,
  brandStarter: 1200,
  brandKit: 2500,
  landing: { standalone: 1200, onCare: 600 },
  astroStarter: { standalone: 3500, onCare: 1500 },
  astroPro: { standalone: 6500, onCare: 3000 },
  wpStarter: { standalone: 4000, onCare: 2000 },
  wpPro: { standalone: 7500, onCare: 3500 },
  waas: { setup: 500, astro: 249, wp: 349, termMonths: 24 },
  handover: 750,
  hourly: 95,
  care: { astro: 149, wp: 249 },
  careSeo: { astro: 849, wp: 949 },
  growth: { astro: 1750, wp: 1850 },
  designSub: 1500,
  divi: { simple: 500, standard: 950 },
};

// Limited-time offer. Expiry is enforced at build time and in the browser
// (see OfferExpiry in Base.astro), so it switches off on its own after the deadline.
export const offer = {
  name: 'Founding Five',
  href: '/founding-five/',
  spots: 5,
  endsLabel: '31 December 2026',
  // End of 31 Dec 2026 in Costa Rica (UTC-6).
  endsAt: '2027-01-01T06:00:00Z',
  carePlanDiscount: 15,
};
export const offerLive = () => Date.now() < Date.parse(offer.endsAt);

// "Gift a Website" nomination giveaway. The form hides itself after closesAt
// (at build time and in the browser), so it switches off without a rebuild.
export const giveaway = {
  name: 'Gift a Website',
  href: '/gift-a-website/',
  rulesHref: '/gift-a-website/rules/',
  opensLabel: '9 December 2026',
  closesLabel: '31 December 2026',
  // End of 31 Dec 2026 in Costa Rica (UTC-6).
  closesAt: '2027-01-01T06:00:00Z',
  shortlistLabel: '5 January 2027',
  voteClosesLabel: '11 January 2027',
  winnerLabel: '13 January 2027',
};
export const nominationsOpen = () => Date.now() < Date.parse(giveaway.closesAt);

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export const projects = [
  { name: 'bronson.co.za', tag: 'Studio · brand + Astro site', url: 'https://bronson.co.za', color: 'var(--night)', ink: 'var(--on-night)' },
  { name: 'jhbdrivingschool.co.za', tag: 'Client · Astro + Care', url: 'https://jhbdrivingschool.co.za', color: 'var(--teal)', ink: 'var(--on-color)' },
  { name: 'stemcelltreatmentnearme.com', tag: 'Client · WordPress + Divi + Care', url: 'https://stemcelltreatmentnearme.com', color: 'var(--sun)', ink: 'var(--on-color)' },
];

// Tools and games built in the studio's lab, shown on the Projects page.
export const labProjects = [
  { name: 'Tarot Card of the Day', tag: 'Lab · browser game', url: 'https://tarot.bronson.co.za', color: 'var(--orange)', ink: 'var(--on-color)',
    body: 'A slot-machine game that draws a major arcana card and its reading. One HTML file, no dependencies.' },
  { name: 'MyLedger', tag: 'Lab · local-first web app', url: 'https://github.com/Gnuboss/myledger', color: 'var(--sun)', ink: 'var(--on-color)',
    body: 'Quotes and invoices that run entirely in the browser: clients, line items, tax, PDF export and JSON backup. No server, no account.' },
  { name: 'Logbook', tag: 'Lab · browser app', url: 'https://github.com/Gnuboss/logbook-job-tracker', color: 'var(--teal)', ink: 'var(--on-color)',
    body: 'A private job application tracker with resume versions and a "fog index" showing how many applications have gone silent.' },
  { name: 'GhostDeck', tag: 'Lab · Node.js + macOS', url: 'https://github.com/Gnuboss/ghostdeck', color: 'var(--night)', ink: 'var(--on-night)',
    body: 'A retro hardware-style remote: control your Mac\'s volume and playback from any phone on the same Wi-Fi.' },
  { name: 'Feral Monkey Systems', tag: 'Lab · digital sticker pack', url: 'https://musetechpublishing.gumroad.com/l/feral-monkey-digital-sticker-pack', color: 'var(--orange-deep)', ink: 'var(--on-brand)',
    body: 'Ten reaction stickers for the chronically online, starring The Builder, The Analyst, The Scroller, The Void and The Ghosted. Transparent PNGs for iMessage, WhatsApp, Telegram and Slack.',
    cta: 'Buy on Gumroad · $10' },
];

// Every public page, grouped. Drives the HTML sitemap page.
export const siteMap = [
  { group: 'Studio', links: [
    { label: 'Home', href: '/' },
    { label: 'Studio services', href: '/studio/' },
    { label: 'Branding and graphic design', href: '/studio/branding/' },
    { label: 'Websites', href: '/studio/websites/' },
    { label: 'Landing pages', href: '/studio/landing-pages/' },
    { label: 'Care', href: '/studio/care/' },
    { label: 'SEO', href: '/studio/seo/' },
  ] },
  { group: 'Specialist services and guides', links: [
    { label: 'WordPress web design, Costa Rica', href: '/wordpress-web-design-costa-rica/' },
    { label: 'Divi 5 migration', href: '/divi-5-migration/' },
    { label: 'What does a website care plan cost?', href: '/website-care-plan-cost/' },
  ] },
  { group: 'Work with us', links: [
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Website & Growth Roadmap', href: '/start/' },
    { label: 'Founding Five launch offer', href: '/founding-five/' },
    { label: 'Gift a Website: nominate someone', href: '/gift-a-website/' },
    { label: 'Gift a Website: official rules', href: '/gift-a-website/rules/' },
    { label: 'Contact', href: '/contact/' },
  ] },
  { group: 'About', links: [
    { label: 'About Misterio Studio', href: '/about/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Notes', href: '/notes/' },
  ] },
];

export const legalPages = [
  { label: 'Website terms of use', href: '/legal/terms/' },
  { label: 'Client service agreement', href: '/legal/service-terms/' },
  { label: 'Privacy policy', href: '/legal/privacy/' },
  { label: 'Cookie policy', href: '/legal/cookies/' },
  { label: 'Supplier information (ECTA s43)', href: '/legal/disclosures/' },
  { label: 'PAIA manual', href: '/legal/paia-manual/' },
  { label: 'Payments, cancellations and refunds', href: '/legal/payments-refunds/' },
  { label: 'Accessibility statement', href: '/legal/accessibility/' },
];
