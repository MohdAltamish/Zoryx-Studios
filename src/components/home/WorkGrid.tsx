import { features } from '@/content/site';
import { workItems, workSectionCopy } from '@/content/work';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicText } from '@/components/motion/DynamicText';
import { WorkShowcase } from '@/components/motion/WorkShowcase';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Placeholder } from '@/components/ui/Placeholder';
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
      className="light-atmosphere-work overflow-x-clip"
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

        <WorkShowcase items={workItems} />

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
