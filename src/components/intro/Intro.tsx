'use client';

import dynamic from 'next/dynamic';
import { features } from '@/content/site';

const LazyIntroClient = dynamic(() => import('./IntroClient').then((mod) => mod.IntroClient), {
  ssr: false,
});

export function Intro() {
  if (!features.intro) {
    return null;
  }

  return (
    <>
      <div
        id="zoryx-intro-curtain"
        aria-hidden="true"
        suppressHydrationWarning
        className="fixed inset-0 z-[100] bg-dark-surface pointer-events-none"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var c=document.getElementById('zoryx-intro-curtain');if(!c)return;var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var ua=navigator.userAgent||'';var bot=/bot|crawler|spider|lighthouse|pagespeed/i.test(ua);var conn=navigator.connection;var slow=conn&&(conn.saveData||conn.effectiveType==='slow-2g'||conn.effectiveType==='2g');var seen=sessionStorage.getItem('zoryx:intro-seen');if(rm||bot||slow||seen||window.location.pathname!=='/'){c.style.display='none';return;}setTimeout(function(){var el=document.getElementById('zoryx-intro-curtain');if(el&&!el.dataset.claimed){el.style.display='none';}},2500);}catch(e){var c2=document.getElementById('zoryx-intro-curtain');if(c2)c2.style.display='none';}})();`,
        }}
      />
      <noscript>
        <style>{`#zoryx-intro-curtain{display:none!important;}`}</style>
      </noscript>
      <LazyIntroClient />
    </>
  );
}
