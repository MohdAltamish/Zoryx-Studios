export type ServiceSlug =
  'website' | 'ecommerce' | 'performance-marketing' | 'seo' | 'branding' | 'maintenance';

export interface ServiceItem {
  index: string;
  slug: ServiceSlug;
  title: string;
  shortLabel: string;
  description: string;
  tags: readonly [string, string, string];
  what: string;
  who: string;
  included: readonly string[];
  hasTodoIncluded?: boolean;
}

export const servicesSectionCopy = {
  eyebrow: 'What we do',
  title: 'Everything your business needs online',
  pageEyebrow: 'Services',
  pageLead:
    'Zoryx Studios designs and builds websites and online stores for growing businesses, then helps them get customers through SEO and performance marketing.',
  allServicesLink: 'See all services',
  ctaLabel: 'Start a project',
} as const;

export const services: readonly ServiceItem[] = [
  {
    index: '01',
    slug: 'website',
    title: 'Website Design & Development',
    shortLabel: 'Web Design',
    description: 'Custom, fast, mobile-first websites built around your business goals.',
    tags: ['Custom UI', 'Mobile-first', 'Fast loading'],
    what: 'A custom, fast, mobile-first website built around your business goals, not a generic template.',
    who: 'Businesses with no website, or an old one that brings in no enquiries.',
    included: [
      'Custom design',
      'Mobile-first build',
      'Fast loading',
      'SEO basics and clean URLs',
      'Launch testing across devices',
    ],
  },
  {
    index: '02',
    slug: 'ecommerce',
    title: 'E-Commerce Store Setup',
    shortLabel: 'E-Commerce',
    description:
      'Online stores on Shopify or WooCommerce, structured to turn visitors into buyers.',
    tags: ['Shopify', 'WooCommerce', 'Checkout flow'],
    what: 'An online store on Shopify or WooCommerce, set up so visitors can browse and buy with ease.',
    who: 'Retailers and direct-to-consumer brands that want to sell online.',
    included: [
      'Store setup on Shopify or WooCommerce',
      'Product and checkout flow',
      'Mobile-first storefront',
      'Launch testing',
    ],
  },
  {
    index: '03',
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    shortLabel: 'Performance Ads',
    description:
      'Paid campaigns on Meta and Google Ads, with reporting focused on leads and sales.',
    tags: ['Meta Ads', 'Google Ads', 'Lead tracking'],
    what: 'Paid campaigns on Meta and Google Ads, reported in leads and sales.',
    who: 'Businesses with a website or store that need steady enquiries and orders.',
    included: [
      'Meta Ads campaigns',
      'Google Ads campaigns',
      'Lead and sales tracking',
      'Reporting focused on leads and sales',
    ],
  },
  {
    index: '04',
    slug: 'seo',
    title: 'SEO',
    shortLabel: 'SEO',
    description:
      'Helping businesses get found on search engines, with clean structure and technical basics.',
    tags: ['On-page SEO', 'Clean URLs', 'Search visibility'],
    what: 'Making your business easier to find on search engines.',
    who: 'Businesses that want people to find them without paying for every click.',
    included: [
      'On-page SEO',
      'Clean URLs and site structure',
      'Technical basics',
      'Search visibility reporting',
    ],
    hasTodoIncluded: true,
  },
  {
    index: '05',
    slug: 'branding',
    title: 'Branding & Visual Identity',
    shortLabel: 'Branding',
    description:
      'Logos, color palettes, and brand guidelines that make your business look trustworthy.',
    tags: ['Logos', 'Color systems', 'Guidelines'],
    what: 'A logo, color palette, and brand guidelines that make your business look trustworthy.',
    who: 'New businesses and growing brands that look inconsistent or dated.',
    included: ['Logo design', 'Color system', 'Brand guidelines'],
  },
  {
    index: '06',
    slug: 'maintenance',
    title: 'Website Maintenance & Support',
    shortLabel: 'Maintenance',
    description: 'Updates, fixes, and ongoing improvements so your site stays fast and reliable.',
    tags: ['Updates', 'Fixes', 'Ongoing care'],
    what: 'Updates, fixes, and ongoing improvements so your site stays fast and reliable.',
    who: 'Businesses that want their site looked after by the team that built it.',
    included: ['Updates', 'Fixes', 'Ongoing improvements', 'Monthly retainer'],
  },
];

export const serviceOptions = [
  ...services.map((s) => ({ slug: s.slug, label: s.title })),
  { slug: 'unsure', label: 'Not sure yet' },
] as const;
