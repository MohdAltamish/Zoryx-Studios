import { packages, packagesSectionCopy } from '@/content/packages';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { PackageCard } from '@/components/ui/PackageCard';
import { Body } from '@/components/ui/Body';

export function Packages() {
  return (
    <div className="bg-light-surface floating-gutter">
      <Section
        tone="grey"
        id="packages"
        labelledBy="packages-heading"
        className="packages-atmosphere rounded-[20px] md:rounded-[26px] overflow-hidden border border-black/[0.06]"
      >
        <div className="flex flex-col gap-section-sm">
          <Reveal>
            <SectionHeader
              eyebrow={packagesSectionCopy.eyebrow}
              title={packagesSectionCopy.title}
              tone="grey"
              titleId="packages-heading"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {packages.map((pkg, index) => (
              <Reveal key={pkg.id} delay={index * 80} className="h-full">
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>

          <Body size="body-md" tone="grey" emphasis="muted">
            {packagesSectionCopy.footnote}
          </Body>
        </div>
      </Section>
    </div>
  );
}
