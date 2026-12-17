import { cn } from '@/lib/utils';
import { Emblem, type BrandTone } from './Emblem';

interface LogoProps {
  tone?: BrandTone;
  emblemSize?: number;
  hideTextBelowSm?: boolean;
  className?: string;
}

export function Logo({
  tone = 'on-dark',
  emblemSize = 28,
  hideTextBelowSm = false,
  className,
}: LogoProps) {
  const textColor =
    tone === 'mono'
      ? 'text-current'
      : tone === 'on-light'
        ? 'text-light-primary'
        : 'text-dark-primary';

  return (
    <span className={cn('inline-flex items-center gap-gutter-sm', className)}>
      <Emblem size={Math.max(24, emblemSize)} tone={tone} />
      <span
        className={cn(
          'font-body text-label-lg tracking-tight whitespace-nowrap',
          textColor,
          hideTextBelowSm && 'hidden min-[480px]:inline',
        )}
      >
        Zoryx Studios
      </span>
    </span>
  );
}
