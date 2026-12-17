import { cn } from '@/lib/utils';
import { CANONICAL_ORBIT_PATHS, CANONICAL_STAR_PATH, CANONICAL_Z_PATH } from './paths';

export type BrandTone = 'on-dark' | 'on-light' | 'mono';

interface EmblemProps {
  size?: number;
  tone?: BrandTone;
  variant?: 'brand' | 'line';
  className?: string;
}

export function Emblem({ size = 24, tone = 'on-dark', variant = 'brand', className }: EmblemProps) {
  const starColor = tone === 'mono' ? 'currentColor' : tone === 'on-light' ? '#0A0A0A' : '#FFFFFF';
  const accentColor = tone === 'mono' ? 'currentColor' : '#D6282F';

  if (variant === 'line') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={cn('shrink-0', className)}
        style={{ color: starColor }}
      >
        <path
          d="M25.5 10.2A11.5 11.5 0 1 0 27.5 16"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M16 7.5L17.6 14.4L24.5 16L17.6 17.6L16 24.5L14.4 17.6L7.5 16L14.4 14.4L16 7.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 12.5L19.5 19.5"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="-215 -215 430 430"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <g fill={accentColor} fillRule="evenodd">
        {CANONICAL_ORBIT_PATHS.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
      <g fill={starColor} fillRule="evenodd">
        <path d={CANONICAL_STAR_PATH} />
      </g>
      <g fill={accentColor} fillRule="evenodd">
        <path d={CANONICAL_Z_PATH} />
      </g>
    </svg>
  );
}
