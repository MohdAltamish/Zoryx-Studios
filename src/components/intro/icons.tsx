export function IntroIcons() {
  return (
    <div
      id="intro-icon-stage"
      className="relative w-[var(--icon-size)] h-[var(--icon-size)] mb-[calc(26px*var(--u))]"
    >
      <svg
        id="icon-brands"
        className="pre-icon absolute inset-0 w-full h-full"
        style={{ opacity: 0, visibility: 'hidden' }}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          id="p-brands-star"
          d="M50 6 Q52 34 55 41 L74 26 Q60 45 94 50 Q60 55 74 74 L55 59 Q52 66 50 94 Q48 66 45 59 L26 74 Q40 55 6 50 Q40 45 26 26 L45 41 Q48 34 50 6 Z"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="miter"
          strokeMiterlimit="16"
        />
        <circle
          id="p-brands-orbit"
          cx="50"
          cy="50"
          r="28"
          stroke="#D6282F"
          strokeWidth="1.8"
          strokeDasharray="14 8"
          strokeLinecap="butt"
        />
      </svg>

      <svg
        id="icon-websites"
        className="pre-icon absolute inset-0 w-full h-full"
        style={{ opacity: 0, visibility: 'hidden' }}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <rect
          id="p-web-frame"
          x="12"
          y="18"
          width="76"
          height="64"
          rx="8"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <line id="p-web-bar" x1="12" y1="36" x2="88" y2="36" stroke="#FFFFFF" strokeWidth="2.2" />
        <circle className="p-web-dot" cx="24" cy="27" r="2.6" fill="#D6282F" />
        <circle className="p-web-dot" cx="34" cy="27" r="2.6" fill="#CFCFCF" opacity="0.65" />
        <path
          id="p-web-accent"
          d="M28 52 L44 52 M28 63 L64 63"
          stroke="#D6282F"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      <svg
        id="icon-stores"
        className="pre-icon absolute inset-0 w-full h-full"
        style={{ opacity: 0, visibility: 'hidden' }}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          id="p-bag-body"
          d="M22 34 L78 34 L82 84 L18 84 Z"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          id="p-bag-handle"
          d="M36 34 C36 16, 64 16, 64 34"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          id="p-bag-heart"
          d="M50 67 C50 67, 40 60, 40 53 C40 49, 43 47, 46 47 C48 47, 49.5 48.5, 50 50 C50.5 48.5, 52 47, 54 47 C57 47, 60 49, 60 53 C60 60, 50 67, 50 67 Z"
          stroke="#D6282F"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        id="icon-campaigns"
        className="pre-icon absolute inset-0 w-full h-full"
        style={{ opacity: 0, visibility: 'hidden' }}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          id="p-mega-horn"
          d="M16 44 L34 44 L64 26 L64 74 L34 56 L16 56 Z"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          id="p-mega-grip"
          d="M26 56 L31 76 L40 76 L35 56"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          id="p-mega-wave1"
          d="M74 40 Q82 50 74 60"
          stroke="#D6282F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          id="p-mega-wave2"
          d="M82 32 Q93 50 82 68"
          stroke="#D6282F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <svg
        id="icon-growth"
        className="pre-icon absolute inset-0 w-full h-full"
        style={{ opacity: 0, visibility: 'hidden' }}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          id="p-growth-axis"
          d="M18 18 L18 82 L84 82"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="p-growth-line"
          d="M26 68 L44 50 L56 58 L78 28"
          stroke="#D6282F"
          strokeWidth="3.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="p-growth-head"
          d="M66 28 L78 28 L78 40"
          stroke="#D6282F"
          strokeWidth="3.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
