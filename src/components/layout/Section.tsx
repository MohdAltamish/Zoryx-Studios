import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

export type SurfaceTone = 'dark' | 'light' | 'grey';

interface SectionProps {
  tone?: SurfaceTone;
  id?: string;
  padded?: boolean;
  bordered?: boolean;
  contain?: boolean;
  labelledBy?: string;
  backdrop?: ReactNode;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

const toneClasses: Record<SurfaceTone, string> = {
  dark: 'bg-dark-surface text-dark-primary',
  light: 'light-atmosphere-warm text-light-primary',
  grey: 'bg-light-surface-variant text-light-primary',
};

const borderClasses: Record<SurfaceTone, string> = {
  dark: 'border-b border-dark-outline',
  light: 'border-b border-light-outline',
  grey: 'border-b border-light-outline',
};

export function Section({
  tone = 'light',
  id,
  padded = true,
  bordered = false,
  contain = true,
  labelledBy,
  backdrop,
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'relative overflow-x-clip',
        toneClasses[tone],
        padded && 'py-section-md md:py-section-lg',
        bordered && borderClasses[tone],
        className,
      )}
    >
      {backdrop}
      {contain ? (
        <Container className={cn('relative z-10', containerClassName)}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
