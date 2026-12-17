export interface PackageItem {
  id: 'starter' | 'growth' | 'scale';
  index: string;
  name: string;
  description: string;
  includes: readonly [string, string, string];
  price: string | null;
  featured?: boolean;
}

export const packagesSectionCopy = {
  eyebrow: 'Ways to work with us',
  title: 'Clear pricing. On-time delivery. No surprises.',
  ctaLabel: 'Start a project',
  footnote:
    'One-time project fees for builds, monthly retainers for marketing and maintenance. Final prices are provided in a written proposal before work starts.',
} as const;

export const packages: readonly PackageItem[] = [
  {
    id: 'starter',
    index: '01',
    name: 'Starter',
    description: 'For businesses that need a credible, fast, mobile-first website.',
    includes: [
      'Custom website design and build',
      'SEO basics and clean URLs',
      'One-time project fee',
    ],
    price: null,
  },
  {
    id: 'growth',
    index: '02',
    name: 'Growth',
    description: 'A website and paid ads for brands ready to win customers consistently.',
    includes: [
      'Website design and development',
      'Meta and Google Ads campaigns',
      'Lead and sales-focused reporting',
    ],
    price: null,
    featured: true,
  },
  {
    id: 'scale',
    index: '03',
    name: 'Scale',
    description: 'An online store, paid ads, and retention for growing commerce brands.',
    includes: [
      'Shopify or WooCommerce store',
      'Performance marketing and SEO',
      'Ongoing maintenance and retention',
    ],
    price: null,
  },
];
