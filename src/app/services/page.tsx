import type { Metadata } from 'next';
import Link from 'next/link';
import { services, servicesSectionCopy } from '@/content/services';
import { packagesSectionCopy } from '@/content/packages';
import { processSteps } from '@/content/process';
import { faqItems } from '@/content/faq';
import { Section } from '@/components/layout/Section';
import { OrbitalBackdrop } from '@/components/layout/OrbitalBackdrop';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { Packages } from '@/components/home/Packages';
import { ProcessStep } from '@/components/ui/ProcessStep';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildServicesJsonLd, canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/services');

export const metadata: Metadata = {
  title: 'Services | Zoryx Studios',
  description:
    'Website design, online stores, SEO, performance marketing, branding, and ongoing support for growing businesses.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'Services | Zoryx Studios',
    description:
      'Website design, online stores, SEO, performance marketing, branding, and ongoing support for growing businesses.',
    url: '/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesJsonLd()} />
      <div className="bg-light-surface floating-gutter">
        <Section
          tone="dark"
          padded={false}
          labelledBy="services-hero-title"
          className="floating-dark-shell rounded-[20px] md:rounded-[26px] pt-[116px] pb-section-md overflow-hidden"
          backdrop={<OrbitalBackdrop />}
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
              <div className="max-w-[780px] flex flex-col gap-gutter-lg">
                <Eyebrow variant="pill" tone="dark" emphasis="secondary">
                  {servicesSectionCopy.pageEyebrow}
                </Eyebrow>
                <DisplayHeading id="services-hero-title" as="h1" size="display-lg" tone="dark">
                  {servicesSectionCopy.title}
                </DisplayHeading>
              </div>
              <Body size="body-lg" tone="dark" className="max-w-[38ch] lg:text-right">
                {servicesSectionCopy.pageLead}
              </Body>
            </div>

            <nav
              aria-label="Jump to service"
              className="flex flex-wrap gap-gutter-sm pt-gutter-md border-t border-white/10"
            >
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`#${service.slug}`}
                  className="font-label text-label-md uppercase px-gutter-md py-gutter-sm rounded-full btn-glass-dark text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift"
                >
                  {service.shortLabel}
                </Link>
              ))}
              <Link
                href="#packages"
                className="font-label text-label-md uppercase px-gutter-md py-gutter-sm rounded-full btn-glass-dark text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift"
              >
                Packages
              </Link>
            </nav>
          </div>
        </Section>
      </div>

      {services.map((service, index) => {
        const tone = index % 2 === 0 ? 'light' : 'grey';
        const isLast = index === services.length - 1;

        return (
          <Section
            key={service.slug}
            id={service.slug}
            tone={tone}
            bordered={isLast}
            labelledBy={`service-title-${service.slug}`}
            className="scroll-mt-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-gutter-xs">
                <Eyebrow tone={tone}>{service.index} / Service</Eyebrow>
              </div>

              <div className="lg:col-span-9 flex flex-col gap-gutter-xl">
                <Heading
                  id={`service-title-${service.slug}`}
                  as="h2"
                  size="headline-lg"
                  tone={tone}
                >
                  {service.title}
                </Heading>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pt-gutter-lg border-t border-light-outline">
                  <div className="flex flex-col gap-gutter-sm">
                    <Eyebrow tone={tone} emphasis="secondary">
                      What it is
                    </Eyebrow>
                    <Body size="body-md" tone={tone} emphasis="secondary">
                      {service.what}
                    </Body>
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <Eyebrow tone={tone} emphasis="secondary">
                      Who it is for
                    </Eyebrow>
                    <Body size="body-md" tone={tone} emphasis="secondary">
                      {service.who}
                    </Body>
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <Eyebrow tone={tone} emphasis="secondary">
                      What is included
                    </Eyebrow>
                    <ul className="flex flex-col gap-gutter-xs">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="font-body text-body-md text-light-secondary flex items-start gap-gutter-sm"
                        >
                          <span
                            className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {service.hasTodoIncluded ? (
                      <Placeholder tone={tone}>Confirm deliverables</Placeholder>
                    ) : null}
                  </div>
                </div>

                <div>
                  <Button variant="primary" href={`/contact?service=${service.slug}`}>
                    {servicesSectionCopy.ctaLabel}
                  </Button>
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      <Packages />

      <Section tone="light" bordered labelledBy="services-process-heading">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Process"
            title={packagesSectionCopy.eyebrow}
            tone="light"
            titleId="services-process-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg pt-gutter-lg border-t border-light-outline">
            {processSteps.map((step) => (
              <ProcessStep key={step.index} step={step} />
            ))}
          </div>
        </div>
      </Section>

      <Section tone="light" bordered labelledBy="services-faq-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <Eyebrow tone="light">Questions</Eyebrow>
            <Heading id="services-faq-heading" as="h2" size="headline-md" tone="light">
              Common questions
            </Heading>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqItems} />
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
