import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SurfaceTone } from '@/components/layout/Section';

interface DisplayHeadingProps {
  as?: 'h1' | 'h2';
  size?: 'display-lg' | 'display-md';
  tone?: SurfaceTone;
  id?: string;
  className?: string;
  children: ReactNode;
}

export function DisplayHeading({
  as: Tag = 'h1',
  size = 'display-lg',
  tone = 'dark',
  id,
  className,
  children,
}: DisplayHeadingProps) {
  const sizeClass =
    size === 'display-lg'
      ? 'text-display-lg-fluid xl:text-display-lg'
      : 'text-display-md-mobile md:text-display-md';

  const toneClass = tone === 'dark' ? 'text-dark-primary' : 'text-light-primary';

  return (
    <Tag id={id} className={cn('font-display text-balance', sizeClass, toneClass, className)}>
      {children}
    </Tag>
  );
}
