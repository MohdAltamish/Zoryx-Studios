export interface PromiseItem {
  index: string;
  title: string;
  text: string;
}

export interface ProcessStepItem {
  index: string;
  title: string;
  text: string;
}

export const whyAndProcessCopy = {
  eyebrow: 'Why Zoryx',
  title: 'Good businesses deserve great websites',
  aboutHeading: 'How we work',
} as const;

export const promises: readonly PromiseItem[] = [
  {
    index: '01',
    title: 'Clear upfront scope',
    text: 'Clear scope, timeline, and pricing before work starts.',
  },
  {
    index: '02',
    title: 'Goal-built design',
    text: 'Design built around your business goals, not generic templates.',
  },
  {
    index: '03',
    title: 'Fast and mobile-first',
    text: 'Fast, mobile-first websites made for everyday customers.',
  },
  {
    index: '04',
    title: 'Real metrics',
    text: 'Reporting focused on leads and sales, not vanity metrics.',
  },
];

export const processSteps: readonly ProcessStepItem[] = [
  {
    index: '01',
    title: 'Discover',
    text: 'We learn your goals and audience, then agree the scope in writing.',
  },
  {
    index: '02',
    title: 'Design',
    text: 'We shape clear messaging, layout, and visual identity.',
  },
  {
    index: '03',
    title: 'Build',
    text: 'We build a fast, accessible website or online store.',
  },
  {
    index: '04',
    title: 'Launch',
    text: 'We test on every device, set up SEO basics, and go live.',
  },
  {
    index: '05',
    title: 'Grow',
    text: 'We bring in the right traffic through SEO and paid campaigns.',
  },
];
