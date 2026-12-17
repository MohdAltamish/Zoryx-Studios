import { useId } from 'react';

export function MotionGridBackdrop({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const uid = useId().replace(/:/g, '');
  const gridId = `grid-${tone}-${uid}`;
  const beamId = `beam-${tone}-${uid}`;
  const strokeColor = tone === 'light' ? '#0A0A0A' : '#FFFFFF';
  const strokeOpacity = tone === 'light' ? 0.05 : 0.06;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 1200 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
      >
        <defs>
          <pattern id={gridId} width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              stroke={strokeColor}
              strokeOpacity={strokeOpacity}
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id={beamId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D6282F" stopOpacity="0" />
            <stop offset="50%" stopColor="#D6282F" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D6282F" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="520" fill={`url(#${gridId})`} />

        {/* Architectural bezier trace inspired by motion.dev vector diagrams */}
        <path
          d="M -40 380 C 260 220, 540 440, 860 210 C 1020 96, 1140 160, 1240 110"
          stroke={`url(#${beamId})`}
          strokeWidth="1.5"
          className="motion-beam-path"
        />
        <path
          d="M 120 480 C 400 340, 680 120, 1080 280"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity * 1.6}
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        <circle cx="860" cy="210" r="3.5" fill="#D6282F" fillOpacity="0.7" />
        <circle cx="860" cy="210" r="11" stroke="#D6282F" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="380" cy="306" r="2.5" fill={strokeColor} fillOpacity="0.28" />
      </svg>
    </div>
  );
}
