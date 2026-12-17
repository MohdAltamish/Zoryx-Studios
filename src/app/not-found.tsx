import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { OrbitalBackdrop } from '@/components/layout/OrbitalBackdrop';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page not found | Zoryx Studios',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <Section
      tone="dark"
      padded={false}
      labelledBy="not-found-title"
      className="min-h-[75vh] flex flex-col justify-center pt-[120px] pb-section-lg overflow-hidden"
      backdrop={<OrbitalBackdrop centered />}
    >
      <div className="max-w-[680px] mx-auto text-center flex flex-col items-center gap-gutter-lg">
        <Eyebrow tone="dark">{siteContent.notFound.eyebrow}</Eyebrow>
        <DisplayHeading id="not-found-title" as="h1" size="display-md" tone="dark">
          {siteContent.notFound.title}
        </DisplayHeading>
        <Body size="body-lg" tone="dark" emphasis="secondary" className="mx-auto">
          {siteContent.notFound.body}
        </Body>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-gutter-md pt-gutter-sm w-full sm:w-auto">
          <Button variant="primary" href="/">
            {siteContent.notFound.homeCta}
          </Button>
          <Button variant="secondary-dark" href="/contact">
            {siteContent.notFound.contactCta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
