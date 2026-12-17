export function OrbitalBackdrop({ centered = false }: { centered?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: centered
            ? 'radial-gradient(50% 50% at 50% 50%, rgba(214, 40, 47, 0.14) 0%, rgba(11, 11, 11, 0) 72%)'
            : 'radial-gradient(50% 55% at 84% 38%, rgba(214, 40, 47, 0.14) 0%, rgba(11, 11, 11, 0) 72%)',
        }}
      />
      <svg
        viewBox="0 0 800 420"
        fill="none"
        className={
          centered
            ? 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] max-w-none opacity-45'
            : 'absolute -right-24 -top-12 w-[560px] max-w-none opacity-45'
        }
      >
        <ellipse
          cx="400"
          cy="210"
          rx="270"
          ry="130"
          transform="rotate(-18 400 210)"
          stroke="#D6282F"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <ellipse
          cx="420"
          cy="220"
          rx="340"
          ry="170"
          transform="rotate(24 420 220)"
          stroke="#2C2C2C"
          strokeWidth="1"
        />
        <path
          d="M520 74L522.4 81.6L530 84L522.4 86.4L520 94L517.6 86.4L510 84L517.6 81.6L520 74Z"
          fill="#FFFFFF"
          fillOpacity="0.38"
        />
        <circle cx="240" cy="140" r="1.5" fill="#D6282F" fillOpacity="0.5" />
      </svg>
    </div>
  );
}
