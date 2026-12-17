'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { trackEvent, type AnalyticsEventName } from '@/lib/analytics';

function AnalyticsListener() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent('pageview', { path: pathname });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>('[data-track-event]');
      if (!el) return;
      const eventName = el.getAttribute('data-track-event') as AnalyticsEventName | null;
      const rawProps = el.getAttribute('data-track-props');
      if (!eventName) return;
      try {
        const props = rawProps
          ? (JSON.parse(rawProps) as Record<string, string | number | boolean>)
          : undefined;
        trackEvent(eventName, props);
      } catch {
        trackEvent(eventName);
      }
    };

    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

export function AnalyticsScript() {
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN?.trim();

  return (
    <>
      <AnalyticsListener />
      {domain ? (
        <Script
          defer
          data-domain={domain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
