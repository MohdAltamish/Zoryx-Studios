import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SurfaceTone } from '@/components/layout/Section';

interface EyebrowProps {
  variant?: 'plain' | 'plus' | 'dot' | 'pill';
  tone?: SurfaceTone;
  emphasis?: 'secondary' | 'muted';
  className?: string;
  children: ReactNode;
}

export function Eyebrow({
  variant = 'plain',
  tone = 'light',
  emphasis = 'muted',
  className,
  children,
}: EyebrowProps) {
  let colorClass = 'text-light-muted';
  if (tone === 'dark') {
    colorClass = emphasis === 'secondary' ? 'text-dark-secondary' : 'text-dark-muted';
  } else if (tone === 'grey') {
    colorClass = emphasis === 'secondary' ? 'text-light-secondary' : 'text-light-muted-strong';
  } else {
    colorClass = emphasis === 'secondary' ? 'text-light-secondary' : 'text-light-muted';
  }

  if (variant === 'pill') {
    const pillSurface =
      tone === 'dark'
        ? 'bg-white/[0.06] border border-white/15 text-dark-secondary'
        : 'bg-black/[0.035] border border-black/[0.09] text-light-secondary';
    return (
      <span
        className={cn(
          'font-label text-label-sm uppercase tracking-[0.14em] inline-flex items-center gap-2 px-3 py-1 rounded-full w-fit backdrop-blur-sm',
          pillSurface,
          className,
        )}
      >
        <span className="w-1.5 h-1.5 rounded-[1.5px] bg-accent shrink-0" aria-hidden="true" />
        <span>{children}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        'font-label text-label-md uppercase inline-flex items-center gap-gutter-sm',
        colorClass,
        className,
      )}
    >
      {variant === 'dot' ? (
        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
      ) : null}
      {variant === 'plus' ? '+ ' : null}
      {children}
    </span>
  );
}
