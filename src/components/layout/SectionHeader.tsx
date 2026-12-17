import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SurfaceTone } from './Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { DynamicText } from '@/components/motion/DynamicText';

interface SectionHeaderProps {
  eyebrow: string;
  eyebrowVariant?: 'plain' | 'plus' | 'dot' | 'pill';
  title: string;
  note?: ReactNode;
  tone?: SurfaceTone;
  titleId?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowVariant = 'pill',
  title,
  note,
  tone = 'light',
  titleId,
  className,
}: SectionHeaderProps) {
  const eyebrowTone = tone === 'dark' ? 'dark' : tone;

  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end', className)}>
      <div className="lg:col-span-3">
        <Eyebrow variant={eyebrowVariant} tone={eyebrowTone}>
          {eyebrow}
        </Eyebrow>
      </div>
      <div className={note ? 'lg:col-span-6' : 'lg:col-span-9'}>
        <Heading id={titleId} as="h2" size="headline-lg" tone={tone} className="text-balance">
          <DynamicText text={title} />
        </Heading>
      </div>
      {note ? <div className="lg:col-span-3 lg:text-right">{note}</div> : null}
    </div>
  );
}
