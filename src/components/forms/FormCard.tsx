import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function FormCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-xl card-liquid-glass p-gutter-lg md:p-gutter-xl border border-light-outline',
        className,
      )}
    >
      {children}
    </div>
  );
}
