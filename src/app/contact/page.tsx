import type { Metadata } from 'next';
import { features, siteContent } from '@/content/site';
import { contactCopy } from '@/content/contact';
import { Section } from '@/components/layout/Section';
import { OrbitalBackdrop } from '@/components/layout/OrbitalBackdrop';
import { MotionGridBackdrop } from '@/components/ui/MotionGraphics';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Placeholder } from '@/components/ui/Placeholder';
import { FormCard } from '@/components/forms/FormCard';
import { ContactForm } from '@/components/forms/ContactForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildContactJsonLd, canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/contact');

export const metadata: Metadata = {
  title: 'Contact | Zoryx Studios',
  description:
    'Tell us about your project. Zoryx Studios will reply with questions or a time to talk.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'Contact | Zoryx Studios',
    description:
      'Tell us about your project. Zoryx Studios will reply with questions or a time to talk.',
    url: '/contact',
  },
};

interface ContactPageProps {
  searchParams: Promise<{
    service?: string;
    sent?: string;
    error?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = typeof params.service === 'string' ? params.service : undefined;
  const initialSent = params.sent === '1';
  const initialError = typeof params.error === 'string' ? params.error : undefined;

  const showPlaceholders =
    process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS === '1';

  return (
    <>
      <JsonLd data={buildContactJsonLd()} />
      <div className="bg-light-surface floating-gutter">
        <Section
          tone="dark"
          padded={false}
          labelledBy="contact-hero-title"
          className="floating-dark-shell rounded-[20px] md:rounded-[26px] min-h-[340px] flex flex-col justify-end pt-[116px] pb-section-md overflow-hidden"
          backdrop={<OrbitalBackdrop />}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
            <div className="max-w-[780px] flex flex-col gap-gutter-md">
              <Eyebrow variant="pill" tone="dark" emphasis="secondary">
                {contactCopy.eyebrow}
              </Eyebrow>
              <DisplayHeading id="contact-hero-title" as="h1" size="display-lg" tone="dark">
                {contactCopy.title}
              </DisplayHeading>
            </div>
            <Body size="body-lg" tone="dark" className="max-w-[38ch] lg:text-right">
              {contactCopy.lead}
            </Body>
          </div>
        </Section>
      </div>

      <Section
        tone="light"
        labelledBy="contact-form-section-heading"
        className="overflow-hidden"
        backdrop={<MotionGridBackdrop tone="light" />}
      >
        <h2 id="contact-form-section-heading" className="sr-only">
          Enquiry details and form
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              {siteContent.contact.email || showPlaceholders ? (
                <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eyebrow tone="light">Email</Eyebrow>
                  {siteContent.contact.email ? (
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="font-body text-body-lg text-light-primary hover:text-accent-on-light"
                    >
                      {siteContent.contact.email}
                    </a>
                  ) : (
                    <Placeholder tone="light">Email</Placeholder>
                  )}
                </div>
              ) : null}

              {siteContent.contact.whatsapp || showPlaceholders ? (
                <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eyebrow tone="light">WhatsApp</Eyebrow>
                  {siteContent.contact.whatsapp ? (
                    <a
                      href={siteContent.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-lg text-light-primary hover:text-accent-on-light"
                    >
                      Message on WhatsApp
                    </a>
                  ) : (
                    <Placeholder tone="light">WhatsApp</Placeholder>
                  )}
                </div>
              ) : null}

              {siteContent.contact.location || showPlaceholders ? (
                <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eyebrow tone="light">Location</Eyebrow>
                  {siteContent.contact.location ? (
                    <Body size="body-lg" tone="light" emphasis="primary">
                      {siteContent.contact.location}
                    </Body>
                  ) : (
                    <Placeholder tone="light">City, country</Placeholder>
                  )}
                </div>
              ) : null}

              {(features.socials && siteContent.contact.linkedin) || showPlaceholders ? (
                <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eyebrow tone="light">LinkedIn</Eyebrow>
                  {features.socials && siteContent.contact.linkedin ? (
                    <a
                      href={siteContent.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-lg text-light-primary hover:text-accent-on-light"
                    >
                      Zoryx Studios on LinkedIn
                    </a>
                  ) : (
                    <Placeholder tone="light">LinkedIn</Placeholder>
                  )}
                </div>
              ) : null}

              {siteContent.contact.responseTime || showPlaceholders ? (
                <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eyebrow tone="light">Response time</Eyebrow>
                  {siteContent.contact.responseTime ? (
                    <Body size="body-lg" tone="light" emphasis="primary">
                      {siteContent.contact.responseTime}
                    </Body>
                  ) : (
                    <Placeholder tone="light">Response time</Placeholder>
                  )}
                </div>
              ) : null}
            </div>

            <div className="card-light-glass rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <Heading as="h3" size="title-lg" tone="light">
                {contactCopy.nextStepsTitle}
              </Heading>
              <ol className="flex flex-col gap-gutter-md">
                {contactCopy.nextSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-gutter-md">
                    <span className="font-label text-label-md text-accent-on-light pt-1">
                      0{idx + 1}
                    </span>
                    <Body size="body-md" tone="light" emphasis="secondary">
                      {step}
                    </Body>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <FormCard>
              <ContactForm
                initialService={initialService}
                initialSent={initialSent}
                initialError={initialError}
              />
            </FormCard>

            {siteContent.contact.email || showPlaceholders ? (
              <p className="font-body text-body-md text-light-muted">
                Prefer email?{' '}
                {siteContent.contact.email ? (
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="underline text-light-primary hover:text-accent-on-light"
                  >
                    {siteContent.contact.email}
                  </a>
                ) : (
                  <Placeholder tone="light">email</Placeholder>
                )}
              </p>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
