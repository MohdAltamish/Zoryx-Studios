import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Placeholder } from '@/components/ui/Placeholder';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Pill } from '@/components/ui/Pill';
import { Emblem } from '@/components/brand/Emblem';
import { Logo } from '@/components/brand/Logo';
import { LogoStacked } from '@/components/brand/LogoStacked';
import { Wordmark } from '@/components/brand/Wordmark';

export const metadata: Metadata = {
  title: 'Styleguide | Zoryx Studios',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StyleguidePage() {
  return (
    <div className="min-h-screen">
      <Section tone="dark" bordered labelledBy="sg-title">
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap gap-gutter-md">
            <Eyebrow variant="plus" tone="dark" emphasis="secondary">
              Internal reference
            </Eyebrow>
            <Eyebrow variant="dot" tone="dark">
              Noindex
            </Eyebrow>
          </div>
          <DisplayHeading id="sg-title" as="h1" size="display-lg" tone="dark">
            Foundation components
          </DisplayHeading>
          <Body size="body-lg" tone="dark">
            Every primitive, typography token, button state, pill, and brand mark on dark, light,
            and grey surfaces.
          </Body>
        </div>
      </Section>

      <Section tone="light" bordered labelledBy="sg-type-title">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Typography"
            title="Type scale and labels"
            note={<Placeholder tone="light">Dev only note</Placeholder>}
            tone="light"
            titleId="sg-type-title"
          />
          <div className="grid grid-cols-1 gap-gutter-lg border-t border-light-outline pt-gutter-xl">
            <DisplayHeading as="h2" size="display-md" tone="light">
              Display MD heading
            </DisplayHeading>
            <Heading as="h3" size="headline-md" tone="light">
              Headline MD heading
            </Heading>
            <Heading as="h3" size="title-lg" tone="light">
              Title LG heading
            </Heading>
            <Heading as="h4" size="title-md" tone="light">
              Title MD heading
            </Heading>
            <Body size="body-lg" tone="light" emphasis="primary">
              Body LG primary copy in Geist 17px/26px.
            </Body>
            <Body size="body-md" tone="light" emphasis="muted">
              Body MD muted copy in Geist 15px/23px.
            </Body>
            <div className="flex flex-wrap gap-gutter-md">
              <Eyebrow variant="plain" tone="light">
                Plain eyebrow
              </Eyebrow>
              <Eyebrow variant="plus" tone="light" emphasis="secondary">
                Plus eyebrow
              </Eyebrow>
              <Eyebrow variant="dot" tone="light">
                Dot eyebrow
              </Eyebrow>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark" bordered labelledBy="sg-actions-dark">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Interactive"
            title="Buttons, pills, and icons on dark"
            tone="dark"
            titleId="sg-actions-dark"
          />
          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button variant="primary" href="/contact">
              Primary CTA
            </Button>
            <Button variant="secondary-dark" href="/services">
              Secondary dark
            </Button>
            <Button variant="ghost" href="/about">
              Ghost link
            </Button>
            <Button variant="primary" size="sm" href="/contact">
              Small primary
            </Button>
            <Button variant="primary" loading>
              Sending
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <IconButton tone="dark" href="/contact" ariaLabel="Enquire now" />
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Pill tone="dark">Custom UI</Pill>
            <Pill tone="dark" uppercase>
              Dark tag
            </Pill>
            <Placeholder tone="dark">Dark placeholder</Placeholder>
          </div>
        </div>
      </Section>

      <Section tone="grey" bordered labelledBy="sg-actions-light">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Light and grey"
            title="Buttons and pills on grey surface"
            tone="grey"
            titleId="sg-actions-light"
          />
          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button variant="primary" href="/contact">
              Primary CTA
            </Button>
            <Button variant="ink" href="/contact">
              Ink button
            </Button>
            <Button variant="secondary-light" href="/services">
              Secondary light
            </Button>
            <Button variant="ink" fullWidth className="max-w-xs">
              Full width card CTA
            </Button>
            <IconButton tone="light" href="/contact" ariaLabel="Open enquiry" />
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Pill tone="light" uppercase>
              Concept
            </Pill>
            <Pill tone="container">Container pill</Pill>
            <Placeholder tone="grey">Price</Placeholder>
          </div>
          <Reveal>
            <div className="rounded-lg border border-light-outline bg-light-surface p-gutter-lg">
              <Body tone="light">Reveal container (always visible without JS).</Body>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark" labelledBy="sg-brand-title">
        <div className="flex flex-col gap-section-sm">
          <SectionHeader
            eyebrow="Brand marks"
            title="Emblems, lockups, and wordmark"
            tone="dark"
            titleId="sg-brand-title"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <div className="rounded-lg border border-dark-outline p-gutter-xl flex flex-col gap-gutter-lg bg-dark-surface">
              <Eyebrow tone="dark">On dark</Eyebrow>
              <div className="flex flex-wrap items-center gap-gutter-lg">
                <Emblem size={24} tone="on-dark" />
                <Emblem size={32} tone="on-dark" />
                <Emblem size={32} tone="on-dark" variant="line" />
                <Emblem size={32} tone="mono" />
                <Logo tone="on-dark" />
              </div>
              <LogoStacked tone="on-dark" width={220} />
            </div>

            <div className="rounded-lg border border-light-outline p-gutter-xl flex flex-col gap-gutter-lg bg-light-surface text-light-primary">
              <Eyebrow tone="light">On light</Eyebrow>
              <div className="flex flex-wrap items-center gap-gutter-lg">
                <Emblem size={24} tone="on-light" />
                <Emblem size={32} tone="on-light" />
                <Emblem size={32} tone="on-light" variant="line" />
                <Emblem size={32} tone="mono" />
                <Logo tone="on-light" />
              </div>
              <LogoStacked tone="on-light" width={220} />
            </div>
          </div>
          <div className="pt-gutter-xl border-t border-dark-outline">
            <Wordmark tone="dark" />
          </div>
        </div>
      </Section>
    </div>
  );
}
