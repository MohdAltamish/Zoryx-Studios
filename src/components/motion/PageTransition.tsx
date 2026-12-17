'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { prefersReducedMotion } from '@/lib/motion';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (prefersReducedMotion()) {
      return;
    }

    setAnimating(true);
    const timer = window.setTimeout(() => setAnimating(false), 480);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div key={pathname} className={animating ? 'page-enter' : undefined}>
      {children}
    </div>
  );
}
