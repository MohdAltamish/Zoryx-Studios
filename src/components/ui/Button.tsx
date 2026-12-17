import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AnalyticsEventName } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { ArrowOutwardIcon } from './Icons';
import { LiquidButton } from './liquid-glass-button';

export type ButtonVariant = 'primary' | 'secondary-dark' | 'secondary-light' | 'ink' | 'ghost';
export type ButtonSize = 'md' | 'sm';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  showArrow?: boolean;
  loading?: boolean;
  disabled?: boolean;
  glassTone?: 'light' | 'dark';
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  trackEventName?: AnalyticsEventName;
  trackProps?: Record<string, string | number | boolean>;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  type?: never;
  target?: string;
  rel?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  target?: never;
  rel?: never;
}

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-glass-primary text-on-accent',
  'secondary-dark': 'btn-glass-dark text-dark-primary',
  'secondary-light': 'btn-glass-light text-light-primary',
  ink: 'btn-glass-ink text-light-on-primary',
  ghost: 'bg-transparent text-current border border-white/10',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-gutter-lg py-[10px] text-label-lg',
  sm: 'min-h-[40px] px-gutter-md py-gutter-sm text-label-lg',
};

function resolveGlassTone(
  variant: ButtonVariant,
  glassTone?: 'light' | 'dark',
  className?: string,
): 'light' | 'dark' {
  if (glassTone) return glassTone;
  if (variant === 'primary' || variant === 'secondary-dark' || variant === 'ink') {
    return 'dark';
  }
  if (variant === 'ghost' && className?.includes('dark-')) {
    return 'dark';
  }
  return 'light';
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  showArrow = true,
  loading = false,
  disabled = false,
  glassTone,
  className,
  children,
  href,
  type = 'button',
  target,
  rel,
  onClick,
  ariaLabel,
  trackEventName,
  trackProps,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const resolvedGlassTone = resolveGlassTone(variant, glassTone, className);
  const trackAttrs = trackEventName
    ? {
        'data-track-event': trackEventName,
        'data-track-props': trackProps ? JSON.stringify(trackProps) : undefined,
      }
    : {};

  const classes = cn(
    'group inline-flex items-center gap-gutter-sm rounded-full font-body transition-[transform,filter,opacity] duration-hover-lift ease-hover-lift',
    variant === 'ghost'
      ? 'min-h-[44px] px-gutter-md py-gutter-sm text-label-lg'
      : sizeClasses[size],
    variantClasses[variant],
    fullWidth ? 'w-full justify-between' : 'justify-center',
    isDisabled
      ? 'opacity-40 pointer-events-none cursor-not-allowed'
      : 'hover:-translate-y-0.5 active:translate-y-0 active:brightness-95',
    className,
  );

  const innerLayoutClass = cn(
    'inline-flex items-center gap-gutter-sm',
    fullWidth ? 'w-full justify-between' : 'justify-center',
  );

  const content = (
    <>
      <span>{loading ? 'Sending...' : children}</span>
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block w-[14px] h-[14px] rounded-full border-2 border-current border-t-transparent animate-spin"
        />
      ) : showArrow ? (
        <ArrowOutwardIcon className="text-label-lg transition-transform duration-hover-lift ease-hover-lift group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </>
  );

  if (href !== undefined) {
    const isExternal =
      href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
    if (isExternal) {
      return (
        <LiquidButton
          asChild
          variant="unstyled"
          size="unstyled"
          glassTone={resolvedGlassTone}
          className={classes}
        >
          <a
            href={href}
            target={target}
            rel={rel}
            aria-label={ariaLabel}
            aria-disabled={isDisabled || undefined}
            tabIndex={isDisabled ? -1 : undefined}
            onClick={onClick}
            {...trackAttrs}
          >
            <span className={cn('pointer-events-none relative z-10', innerLayoutClass)}>
              {content}
            </span>
          </a>
        </LiquidButton>
      );
    }

    return (
      <LiquidButton
        asChild
        variant="unstyled"
        size="unstyled"
        glassTone={resolvedGlassTone}
        className={classes}
      >
        <Link
          href={href}
          aria-label={ariaLabel}
          aria-disabled={isDisabled || undefined}
          tabIndex={isDisabled ? -1 : undefined}
          onClick={onClick}
          {...trackAttrs}
        >
          <span className={cn('pointer-events-none relative z-10', innerLayoutClass)}>
            {content}
          </span>
        </Link>
      </LiquidButton>
    );
  }

  return (
    <LiquidButton
      type={type}
      variant="unstyled"
      size="unstyled"
      glassTone={resolvedGlassTone}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
      contentClassName={innerLayoutClass}
      {...trackAttrs}
    >
      {content}
    </LiquidButton>
  );
}
