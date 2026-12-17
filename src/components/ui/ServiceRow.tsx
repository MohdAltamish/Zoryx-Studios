import Link from 'next/link';
import type { ServiceItem } from '@/content/services';
import { cn } from '@/lib/utils';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Pill } from '@/components/ui/Pill';
import { IconButton } from '@/components/ui/IconButton';

interface ServiceRowProps {
  service: ServiceItem;
  index?: number;
}

export function ServiceRow({ service, index = 0 }: ServiceRowProps) {
  return (
    <div className="service-row group grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center py-gutter-xl px-gutter-sm -mx-gutter-sm rounded-md border-b border-dark-outline hover:border-white/25">
      <div className="lg:col-span-6">
        <Heading
          as="h3"
          size="headline-lg"
          tone="dark"
          className={cn(
            'text-[26px] md:text-[36px] leading-[1.12] tracking-tight transition-[transform,opacity] duration-row-slide ease-row-slide group-hover:translate-x-3 group-hover:opacity-100',
            index < 2 ? 'opacity-100' : index < 4 ? 'opacity-75' : 'opacity-60',
          )}
        >
          {service.title}
        </Heading>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
        <Body size="body-md" tone="dark" emphasis="secondary">
          {service.description}
        </Body>
        <div className="flex flex-wrap gap-gutter-xs">
          {service.tags.map((tag) => (
            <Pill key={tag} tone="dark" className="group-hover:border-white/25 transition-colors">
              {tag}
            </Pill>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 flex items-center gap-gutter-md lg:justify-end">
        <Link
          href={`/services#${service.slug}`}
          className="font-label text-label-md uppercase text-dark-muted hover:text-dark-primary group-hover:text-dark-secondary transition-colors duration-hover-lift ease-hover-lift py-2"
        >
          Details
        </Link>
        <IconButton
          tone="dark"
          href={`/contact?service=${service.slug}`}
          ariaLabel={`Enquire about ${service.title}`}
          trackEventName="service_interest"
          trackProps={{ service: service.slug }}
          className="group-hover:border-accent/60 group-hover:bg-accent/20"
        />
      </div>
    </div>
  );
}
