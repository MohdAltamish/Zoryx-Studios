import type { ProcessStepItem } from '@/content/process';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';

function StepGraphic({ index }: { index: string }) {
  switch (index) {
    case '01':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="24"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <circle
            cx="40"
            cy="40"
            r="14"
            stroke="#D6282F"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="40" cy="40" r="4" fill="#D6282F" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect
            x="18"
            y="18"
            width="44"
            height="44"
            rx="10"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />
          <path
            d="M26 50 C34 26, 46 54, 54 30"
            stroke="#D6282F"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="26" cy="50" r="3" fill="currentColor" />
          <circle cx="54" cy="30" r="3" fill="#D6282F" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect
            x="16"
            y="20"
            width="48"
            height="40"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />
          <line
            x1="16"
            y1="32"
            x2="64"
            y2="32"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M32 42 L26 47 L32 52 M48 42 L54 47 L48 52 M42 40 L38 54"
            stroke="#D6282F"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M40 16 L43 33 L56 24 L47 37 L64 40 L47 43 L56 56 L43 47 L40 64 L37 47 L24 56 L33 43 L16 40 L33 37 L24 24 L37 33 Z"
            stroke="currentColor"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="40" r="5" fill="#D6282F" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M18 56 H62"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 50 L36 38 L46 43 L58 24"
            stroke="#D6282F"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49 24 H58 V33"
            stroke="#D6282F"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ProcessStep({ step }: { step: ProcessStepItem }) {
  return (
    <article className="group rounded-xl card-light-glass p-gutter-lg flex flex-col justify-between gap-gutter-md transition-transform duration-hover-lift ease-hover-lift hover:-translate-y-0.5 h-full">
      <div className="flex items-start justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-accent-on-light">{step.index}</span>
        <div className="text-light-primary transition-transform duration-hover-lift ease-hover-lift group-hover:scale-105">
          <StepGraphic index={step.index} />
        </div>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <Heading as="h3" size="title-lg" tone="light">
          {step.title}
        </Heading>
        <Body size="body-md" tone="light" emphasis="muted">
          {step.text}
        </Body>
      </div>
    </article>
  );
}
