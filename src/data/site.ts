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
};

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export const projects = [
  { name: 'bronson.co.za', tag: 'Studio · brand + Astro site', url: 'https://bronson.co.za', color: 'var(--night)', ink: 'var(--on-night)' },
  { name: 'jhbdrivingschool.co.za', tag: 'Client · Astro + Care', url: 'https://jhbdrivingschool.co.za', color: 'var(--teal)', ink: 'var(--on-color)' },
  { name: 'stemcelltreatmentnearme.com', tag: 'Client · WordPress + Divi + Care', url: 'https://stemcelltreatmentnearme.com', color: 'var(--sun)', ink: 'var(--on-color)' },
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
