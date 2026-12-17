import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SurfaceTone } from '@/components/layout/Section';

interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: 'headline-lg' | 'headline-md' | 'title-lg' | 'title-md';
  tone?: SurfaceTone;
  id?: string;
  className?: string;
  children: ReactNode;
}

const sizeClasses: Record<NonNullable<HeadingProps['size']>, string> = {
  'headline-lg': 'font-headline text-headline-lg-mobile md:text-headline-lg',
  'headline-md': 'font-headline text-headline-md',
  'title-lg': 'font-title text-title-lg',
  'title-md': 'font-title text-title-md',
};

export function Heading({
  as: Tag = 'h2',
  size = 'headline-lg',
  tone = 'light',
  id,
  className,
  children,
}: HeadingProps) {
  const toneClass = tone === 'dark' ? 'text-dark-primary' : 'text-light-primary';

  return (
    <Tag id={id} className={cn(sizeClasses[size], toneClass, className)}>
      {children}
    </Tag>
  );
}
