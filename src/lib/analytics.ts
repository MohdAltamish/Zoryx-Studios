export type AnalyticsEventName =
  | 'pageview'
  | 'cta_click'
  | 'service_interest'
  | 'package_interest'
  | 'intro_skipped'
  | 'intro_completed'
  | 'form_start'
  | 'form_submit_success'
  | 'form_submit_error'
  | 'outbound_click'
  | 'faq_open';

type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
    umami?: {
      track: (event: string, props?: EventProps) => void;
    };
  }
}

export function trackEvent(name: AnalyticsEventName, props?: EventProps): void {
  if (typeof window === 'undefined') return;

  if (typeof window.plausible === 'function') {
    window.plausible(name, props ? { props } : undefined);
    return;
  }

  if (window.umami && typeof window.umami.track === 'function') {
    window.umami.track(name, props);
  }
}
