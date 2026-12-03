import { site } from './site';
import type { FaqItem } from '../components/Faq.astro';

export const faqSchema = (items: FaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const serviceSchema = (name: string, description: string, offers: { name: string; price: number }[] = []) => ({
  '@type': 'Service',
  name,
  description,
  provider: { '@id': `${site.url}/#organization` },
  areaServed: ['Costa Rica', 'South Africa', 'Worldwide'],
  ...(offers.length && {
    offers: offers.map((o) => ({ '@type': 'Offer', name: o.name, price: o.price, priceCurrency: 'USD' })),
  }),
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: new URL(it.path, site.url).href,
  })),
});
