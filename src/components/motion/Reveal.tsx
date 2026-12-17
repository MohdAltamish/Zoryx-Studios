'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { prefersReducedMotion } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'default' | 'hidden' | 'visible'>('default');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Never hide elements already in or above the viewport on hydration
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    setState('hidden');

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -32px 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clampedDelay = Math.min(Math.max(delay, 0), 320);

  return (
    <div
      ref={ref}
      data-reveal-state={state === 'default' ? undefined : state}
      style={clampedDelay > 0 ? { transitionDelay: `${clampedDelay}ms` } : undefined}
      className={cn('reveal', className)}
    >
      {children}
    </div>
  );
}
