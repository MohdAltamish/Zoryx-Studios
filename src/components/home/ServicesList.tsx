import { services, servicesSectionCopy } from '@/content/services';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Placeholder } from '@/components/ui/Placeholder';
import { ServiceRow } from '@/components/ui/ServiceRow';
import { Button } from '@/components/ui/Button';
import { Emblem } from '@/components/brand/Emblem';

export function ServicesList() {
  const [leadWord, ...restWords] = servicesSectionCopy.title.split(' ');

  return (
    <div className="bg-light-surface floating-gutter">
      <Section
        tone="dark"
        id="services"
        labelledBy="services-heading"
        className="floating-dark-shell rounded-[20px] md:rounded-[26px] overflow-hidden"
      >
        <div className="flex flex-col gap-section-sm">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
              <div className="lg:col-span-3">
                <Eyebrow variant="pill" tone="dark">
                  {servicesSectionCopy.eyebrow}
                </Eyebrow>
              </div>
              <div className="lg:col-span-6">
                <Heading
                  id="services-heading"
                  as="h2"
                  size="headline-lg"
                  tone="dark"
                  className="text-balance"
                >
                  <span>{leadWord} </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center align-middle mx-1 w-9 h-9 md:w-11 md:h-11 rounded-full btn-glass-primary"
                  >
                    <Emblem size={22} tone="on-dark" className="animate-orbit-slow" />
                  </span>
                  <span> {restWords.join(' ')}</span>
                </Heading>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <Placeholder tone="dark">Confirm launch list</Placeholder>
              </div>
            </div>
          </Reveal>

          <div className="services-spotlight border-t border-dark-outline">
            {services.map((service, index) => (
              <ServiceRow key={service.slug} service={service} index={index} />
            ))}
          </div>

          <div className="flex justify-end">
            <Button
              variant="ghost"
              href="/services"
              className="text-dark-secondary hover:text-dark-primary"
            >
              {servicesSectionCopy.allServicesLink}
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
