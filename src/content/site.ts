export const features = {
  work: true,
  freeAudit: false,
  budgetField: false,
  prices: false,
  intro: true,
  socials: false,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const siteContent = {
  name: 'Zoryx Studios',
  shortName: 'Zoryx',
  slogan: 'The Future, By Design.',
  trustLine: 'Crafted with care. Delivered as promised. Built for growth.',
  shortDescription:
    'Zoryx Studios is a web agency that designs and builds websites and online stores for growing businesses, then helps them get customers through SEO and performance marketing.',
  copyright: `Zoryx Studios © ${new Date().getFullYear()}. The Future, By Design.`,
  skipLink: 'Skip to main content',
  introSkip: 'Skip intro',
  ctas: {
    primary: 'Start a project',
    secondaryHero: 'See our services',
    secondaryFinal: 'Get a free website audit',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    ...(features.work ? [{ label: 'Work', href: '/work' }] : []),
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
  contact: {
    email: null as string | null,
    whatsapp: null as string | null,
    location: null as string | null,
    linkedin: null as string | null,
    instagram: null as string | null,
    responseTime: null as string | null,
  },
  hero: {
    eyebrows: ['Strategy first', 'Clear scope & pricing', 'Zoryx Studios'] as const,
    headlineLines: ['Crafted with care.', 'Delivered as promised.', 'Built for growth.'] as const,
    supportingLine:
      'We design and build websites and online stores for growing businesses, then help you win customers through SEO and performance marketing.',
  },
  whoWeAre: {
    eyebrow: 'Who we are',
    title: 'Most businesses do not need more tools. They need one reliable team.',
    body: 'Zoryx Studios builds the website, sets up the online store, and brings in the right traffic, so you can focus on running your business.',
    marqueeLabel: 'Our capabilities',
    capabilities: [
      'Website Design & Development',
      'Shopify & WooCommerce Stores',
      'Meta & Google Ads',
      'Search Engine Optimization',
      'Branding & Visual Identity',
      'Maintenance & Support',
    ] as const,
  },
  about: {
    eyebrow: 'About Zoryx Studios',
    homeTitle: 'Good businesses deserve great websites. We build yours.',
    pageTitle: 'Good businesses deserve great websites.',
    pageLead: 'We build yours.',
    paragraphs: [
      'Zoryx Studios helps small and growing businesses look credible online and turn visitors into customers.',
      "Most businesses don't need more tools. They need one team that can build the website, set up the store, and bring in the right traffic. That is what we do.",
    ] as const,
    founder: {
      name: null as string | null,
      title: null as string | null,
      bio: null as string | null,
      photo: null as string | null,
    },
    teamNote: null as string | null,
    moreLinkLabel: 'More about us',
  },
  finalCta: {
    eyebrow: 'Get started',
    title: "Launching a new brand or upgrading an old website? Let's talk.",
    workTitle: "Have a project in mind? Let's talk.",
  },
  footer: {
    heading: 'Have a project in mind?',
    text: 'The Future, By Design. Tell us about your business and what you want to build.',
    privacyLabel: 'Privacy Policy',
    termsLabel: 'Terms',
  },
  notFound: {
    eyebrow: '404',
    title: 'Page not found',
    body: 'That page does not exist or has moved.',
    homeCta: 'Back to home',
    contactCta: 'Contact us',
  },
} as const;
