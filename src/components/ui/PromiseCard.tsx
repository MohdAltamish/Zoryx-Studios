import type { PromiseItem } from '@/content/process';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { ArrowOutwardIcon } from '@/components/ui/Icons';

const glowCycle = [
  'card-glow-crimson',
  'card-glow-slate',
  'card-glow-ember',
  'card-glow-sage',
] as const;

export function PromiseCard({ promise }: { promise: PromiseItem }) {
  const numIdx = Math.max(0, (Number.parseInt(promise.index, 10) || 1) - 1);
  const glowClass = glowCycle[numIdx % glowCycle.length];

  return (
    <article className="card-dark-glow group rounded-[20px] p-gutter-xl flex flex-col justify-between gap-gutter-xl h-full overflow-hidden transition-[transform,border-color] duration-hover-lift ease-hover-lift hover:-translate-y-1">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-hover-lift ease-hover-lift group-hover:opacity-100 ${glowClass}`}
      />

      <header className="relative flex items-start justify-between gap-gutter-sm">
        <span className="font-display text-[42px] leading-none tracking-tight text-dark-primary">
          {promise.index}
        </span>
        <span
          aria-hidden="true"
          className="btn-card-orb inline-flex items-center justify-center w-9 h-9 rounded-full text-white"
        >
          <ArrowOutwardIcon className="text-body-md transition-transform duration-hover-lift ease-hover-lift group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </header>

      <div className="relative flex flex-col gap-gutter-xs">
        <Heading as="h3" size="title-lg" tone="dark">
          {promise.title}
        </Heading>
        <Body size="body-md" tone="dark" emphasis="secondary">
          {promise.text}
        </Body>
      </div>
    </article>
  );
}
