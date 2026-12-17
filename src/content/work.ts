export interface WorkItem {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: readonly string[];
  imageBase: string;
  alt: string;
  isConcept: true;
  href: string;
}

export const workSectionCopy = {
  eyebrow: 'Selected concepts',
  title: 'Websites that win customers',
  caption:
    'These are concept projects that show how we work. Real client work will appear here as it launches.',
  seeAllLabel: 'See all work',
  pageEyebrow: 'Work',
  pageLead: 'Concept projects that show how we think and build.',
  honestyNote:
    'Every project here is labelled Concept. We will add real client work as it launches.',
} as const;

export const workItems: readonly WorkItem[] = [
  {
    slug: 'dtc-storefront',
    title: 'Direct-to-Consumer Storefront',
    subtitle: 'Shopify · Mobile-First Checkout',
    summary:
      'A conversion-focused Shopify storefront concept built around fast product discovery, clean variant selection, and a friction-free mobile checkout flow.',
    deliverables: [
      'Custom Shopify storefront architecture',
      'Mobile-first product & cart drawer UX',
      'Core Web Vitals & image optimization',
    ],
    imageBase: '/images/concepts/concept-storefront',
    alt: 'Concept e-commerce storefront design shown on a laptop',
    isConcept: true,
    href: '/contact?service=ecommerce',
  },
  {
    slug: 'local-retail-brand-system',
    title: 'Local Retail Brand System',
    subtitle: 'Branding · Guidelines · Web',
    summary:
      'A cohesive visual identity and web design system uniting packaging, print stationery, typography, and digital storefronts under one repeatable brand language.',
    deliverables: [
      'Brand mark, color & typography system',
      'Packaging & stationery print guidelines',
      'Responsive brand website & component kit',
    ],
    imageBase: '/images/concepts/concept-brand',
    alt: 'Concept brand identity and printed stationery arranged flat',
    isConcept: true,
    href: '/contact?service=branding',
  },
  {
    slug: 'service-business-growth-funnel',
    title: 'Service Business Growth Funnel',
    subtitle: 'SEO · Meta & Google Ads',
    summary:
      'An end-to-end acquisition system pairing technical SEO, structured service landing pages, and tracked Meta and Google Ads campaigns for qualified enquiries.',
    deliverables: [
      'Technical SEO & high-intent landing pages',
      'Conversion tracking & analytics instrumentation',
      'Paid search and social funnel structure',
    ],
    imageBase: '/images/concepts/concept-funnel',
    alt: 'Concept lead generation and SEO performance interface',
    isConcept: true,
    href: '/contact?service=performance-marketing',
  },
];
