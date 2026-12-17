import { siteContent } from '@/content/site';
import { faqItems } from '@/content/faq';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicText } from '@/components/motion/DynamicText';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Placeholder } from '@/components/ui/Placeholder';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';

export function AboutFaq() {
  return (
    <Section
      tone="light"
      bordered
      id="about"
      labelledBy="about-heading"
      className="overflow-hidden"
      backdrop={
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 faq-glow" />
          <div
            className="absolute right-[4%] top-[16%] w-[540px] h-[540px] rounded-full"
            style={{
              background:
                'radial-gradient(50% 50% at 50% 50%, rgba(214, 40, 47, 0.22) 0%, rgba(214, 40, 47, 0) 72%)',
            }}
          />
        </div>
      }
    >
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <Eyebrow variant="pill" tone="light">
              {siteContent.about.eyebrow}
            </Eyebrow>
            <Heading
              id="about-heading"
              as="h2"
              size="headline-lg"
              tone="light"
              className="text-balance"
            >
              <DynamicText text={siteContent.about.homeTitle} />
            </Heading>
            <Body size="body-lg" tone="light" emphasis="secondary">
              {siteContent.about.paragraphs[0]}
            </Body>
            {siteContent.about.founder.name ? (
              <Body size="body-md" tone="light" emphasis="muted">
                {siteContent.about.founder.name} — {siteContent.about.founder.title}
              </Body>
            ) : (
              <div>
                <Placeholder tone="light">founder name and one-line bio</Placeholder>
              </div>
            )}
            <div className="pt-gutter-xs">
              <Button
                variant="ghost"
                href="/about"
                className="text-light-primary hover:text-accent-on-light"
              >
                {siteContent.about.moreLinkLabel}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion items={faqItems} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
