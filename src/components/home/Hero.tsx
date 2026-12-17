import { siteContent } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { DisplayHeading } from '@/components/ui/DisplayHeading';
import { Body } from '@/components/ui/Body';
import { Button } from '@/components/ui/Button';
import { ParticleSphere } from '@/components/motion/ParticleSphere';

export function Hero() {
  return (
    <div className="bg-light-surface floating-gutter">
      <Section
        tone="dark"
        padded={false}
        labelledBy="hero-heading"
        className="floating-dark-shell rounded-[20px] md:rounded-[26px] min-h-[calc(100svh-12px)] md:min-h-[calc(100svh-16px)] flex flex-col justify-between pt-[112px] pb-gutter-xl md:pb-section-sm overflow-hidden"
        containerClassName="flex-1 flex flex-col justify-between gap-section-md"
        backdrop={
          <>
            <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
            <ParticleSphere />
          </>
        }
      >
        <div className="my-auto py-gutter-xl max-w-[900px] flex flex-col gap-gutter-lg">
          <DisplayHeading id="hero-heading" as="h1" size="display-lg" tone="dark">
            {siteContent.hero.headlineLines.map((line) => (
              <span key={line} className="hero-line block">
                {line}
              </span>
            ))}
          </DisplayHeading>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl pt-gutter-lg border-t border-white/10">
          <div className="flex flex-wrap items-center gap-gutter-md lg:pb-2">
            {siteContent.hero.eyebrows.map((item, idx) => (
              <Eyebrow
                key={item}
                variant="plus"
                tone="dark"
                emphasis={idx === 0 ? 'secondary' : 'muted'}
              >
                {item}
              </Eyebrow>
            ))}
          </div>

          <div className="flex flex-col items-start lg:items-end gap-gutter-md max-w-[520px] lg:text-right">
            <Body
              id="hero-subcopy"
              size="body-lg"
              tone="dark"
              className="hero-subcopy max-w-[46ch] lg:ml-auto"
            >
              {siteContent.hero.supportingLine}
            </Body>

            <div className="hero-ctas flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md w-full sm:w-auto">
              <Button
                variant="primary"
                href="/contact"
                trackEventName="cta_click"
                trackProps={{ location: 'hero', label: siteContent.ctas.primary }}
              >
                {siteContent.ctas.primary}
              </Button>
              <Button
                variant="secondary-dark"
                href="/services"
                trackEventName="cta_click"
                trackProps={{ location: 'hero', label: siteContent.ctas.secondaryHero }}
              >
                {siteContent.ctas.secondaryHero}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
