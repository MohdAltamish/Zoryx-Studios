import { features } from './site';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  todoHint?: string;
}

const baseFaqItems: FaqItem[] = [
  {
    id: 'who-for',
    question: 'Who do you build websites for?',
    answer:
      'Owners of small and growing businesses, including local retailers, direct-to-consumer brands, service businesses, clinics, restaurants, and early-stage startups.',
  },
  {
    id: 'pricing-work',
    question: 'How does pricing work?',
    answer:
      'We use one-time project fees for website and store builds, and monthly retainers for ongoing marketing and maintenance. You get a clear scope, timeline, and price before work starts.',
  },
  ...(features.freeAudit
    ? [
        {
          id: 'free-audit',
          question: 'Do you offer a free website audit?',
          answer:
            'Send us your current website address and we will share clear, practical feedback.',
        },
      ]
    : []),
  {
    id: 'timeline',
    question: 'How long does a project take?',
    answer: 'We agree the timeline with you in writing before work starts.',
    todoHint: 'typical range',
  },
  {
    id: 'maintenance',
    question: 'Do you keep looking after the site after launch?',
    answer: 'Yes. Maintenance and support covers updates, fixes, and ongoing improvements.',
  },
];

export const faqItems: readonly FaqItem[] = baseFaqItems;
