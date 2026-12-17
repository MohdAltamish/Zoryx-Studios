import { processSteps, promises, whyAndProcessCopy } from '@/content/process';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { Placeholder } from '@/components/ui/Placeholder';
import { PromiseCard } from '@/components/ui/PromiseCard';
import { ProcessStep } from '@/components/ui/ProcessStep';
import { MotionGridBackdrop } from '@/components/ui/MotionGraphics';

export function WhyAndProcess() {
  return (
    <Section
      tone="light"
      bordered
      labelledBy="why-heading"
      className="light-atmosphere-warm overflow-hidden"
      backdrop={<MotionGridBackdrop tone="light" />}
    >
      <div className="flex flex-col gap-section-md">
        <Reveal>
          <SectionHeader
            eyebrow={whyAndProcessCopy.eyebrow}
            title={whyAndProcessCopy.title}
            note={<Placeholder tone="light">Confirm promises</Placeholder>}
            tone="light"
            titleId="why-heading"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {promises.map((promise, index) => (
            <Reveal key={promise.index} delay={index * 80} className="h-full">
              <PromiseCard promise={promise} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="pt-gutter-xl border-t border-light-outline grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg">
            {processSteps.map((step) => (
              <ProcessStep key={step.index} step={step} />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
