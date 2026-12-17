'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface DynamicTextProps {
  text: string;
  className?: string;
  staggerMs?: number;
}

export function DynamicText({ text, className, staggerMs = 34 }: DynamicTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      return;
    }

    setState('pending');

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <span
      ref={ref}
      data-dynamic-text={state === 'idle' ? undefined : state}
      className={cn('dynamic-text', className)}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span
            className="dynamic-word inline-block"
            style={
              state !== 'idle'
                ? { transitionDelay: `${Math.min(idx * staggerMs, 380)}ms` }
                : undefined
            }
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
