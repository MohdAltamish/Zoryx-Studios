import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { features } from '@/content/site';
import { workItems, workSectionCopy } from '@/content/work';
import { siteContent } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { OrbitalBackdrop } from '@/components/layout/OrbitalBackdrop';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Body } from '@/components/ui/Body';
import { WorkCard } from '@/components/ui/WorkCard';
import { FinalCta } from '@/components/home/FinalCta';
import { canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/work');

export const metadata: Metadata = {
  title: 'Work | Zoryx Studios',
  description:
    'Concept projects showing how Zoryx Studios designs and builds websites and online stores.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'Work | Zoryx Studios',
    description:
      'Concept projects showing how Zoryx Studios designs and builds websites and online stores.',
    url: '/work',
  },
};

export default function WorkPage() {
  if (!features.work) {
    redirect('/services');
  }

  return (
    <>
      <div className="bg-light-surface floating-gutter">
        <Section
          tone="dark"
          padded={false}
          labelledBy="work-hero-title"
          className="floating-dark-shell rounded-[20px] md:rounded-[26px] pt-[116px] pb-section-md overflow-hidden"
          backdrop={<OrbitalBackdrop />}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
            <div className="max-w-[780px] flex flex-col gap-gutter-lg">
              <Eyebrow variant="pill" tone="dark" emphasis="secondary">
                {workSectionCopy.pageEyebrow}
              </Eyebrow>
              <DisplayHeading id="work-hero-title" as="h1" size="display-lg" tone="dark">
                {workSectionCopy.title}
              </DisplayHeading>
            </div>
            <Body size="body-lg" tone="dark" className="max-w-[38ch] lg:text-right">
              {workSectionCopy.pageLead}
            </Body>
          </div>
        </Section>
      </div>

      <Section
        tone="light"
        bordered
        labelledBy="work-grid-heading"
        className="light-atmosphere-work overflow-hidden"
      >
        <h2 id="work-grid-heading" className="sr-only">
          Concept projects
        </h2>
        <div className="flex flex-col gap-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {workItems.map((work, idx) => (
              <WorkCard key={work.slug} work={work} priority={idx === 0} glowIndex={idx} />
            ))}
          </div>
          <div className="pt-gutter-lg border-t border-light-outline">
            <Body size="body-md" tone="light" emphasis="muted">
              {workSectionCopy.honestyNote}
            </Body>
          </div>
        </div>
      </Section>

      <FinalCta title={siteContent.finalCta.workTitle} />
    </>
  );
}
