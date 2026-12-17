import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import { processSteps, promises, whyAndProcessCopy } from '@/content/process';
import { Section } from '@/components/layout/Section';
import { OrbitalBackdrop } from '@/components/layout/OrbitalBackdrop';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Body } from '@/components/ui/Body';
import { Placeholder } from '@/components/ui/Placeholder';
import { PromiseCard } from '@/components/ui/PromiseCard';
import { ProcessStep } from '@/components/ui/ProcessStep';
import { Emblem } from '@/components/brand/Emblem';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildAboutJsonLd, canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/about');

export const metadata: Metadata = {
  title: 'About | Zoryx Studios',
  description:
    'Zoryx Studios helps small and growing businesses look credible online and turn visitors into customers.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'About | Zoryx Studios',
    description:
      'Zoryx Studios helps small and growing businesses look credible online and turn visitors into customers.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildAboutJsonLd()} />
      <div className="bg-light-surface floating-gutter">
        <Section
          tone="dark"
          padded={false}
          labelledBy="about-hero-title"
          className="floating-dark-shell rounded-[20px] md:rounded-[26px] pt-[116px] pb-section-md overflow-hidden"
          backdrop={<OrbitalBackdrop />}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
            <div className="max-w-[780px] flex flex-col gap-gutter-lg">
              <Eyebrow variant="pill" tone="dark" emphasis="secondary">
                {siteContent.about.eyebrow}
              </Eyebrow>
              <DisplayHeading id="about-hero-title" as="h1" size="display-lg" tone="dark">
                {siteContent.about.pageTitle}
              </DisplayHeading>
            </div>
            <Body size="body-lg" tone="dark" className="max-w-[38ch] lg:text-right">
              {siteContent.about.pageLead}
            </Body>
          </div>
        </Section>
      </div>

      <Section tone="light" bordered labelledBy="about-story-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Eyebrow tone="light">Our story</Eyebrow>
            <Heading
              id="about-story-heading"
              as="h2"
              size="headline-md"
              tone="light"
              className="mt-gutter-sm"
            >
              One team from build to growth
            </Heading>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            {siteContent.about.paragraphs.map((paragraph) => (
              <Body key={paragraph} size="body-lg" tone="light" emphasis="secondary">
                {paragraph}
              </Body>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="light" labelledBy="about-founder-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-4">
            <div className="aspect-[4/5] rounded-lg bg-light-surface-variant border border-light-outline flex items-center justify-center">
              <Emblem size={72} tone="on-light" />
            </div>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <Eyebrow tone="light">Leadership</Eyebrow>
            <Heading id="about-founder-heading" as="h2" size="headline-md" tone="light">
              {siteContent.about.founder.name ?? 'Founder'}
            </Heading>
            {siteContent.about.founder.title ? (
              <Body size="body-md" tone="light" emphasis="muted">
                {siteContent.about.founder.title}
              </Body>
            ) : (
              <Placeholder tone="light">Founder name, title, photo, and bio</Placeholder>
            )}
            {siteContent.about.founder.bio ? (
              <Body size="body-lg" tone="light" emphasis="secondary">
                {siteContent.about.founder.bio}
              </Body>
            ) : null}
            {siteContent.about.teamNote ? (
              <Body size="body-md" tone="light" emphasis="muted">
                {siteContent.about.teamNote}
              </Body>
            ) : (
              <Placeholder tone="light">Team details or founder-led note</Placeholder>
            )}
          </div>
        </div>
      </Section>

      <Section tone="grey" labelledBy="about-promises-heading">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow={whyAndProcessCopy.aboutHeading}
            title={whyAndProcessCopy.title}
            note={<Placeholder tone="grey">Confirm promises</Placeholder>}
            tone="grey"
            titleId="about-promises-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {promises.map((promise) => (
              <PromiseCard key={promise.index} promise={promise} />
            ))}
          </div>
        </div>
      </Section>

      <Section tone="light" bordered labelledBy="about-process-heading">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Process"
            title="How every project moves forward"
            tone="light"
            titleId="about-process-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg pt-gutter-lg border-t border-light-outline">
            {processSteps.map((step) => (
              <ProcessStep key={step.index} step={step} />
            ))}
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
