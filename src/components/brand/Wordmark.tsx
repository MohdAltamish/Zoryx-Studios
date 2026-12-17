'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { prefersReducedMotion } from '@/lib/motion';

interface WordmarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

const LETTERS = 'ZORYX STUDIOS'.split('');

export function Wordmark({ tone = 'dark', className }: WordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursorIndex, setCursorIndex] = useState<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setCursorIndex(ratio * (LETTERS.length - 1));
  };

  const reduceMotion = typeof window !== 'undefined' && prefersReducedMotion();

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCursorIndex(null)}
      className={cn(
        'font-display text-[clamp(1.7rem,9.5vw,9rem)] font-medium tracking-[-0.045em] select-none leading-[0.94] whitespace-nowrap cursor-default',
        tone === 'dark' ? 'text-dark-primary' : 'text-light-primary',
        className,
      )}
    >
      {LETTERS.map((ch, idx) => {
        if (ch === ' ') {
          return <span key={idx}> </span>;
        }

        let style: React.CSSProperties | undefined;
        if (cursorIndex !== null) {
          const dist = Math.abs(idx - cursorIndex);
          if (dist < 0.75) {
            style = {
              color: '#D6282F',
              transform: reduceMotion ? undefined : 'translateY(-3px)',
            };
          } else if (dist < 1.65) {
            style = {
              color: '#E8484E',
              transform: reduceMotion ? undefined : 'translateY(-1.5px)',
            };
          } else if (dist < 2.55) {
            style = {
              color: '#F39A9D',
            };
          }
        }

        return (
          <span key={idx} className="wordmark-letter" style={style}>
            {ch}
          </span>
        );
      })}
    </div>
  );
}
