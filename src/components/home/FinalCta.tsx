import { features, siteContent } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicText } from '@/components/motion/DynamicText';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Button } from '@/components/ui/Button';

interface FinalCtaProps {
  title?: string;
  id?: string;
}

export function FinalCta({ title = siteContent.finalCta.title, id = 'contact' }: FinalCtaProps) {
  return (
    <Section
      tone="light"
      id={id}
      labelledBy="final-cta-heading"
      className="light-atmosphere-cta overflow-hidden"
      backdrop={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[720px] h-[420px] rounded-full final-cta-glow" />
        </div>
      }
    >
      <Reveal>
        <div className="max-w-[920px] mx-auto text-center flex flex-col items-center gap-gutter-xl">
          <Eyebrow variant="pill" tone="light">
            {siteContent.finalCta.eyebrow}
          </Eyebrow>
          <DisplayHeading id="final-cta-heading" as="h2" size="display-md" tone="light">
            <DynamicText text={title} />
          </DisplayHeading>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-gutter-md w-full sm:w-auto">
            <Button
              variant="primary"
              href="/contact"
              trackEventName="cta_click"
              trackProps={{ location: 'final', label: siteContent.ctas.primary }}
            >
              {siteContent.ctas.primary}
            </Button>
            {features.freeAudit ? (
              <Button
                variant="secondary-light"
                href="/contact"
                trackEventName="cta_click"
                trackProps={{ location: 'final', label: siteContent.ctas.secondaryFinal }}
              >
                {siteContent.ctas.secondaryFinal}
              </Button>
            ) : null}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
