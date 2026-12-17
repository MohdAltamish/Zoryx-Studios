import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SurfaceTone } from '@/components/layout/Section';

interface BodyProps {
  as?: 'p' | 'div' | 'span';
  size?: 'body-lg' | 'body-md';
  tone?: SurfaceTone;
  emphasis?: 'primary' | 'secondary' | 'muted';
  prose?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Body({
  as: Tag = 'p',
  size = 'body-md',
  tone = 'light',
  emphasis = 'secondary',
  prose = true,
  id,
  className,
  children,
}: BodyProps) {
  const sizeClass = size === 'body-lg' ? 'text-body-lg' : 'text-body-md';

  let colorClass = 'text-light-secondary';
  if (tone === 'dark') {
    colorClass =
      emphasis === 'primary'
        ? 'text-dark-primary'
        : emphasis === 'muted'
          ? 'text-dark-muted'
          : 'text-dark-secondary';
  } else if (tone === 'grey') {
    colorClass =
      emphasis === 'primary'
        ? 'text-light-primary'
        : emphasis === 'muted'
          ? 'text-light-muted-strong'
          : 'text-light-secondary';
  } else {
    colorClass =
      emphasis === 'primary'
        ? 'text-light-primary'
        : emphasis === 'muted'
          ? 'text-light-muted'
          : 'text-light-secondary';
  }

  return (
    <Tag
      id={id}
      className={cn(
        'font-body',
        sizeClass,
        colorClass,
        prose && 'max-w-prose text-pretty',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
