import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AnalyticsEventName } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { ArrowOutwardIcon } from './Icons';
import { LiquidButton } from './liquid-glass-button';

interface IconButtonProps {
  href?: string;
  onClick?: () => void;
  ariaLabel: string;
  tone?: 'dark' | 'light';
  icon?: ReactNode;
  className?: string;
  trackEventName?: AnalyticsEventName;
  trackProps?: Record<string, string | number | boolean>;
}

export function IconButton({
  href,
  onClick,
  ariaLabel,
  tone = 'dark',
  icon,
  className,
  trackEventName,
  trackProps,
}: IconButtonProps) {
  const trackAttrs = trackEventName
    ? {
        'data-track-event': trackEventName,
        'data-track-props': trackProps ? JSON.stringify(trackProps) : undefined,
      }
    : {};
  const classes = cn(
    'inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full transition-[transform,border-color,background-color] duration-hover-lift ease-hover-lift hover:-translate-y-0.5 group-hover:-translate-y-0.5 shrink-0',
    tone === 'dark' ? 'btn-glass-dark text-dark-primary' : 'btn-glass-light text-light-primary',
    className,
  );

  const inner = icon ?? (
    <ArrowOutwardIcon className="text-title-md transition-transform duration-hover-lift ease-hover-lift group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  );

  if (href) {
    return (
      <LiquidButton asChild variant="unstyled" size="unstyled" glassTone={tone} className={classes}>
        <Link href={href} aria-label={ariaLabel} onClick={onClick} {...trackAttrs}>
          <span className="pointer-events-none relative z-10 inline-flex items-center justify-center">
            {inner}
          </span>
        </Link>
      </LiquidButton>
    );
  }

  return (
    <LiquidButton
      type="button"
      variant="unstyled"
      size="unstyled"
      glassTone={tone}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
      {...trackAttrs}
    >
      {inner}
    </LiquidButton>
  );
}
