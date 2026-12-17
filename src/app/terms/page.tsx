import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Placeholder } from '@/components/ui/Placeholder';
import { canonicalFor } from '@/lib/seo';

const alternates = canonicalFor('/terms');

export const metadata: Metadata = {
  title: 'Terms | Zoryx Studios',
  description: 'Terms of use for the Zoryx Studios website.',
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: 'Terms | Zoryx Studios',
    description: 'Terms of use for the Zoryx Studios website.',
    url: '/terms',
  },
};

const sections = [
  { id: 'use', title: 'Use of this website' },
  { id: 'proposals', title: 'Projects and proposals' },
  { id: 'intellectual-property', title: 'Intellectual property' },
  { id: 'governing-law', title: 'Governing law' },
] as const;

export default function TermsPage() {
  return (
    <>
      <Section
        tone="dark"
        padded={false}
        labelledBy="terms-title"
        className="min-h-[320px] flex flex-col justify-end pt-[132px] pb-section-md"
      >
        <div className="max-w-[780px] flex flex-col gap-gutter-md">
          <Eyebrow tone="dark">Legal</Eyebrow>
          <DisplayHeading id="terms-title" as="h1" size="display-md" tone="dark">
            Terms
          </DisplayHeading>
          <Body size="body-md" tone="dark" emphasis="muted">
            Last updated: 2026-12-17
          </Body>
        </div>
      </Section>

      <Section tone="light" labelledBy="terms-content-heading">
        <h2 id="terms-content-heading" className="sr-only">
          Terms of use
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-gutter-sm">
            <Eyebrow tone="light">Contents</Eyebrow>
            <nav aria-label="Terms sections" className="flex flex-col gap-gutter-xs">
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
              Legal terms pending owner and counsel review before launch
            </Placeholder>

            <section id="use" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Use of this website
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                Content on this website is provided for general information about Zoryx Studios and
                its services.
              </Body>
            </section>

            <section id="proposals" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Projects and proposals
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                Client work is governed by a separate written scope, timeline, and agreement before
                work starts.
              </Body>
            </section>

            <section
              id="intellectual-property"
              className="flex flex-col gap-gutter-sm scroll-mt-28"
            >
              <Heading as="h2" size="headline-md" tone="light">
                Intellectual property
              </Heading>
              <Body size="body-md" tone="light" emphasis="secondary">
                The Zoryx Studios name, emblem, and original materials on this website belong to
                Zoryx Studios.
              </Body>
            </section>

            <section id="governing-law" className="flex flex-col gap-gutter-sm scroll-mt-28">
              <Heading as="h2" size="headline-md" tone="light">
                Governing law
              </Heading>
              <Placeholder tone="light">Jurisdiction and legal entity details</Placeholder>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
