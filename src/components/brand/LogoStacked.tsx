import { cn } from '@/lib/utils';
import {
  CANONICAL_ORBIT_PATHS,
  CANONICAL_STAR_PATH,
  CANONICAL_Z_PATH,
  STUDIOS_DESCRIPTOR_GLYPHS,
  ZORYX_WORDMARK_GLYPHS,
} from './paths';
import type { BrandTone } from './Emblem';

interface LogoStackedProps {
  tone?: BrandTone;
  width?: number;
  className?: string;
}

export function LogoStacked({ tone = 'on-dark', width = 260, className }: LogoStackedProps) {
  const inkColor = tone === 'mono' ? 'currentColor' : tone === 'on-light' ? '#0A0A0A' : '#FFFFFF';
  const accentColor = tone === 'mono' ? 'currentColor' : '#D6282F';
  const descriptorColor =
    tone === 'mono' ? 'currentColor' : tone === 'on-light' ? '#595959' : '#CFCFCF';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="180 60 840 720"
      width={width}
      height={Math.round((width * 720) / 840)}
      fill="none"
      role="img"
      aria-label="Zoryx Studios"
      className={cn('shrink-0', className)}
    >
      <g transform="translate(600, 248) scale(0.88)">
        <g fill={accentColor} fillRule="evenodd">
          {CANONICAL_ORBIT_PATHS.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
        <g fill={inkColor} fillRule="evenodd">
          <path d={CANONICAL_STAR_PATH} />
        </g>
        <g fill={accentColor} fillRule="evenodd">
          <path d={CANONICAL_Z_PATH} />
        </g>
      </g>
      <g transform="translate(241.51, 614) scale(0.175, -0.175)" fill={inkColor}>
        {ZORYX_WORDMARK_GLYPHS.map((glyph, index) => (
          <path key={index} d={glyph.d} transform={`translate(${glyph.x}, 0)`} />
        ))}
      </g>
      <line
        x1="538"
        y1="678"
        x2="662"
        y2="678"
        stroke={accentColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g transform="translate(460.20, 740) scale(0.039, -0.039)" fill={descriptorColor}>
        {STUDIOS_DESCRIPTOR_GLYPHS.map((glyph, index) => (
          <path key={index} d={glyph.d} transform={`translate(${glyph.x}, 0)`} />
        ))}
      </g>
    </svg>
  );
}
