import { features } from '@/content/site';
import { workItems, workSectionCopy } from '@/content/work';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicText } from '@/components/motion/DynamicText';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Placeholder } from '@/components/ui/Placeholder';
import { WorkCard } from '@/components/ui/WorkCard';
import { Body } from '@/components/ui/Body';
import { Button } from '@/components/ui/Button';

export function WorkGrid() {
  if (!features.work) {
    return null;
  }

  return (
    <Section
      tone="light"
      id="work"
      labelledBy="work-heading"
      className="light-atmosphere-work overflow-hidden"
    >
      <div className="flex flex-col gap-section-md">
        <Reveal>
          <div className="flex flex-col items-center text-center gap-gutter-md max-w-[680px] mx-auto">
            <Eyebrow variant="pill" tone="light">
              {workSectionCopy.eyebrow}
            </Eyebrow>
            <Heading
              id="work-heading"
              as="h2"
              size="headline-lg"
              tone="light"
              className="text-balance"
            >
              <DynamicText text={workSectionCopy.title} />
            </Heading>
            <Body size="body-md" tone="light" emphasis="muted">
              {workSectionCopy.caption}
            </Body>
            <Placeholder tone="light">Real projects</Placeholder>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-start">
          {workItems[0] ? (
            <Reveal delay={0} className="md:mt-16 h-full">
              <WorkCard work={workItems[0]} glowIndex={0} />
            </Reveal>
          ) : null}
          {workItems[1] ? (
            <Reveal delay={80} className="h-full">
              <WorkCard work={workItems[1]} glowIndex={1} />
            </Reveal>
          ) : null}
          {workItems[2] ? (
            <Reveal delay={140} className="md:col-span-2 md:w-[62%] md:mx-auto h-full">
              <WorkCard work={workItems[2]} glowIndex={2} />
            </Reveal>
          ) : null}
        </div>

        <div className="flex justify-center">
          <Button
            variant="ghost"
            href="/work"
            className="text-light-primary hover:text-accent-on-light shrink-0"
          >
            {`${workSectionCopy.seeAllLabel} (0${workItems.length})`}
          </Button>
        </div>
      </div>
    </Section>
  );
}
