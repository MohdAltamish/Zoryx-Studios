import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AlertIcon } from '@/components/ui/Icons';

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  error?: string;
  showAlertRole?: boolean;
  help?: string;
  children: ReactNode;
}

export function Field({
  id,
  label,
  optional = false,
  optionalLabel = 'Optional',
  error,
  showAlertRole = false,
  help,
  children,
}: FieldProps) {
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;

  return (
    <div className="flex flex-col gap-gutter-xs">
      <div className="flex items-baseline justify-between gap-gutter-sm">
        <label htmlFor={id} className="font-body text-label-lg text-light-primary">
          {label}
        </label>
        {optional ? (
          <span className="font-label text-label-sm uppercase text-light-muted-strong">
            {optionalLabel}
          </span>
        ) : null}
      </div>

      {children}

      {help && !error ? (
        <p id={helpId} className="font-label text-label-sm text-light-muted-strong">
          {help}
        </p>
      ) : null}

      {error ? (
        <p
          id={errorId}
          role={showAlertRole ? 'alert' : undefined}
          className="inline-flex items-center gap-gutter-xs font-body text-body-md text-accent-on-light pt-0.5"
        >
          <AlertIcon className="text-label-lg shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function fieldControlClass(hasError: boolean): string {
  return cn(
    'w-full rounded border bg-light-surface px-gutter-md font-body text-body-md text-light-primary transition-colors duration-hover-lift ease-hover-lift',
    hasError ? 'border-accent-on-light' : 'border-field-border-light focus:border-light-primary',
  );
}
