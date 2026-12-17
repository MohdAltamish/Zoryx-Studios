import { cn } from '@/lib/utils';
import type { SurfaceTone } from '@/components/layout/Section';

interface PlaceholderProps {
  children: string;
  tone?: SurfaceTone;
  className?: string;
}

export function Placeholder({ children, tone = 'dark', className }: PlaceholderProps) {
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS !== '1') {
    return null;
  }

  const toneClass =
    tone === 'dark'
      ? 'text-dark-muted'
      : tone === 'grey'
        ? 'text-light-muted-strong'
        : 'text-light-muted';

  return (
    <span className={cn('font-label text-label-md uppercase', toneClass, className)}>
      {'[TODO: '}
      {children}
      {']'}
    </span>
  );
}
