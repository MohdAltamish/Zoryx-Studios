import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Placeholder } from '@/components/ui/Placeholder';
import { canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/privacy');

export const metadata: Metadata = {
  title: 'Privacy Policy | Zoryx Studios',
  description: 'How Zoryx Studios collects and uses information from the contact form and website.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'Privacy Policy | Zoryx Studios',
    description:
      'How Zoryx Studios collects and uses information from the contact form and website.',
    url: '/privacy',
  },
};

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'contact-form', title: 'Contact form information' },
  { id: 'analytics', title: 'Analytics and cookies' },
  { id: 'contact-details', title: 'Data controller contact' },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <Section
        tone="dark"
        padded={false}
        labelledBy="privacy-title"
        className="min-h-[320px] flex flex-col justify-end pt-[132px] pb-section-md"
      >
        <div className="max-w-[780px] flex flex-col gap-gutter-md">
          <Eyebrow tone="dark">Legal</Eyebrow>
          <DisplayHeading id="privacy-title" as="h1" size="display-md" tone="dark">
            Privacy Policy
          </DisplayHeading>
          <Body size="body-md" tone="dark" emphasis="muted">
            Last updated: 2026-12-17
          </Body>
        </div>
      </Section>

      <Section tone="light" labelledBy="privacy-content-heading">
        <h2 id="privacy-content-heading" className="sr-only">
          Privacy details
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-gutter-sm">
            <Eyebrow tone="light">Contents</Eyebrow>
            <nav aria-label="Privacy Policy sections" className="flex flex-col gap-gutter-xs">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="font-body text-body-md text-light-muted hover:text-light-primary py-0.5"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 flex flex-col gap-section-sm">
            <Placeholder tone="light">
              Legal text pending owner and counsel review before launch
            </Placeholder>

            <section id="overview" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Overview
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                Zoryx Studios collects only the information needed to respond to project enquiries
                sent through this website.
              </Body>
            </section>

            <section id="contact-form" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Contact form information
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                When you submit the enquiry form, your name, email address, optional business name,
                selected service, and project message are sent to our inbox so we can reply.
              </Body>
            </section>

            <section id="analytics" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Analytics and cookies
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                This site does not set advertising cookies. If cookieless analytics are enabled, no
                personal data from enquiry forms is ever shared with analytics.
              </Body>
            </section>

            <section id="contact-details" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Data controller contact
              </Heading>
              <Placeholder tone="light">
                Legal entity name, registered address, and privacy contact email
              </Placeholder>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
