import { siteContent } from '@/content/site';
import { services } from '@/content/services';
import { faqItems } from '@/content/faq';

export function getSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const exampleDomain = ['.', 'example'].join('');
  if (!raw || raw.includes('[TODO') || raw.includes(exampleDomain)) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return null;
  }
}

export function canonicalFor(path: string): { canonical: string } | undefined {
  return getSiteUrl() ? { canonical: path } : undefined;
}

export function isPreviewEnv(): boolean {
  return process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_IS_PREVIEW === '1';
}

export function buildOrganizationJsonLd(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  const sameAs = [siteContent.contact.linkedin, siteContent.contact.instagram].filter(
    (u): u is string => Boolean(u),
  );

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteContent.name,
    alternateName: siteContent.shortName,
    slogan: siteContent.slogan,
    description: siteContent.shortDescription,
  };

  if (siteUrl) {
    schema.url = siteUrl;
    schema.logo = `${siteUrl}/icon-512.png`;
  }
  if (siteContent.contact.email) {
    schema.email = siteContent.contact.email;
  }
  if (siteContent.contact.location) {
    schema.address = {
      '@type': 'PostalAddress',
      addressLocality: siteContent.contact.location,
    };
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function buildHomeJsonLd(): Array<Record<string, unknown>> {
  const siteUrl = getSiteUrl();
  const graphs: Array<Record<string, unknown>> = [buildOrganizationJsonLd()];

  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteContent.name,
  };
  if (siteUrl) {
    website.url = siteUrl;
  }
  graphs.push(website);

  const confirmedFaqs = faqItems.filter((item) => !item.todoHint);
  if (confirmedFaqs.length > 0) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: confirmedFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return graphs;
}

export function buildServicesJsonLd(): Array<Record<string, unknown>> {
  const siteUrl = getSiteUrl();
  return services.map((service) => {
    const entry: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: {
        '@type': 'Organization',
        name: siteContent.name,
      },
    };
    if (siteUrl) {
      entry.url = `${siteUrl}/services#${service.slug}`;
    }
    return entry;
  });
}

export function buildAboutJsonLd(): Array<Record<string, unknown>> {
  const siteUrl = getSiteUrl();
  const aboutPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About | ${siteContent.name}`,
    description: siteContent.about.paragraphs[0],
  };
  if (siteUrl) {
    aboutPage.url = `${siteUrl}/about`;
  }

  const graphs: Array<Record<string, unknown>> = [aboutPage];
  if (siteContent.about.founder.name) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteContent.about.founder.name,
      ...(siteContent.about.founder.title ? { jobTitle: siteContent.about.founder.title } : {}),
      worksFor: {
        '@type': 'Organization',
        name: siteContent.name,
      },
    });
  }
  return graphs;
}

export function buildContactJsonLd(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact | ${siteContent.name}`,
    description:
      'Tell us about your project. Zoryx Studios will reply with questions or a time to talk.',
    ...(siteUrl ? { url: `${siteUrl}/contact` } : {}),
  };
}
