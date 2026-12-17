import Link from 'next/link';
import { siteContent } from '@/content/site';
import { workItems } from '@/content/work';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicText } from '@/components/motion/DynamicText';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Pill } from '@/components/ui/Pill';
import { MotionGridBackdrop } from '@/components/ui/MotionGraphics';
import { CapabilityMarquee } from '@/components/motion/CapabilityMarquee';

export function WhoWeAre() {
  return (
    <Section
      tone="light"
      bordered
      labelledBy="who-we-are-heading"
      className="light-atmosphere-warm overflow-hidden"
      backdrop={<MotionGridBackdrop tone="light" />}
    >
      <div className="flex flex-col gap-section-sm">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-3">
              <Eyebrow variant="pill" tone="light">
                {siteContent.whoWeAre.eyebrow}
              </Eyebrow>
            </div>
            <div className="lg:col-span-9 flex flex-col gap-gutter-md">
              <Heading id="who-we-are-heading" as="h2" size="headline-lg" tone="light">
                <DynamicText text={siteContent.whoWeAre.title} />
              </Heading>
              <Body size="body-lg" tone="light" emphasis="secondary">
                {siteContent.whoWeAre.body}
              </Body>
            </div>
          </div>
        </Reveal>

        <div
          role="region"
          aria-label="Concept visuals strip"
          className="marq overflow-hidden -mx-gutter-md px-gutter-md py-gutter-sm"
        >
          <div className="marq-track-visual flex items-stretch gap-gutter-lg motion-reduce:w-full motion-reduce:grid motion-reduce:grid-cols-1 md:motion-reduce:grid-cols-3">
            {[...workItems, ...workItems].map((item, idx) => {
              const isDup = idx >= workItems.length;
              const tileClass = `group relative w-[280px] sm:w-[340px] md:w-[380px] aspect-[16/10] shrink-0 rounded-xl overflow-hidden border border-light-outline bg-light-surface-container transition-transform duration-hover-lift ease-hover-lift hover:-translate-y-0.5 ${isDup ? 'motion-reduce:hidden' : ''}`;
              const inner = (
                <>
                  <picture>
                    <source type="image/avif" srcSet={`${item.imageBase}-640.avif`} />
                    <source type="image/webp" srcSet={`${item.imageBase}-640.webp`} />
                    <img
                      src={`${item.imageBase}-640.webp`}
                      alt={isDup ? '' : item.alt}
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                    />
                  </picture>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-gutter-md bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-gutter-sm">
                    <span className="font-body text-label-lg text-white truncate">
                      {item.title}
                    </span>
                    <Pill
                      tone="dark"
                      uppercase
                      className="bg-black/75 border-white/25 text-white backdrop-blur-md shrink-0"
                    >
                      Concept
                    </Pill>
                  </div>
                </>
              );

              if (isDup) {
                return (
                  <div key={`${item.slug}-dup-${idx}`} aria-hidden="true" className={tileClass}>
                    {inner}
                  </div>
                );
              }

              return (
                <Link key={`${item.slug}-${idx}`} href={item.href} className={tileClass}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>

        <CapabilityMarquee />
      </div>
    </Section>
  );
}
