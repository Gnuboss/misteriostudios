// Section outlines for the legal pages. The wording must be written and reviewed
// by an attorney before launch; until then each page shows a draft notice and is noindexed.

export interface LegalPage {
  slug: string;
  title: string;
  summary: string;
  sections: string[];
}

export const legal: LegalPage[] = [
  {
    slug: 'terms',
    title: 'Website terms of use',
    summary: 'The rules for using this website.',
    sections: ['Who we are', 'Using this website', 'Intellectual property', 'Links to other sites', 'Limitation of liability', 'Governing law', 'Changes to these terms', 'Contact'],
  },
  {
    slug: 'service-terms',
    title: 'Client service agreement',
    summary: 'The terms for builds, Care plans and other services.',
    sections: ['Scope and deliverables', 'Quotes and payment', 'Minimum terms for Care and Website as a Service', 'Site ownership and licences', 'Handover when leaving Care', 'Client responsibilities', 'Cancellation', 'Liability', 'Governing law'],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    summary: 'What personal information we collect, why, and your rights (POPIA and GDPR).',
    sections: ['Who is responsible (information officer: Bronson Harrington)', 'What we collect: forms, analytics, client records', 'Why we collect it', 'How long we keep it', 'Who we share it with (hosting, email, CRM)', 'Cross-border transfers', 'Your rights', 'How to complain', 'Contact'],
  },
  {
    slug: 'cookies',
    title: 'Cookie policy',
    summary: 'Which cookies this site uses and how to control them.',
    sections: ['What cookies are', 'Cookies we use', 'Analytics', 'Your choices', 'Changes'],
  },
  {
    slug: 'paia-manual',
    title: 'PAIA manual',
    summary: 'How to request access to records under the Promotion of Access to Information Act.',
    sections: ['Contact details of the head of the business', 'Guide on how to use PAIA', 'Records held', 'Records available without a request', 'How to make a request', 'Fees', 'Processing of personal information (POPIA)', 'Availability of this manual'],
  },
  {
    slug: 'payments-refunds',
    title: 'Payments, cancellations and refunds',
    summary: 'Deposits, billing, annual prepay and refunds.',
    sections: ['Deposits and milestone billing', 'Monthly plans and annual prepay', 'Late payment', 'Cancelling a monthly plan', 'Refunds', 'Cooling-off rights where they apply'],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility statement',
    summary: 'Our accessibility target and how to report a problem.',
    sections: ['Our target: WCAG 2.2 AA', 'What we have done', 'Known gaps', 'Report a problem'],
  },
];
