import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PillProps {
  tone?: 'dark' | 'light' | 'container';
  uppercase?: boolean;
  className?: string;
  children: ReactNode;
}

export function Pill({ tone = 'light', uppercase = false, className, children }: PillProps) {
  const toneClass =
    tone === 'dark'
      ? 'bg-dark-surface-container text-dark-secondary'
      : tone === 'container'
        ? 'bg-light-surface-container text-light-secondary'
        : 'bg-light-surface-variant text-light-secondary';

  return (
    <span
      className={cn(
        'inline-flex items-center font-label text-label-md px-gutter-sm py-gutter-xs rounded-full shrink-0',
        toneClass,
        uppercase && 'uppercase',
        className,
      )}
    >
      {children}
    </span>
  );
}
