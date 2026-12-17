'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { INTRO_SEEN_KEY, prefersReducedMotion, shouldPlayIntro } from '@/lib/motion';
import { trackEvent } from '@/lib/analytics';
import {
  CANONICAL_ORBIT_PATHS,
  CANONICAL_STAR_PATH,
  CANONICAL_Z_PATH,
  ZORYX_WORDMARK_GLYPHS,
} from '@/components/brand/paths';
import { IntroIcons } from './icons';

const INTRO_WORDS = ['brands', 'websites', 'stores', 'campaigns', 'growth'] as const;

function getIntroScale(): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(1, Math.max(0.46, window.innerWidth / 1920));
}

function getLogoScale(): number {
  if (typeof window === 'undefined') return 1;
  const w = window.innerWidth;
  const targetFraction = w >= 1024 ? 0.5 : w >= 640 ? 0.68 : 0.86;
  const targetWidth = Math.min(w * targetFraction, 980);
  return Math.max(0.54, targetWidth / 525);
}

function setBackgroundInert(inert: boolean) {
  const targets = [
    document.getElementById('site-navbar'),
    document.getElementById('main'),
    document.querySelector('footer'),
  ];
  for (const el of targets) {
    if (!el) continue;
    if (inert) {
      el.setAttribute('inert', '');
      el.setAttribute('aria-hidden', 'true');
    } else {
      el.removeAttribute('inert');
      el.removeAttribute('aria-hidden');
    }
  }
}

function hideServerCurtain() {
  const curtain = document.getElementById('zoryx-intro-curtain');
  if (curtain) {
    curtain.dataset.claimed = '1';
    curtain.style.display = 'none';
  }
}

export function IntroClient() {
  const [active, setActive] = useState(false);
  const [uiScale, setUiScale] = useState<number>(getIntroScale);
  const [logoScale, setLogoScale] = useState<number>(getLogoScale);

  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const startTimeRef = useRef<number>(0);
  const finishedRef = useRef(false);

  const finishIntro = useCallback((skipped: boolean) => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    if (skipped) {
      const elapsed = Math.max(0, Math.round(performance.now() - startTimeRef.current));
      trackEvent('intro_skipped', { time_ms: elapsed });
    } else {
      trackEvent('intro_completed');
    }

    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage failures
    }

    setBackgroundInert(false);
    hideServerCurtain();
    setActive(false);

    if (skipped) {
      const main = document.getElementById('main');
      if (main) {
        const h1 = main.querySelector('h1');
        if (h1 instanceof HTMLElement) {
          h1.setAttribute('tabindex', '-1');
          h1.focus({ preventScroll: true });
        }
      }
    }
  }, []);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    const tl = timelineRef.current;
    if (tl) {
      tl.kill();
    }

    const root = rootRef.current;
    if (!root) {
      finishIntro(true);
      return;
    }

    gsap.to(root, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => finishIntro(true),
    });
  }, [finishIntro]);

  useEffect(() => {
    if (!shouldPlayIntro()) {
      hideServerCurtain();
      setBackgroundInert(false);
      return;
    }

    setUiScale(getIntroScale());
    setLogoScale(getLogoScale());
    const onResize = () => {
      setUiScale(getIntroScale());
      setLogoScale(getLogoScale());
    };
    window.addEventListener('resize', onResize);

    setActive(true);
    setBackgroundInert(true);
    startTimeRef.current = performance.now();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (prefersReducedMotion()) {
        timelineRef.current?.kill();
        finishIntro(true);
      }
    };
    mq.addEventListener('change', onMotionChange);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('keydown', onKeyDown);
      timelineRef.current?.kill();
      setBackgroundInert(false);
    };
  }, [finishIntro, handleSkip]);

  useEffect(() => {
    if (!active || !rootRef.current) return;

    let cancelled = false;
    const root = rootRef.current;

    const runTimeline = async () => {
      // Load Geist SemiBold on demand for intro words, waiting up to 1.2s
      try {
        const fontFace = new FontFace('Geist', 'url(/fonts/Geist-SemiBold.woff2) format("woff2")', {
          weight: '600',
          style: 'normal',
        });
        const fontPromise = fontFace.load().then((loaded) => {
          document.fonts.add(loaded);
        });
        await Promise.race([
          Promise.all([fontPromise, document.fonts.ready]),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      } catch {
        // Proceed with loaded weights on timeout/error
      }

      if (cancelled) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          paused: true,
          onComplete: () => finishIntro(false),
        });
        timelineRef.current = tl;

        const prepStroke = (sel: string): number => {
          const el = root.querySelector<SVGGeometryElement>(sel);
          if (!el || typeof el.getTotalLength !== 'function') return 200;
          const len = Math.ceil(el.getTotalLength()) + 4;
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          return len;
        };

        const lenBrandsStar = prepStroke('#p-brands-star');
        const lenWebFrame = prepStroke('#p-web-frame');
        const lenWebBar = prepStroke('#p-web-bar');
        const lenWebAccent = prepStroke('#p-web-accent');
        const lenBagBody = prepStroke('#p-bag-body');
        const lenBagHandle = prepStroke('#p-bag-handle');
        const lenBagHeart = prepStroke('#p-bag-heart');
        const lenMegaHorn = prepStroke('#p-mega-horn');
        const lenMegaGrip = prepStroke('#p-mega-grip');
        const lenMegaW1 = prepStroke('#p-mega-wave1');
        const lenMegaW2 = prepStroke('#p-mega-wave2');
        const lenGrowthAxis = prepStroke('#p-growth-axis');
        const lenGrowthLine = prepStroke('#p-growth-line');
        const lenGrowthHead = prepStroke('#p-growth-head');

        gsap.set(
          ['#icon-brands', '#icon-websites', '#icon-stores', '#icon-campaigns', '#icon-growth'],
          {
            autoAlpha: 0,
          },
        );
        gsap.set('.pre-word .ch', { yPercent: 120, opacity: 0 });
        gsap.set('#p-brands-orbit', { opacity: 0, scale: 0.88, transformOrigin: '50% 50%' });
        gsap.set('.p-web-dot', { scale: 0, transformOrigin: '50% 50%' });
        gsap.set('#pre-center', { opacity: 1, scale: 1, filter: 'blur(0px)' });
        gsap.set('#pre-glow-orb', { opacity: 1 });

        gsap.set('#logo-mover', { x: 0, y: 0, scale: 1, opacity: 1, transformOrigin: '50% 50%' });
        gsap.set('#emblem-star', { opacity: 0, scale: 0.78, transformOrigin: '50% 50%' });
        gsap.set('#emblem-orbit', { opacity: 0, scale: 0.86, transformOrigin: '50% 50%' });
        gsap.set('#emblem-z', { opacity: 0, scale: 0.72, transformOrigin: '50% 50%' });
        gsap.set('#logo-wordmark .lch', { opacity: 0, filter: 'blur(6px)', x: -6 });
        gsap.set('#logo-rule', { scaleY: 0, opacity: 0, transformOrigin: '50% 50%' });
        gsap.set('#logo-descriptor', { opacity: 0, x: -8 });

        const enterWord = (sel: string, t: number) => {
          tl.fromTo(
            `${sel} .ch`,
            { yPercent: 120, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.24,
              stagger: 0.018,
              ease: 'power3.out',
              immediateRender: false,
            },
            t,
          );
        };

        const exitWord = (sel: string, t: number) => {
          tl.fromTo(
            `${sel} .ch`,
            { yPercent: 0, opacity: 1 },
            {
              yPercent: -120,
              opacity: 0,
              duration: 0.2,
              stagger: 0.016,
              ease: 'power3.in',
              immediateRender: false,
            },
            t,
          );
        };

        // Beat 1: brands.
        tl.fromTo(
          '#icon-brands',
          { autoAlpha: 0, scale: 1 },
          { autoAlpha: 1, scale: 1, duration: 0.06 },
          0.1,
        );
        tl.fromTo(
          '#p-brands-star',
          { strokeDashoffset: lenBrandsStar },
          { strokeDashoffset: 0, duration: 0.3, ease: 'power2.out' },
          0.1,
        );
        tl.fromTo(
          '#p-brands-orbit',
          { opacity: 0, scale: 0.86 },
          { opacity: 0.88, scale: 1, duration: 0.24, ease: 'power2.out' },
          0.22,
        );
        enterWord('#word-brands', 0.22);

        // Beat 2: websites.
        exitWord('#word-brands', 0.57);
        tl.fromTo(
          '#icon-brands',
          { autoAlpha: 1, scale: 1 },
          { autoAlpha: 0, scale: 0.86, duration: 0.14, ease: 'power2.in', immediateRender: false },
          0.56,
        );
        tl.fromTo(
          '#icon-websites',
          { autoAlpha: 0, scale: 1 },
          { autoAlpha: 1, scale: 1, duration: 0.06, immediateRender: false },
          0.65,
        );
        tl.fromTo(
          '#p-web-frame',
          { strokeDashoffset: lenWebFrame },
          { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' },
          0.65,
        );
        tl.fromTo(
          '#p-web-bar',
          { strokeDashoffset: lenWebBar },
          { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' },
          0.72,
        );
        tl.fromTo(
          '.p-web-dot',
          { scale: 0 },
          { scale: 1, duration: 0.14, stagger: 0.04, ease: 'back.out(1.6)' },
          0.76,
        );
        tl.fromTo(
          '#p-web-accent',
          { strokeDashoffset: lenWebAccent },
          { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' },
          0.78,
        );
        enterWord('#word-websites', 0.68);

        // Beat 3: stores.
        exitWord('#word-websites', 1.3);
        tl.fromTo(
          '#icon-websites',
          { autoAlpha: 1, scale: 1 },
          { autoAlpha: 0, scale: 0.86, duration: 0.14, ease: 'power2.in', immediateRender: false },
          1.28,
        );
        tl.fromTo(
          '#icon-stores',
          { autoAlpha: 0, scale: 1 },
          { autoAlpha: 1, scale: 1, duration: 0.06, immediateRender: false },
          1.38,
        );
        tl.fromTo(
          '#p-bag-body',
          { strokeDashoffset: lenBagBody },
          { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' },
          1.38,
        );
        tl.fromTo(
          '#p-bag-handle',
          { strokeDashoffset: lenBagHandle },
          { strokeDashoffset: 0, duration: 0.18, ease: 'power2.out' },
          1.44,
        );
        tl.fromTo(
          '#p-bag-heart',
          { strokeDashoffset: lenBagHeart },
          { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' },
          1.5,
        );
        tl.fromTo(
          '#p-bag-heart',
          { scale: 1, transformOrigin: '50% 50%' },
          {
            scale: 1.18,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out',
            immediateRender: false,
          },
          1.7,
        );
        enterWord('#word-stores', 1.4);

        // Beat 4: campaigns.
        exitWord('#word-stores', 1.97);
        tl.fromTo(
          '#icon-stores',
          { autoAlpha: 1, scale: 1 },
          { autoAlpha: 0, scale: 0.86, duration: 0.14, ease: 'power2.in', immediateRender: false },
          1.95,
        );
        tl.fromTo(
          '#icon-campaigns',
          { autoAlpha: 0, scale: 1 },
          { autoAlpha: 1, scale: 1, duration: 0.06, immediateRender: false },
          2.04,
        );
        tl.fromTo(
          '#p-mega-horn',
          { strokeDashoffset: lenMegaHorn },
          { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' },
          2.04,
        );
        tl.fromTo(
          '#p-mega-grip',
          { strokeDashoffset: lenMegaGrip },
          { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' },
          2.1,
        );
        tl.fromTo(
          '#p-mega-wave1',
          { strokeDashoffset: lenMegaW1 },
          { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' },
          2.18,
        );
        tl.fromTo(
          '#p-mega-wave2',
          { strokeDashoffset: lenMegaW2 },
          { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' },
          2.24,
        );
        enterWord('#word-campaigns', 2.06);

        // Beat 5: growth.
        exitWord('#word-campaigns', 2.63);
        tl.fromTo(
          '#icon-campaigns',
          { autoAlpha: 1, scale: 1 },
          { autoAlpha: 0, scale: 0.86, duration: 0.14, ease: 'power2.in', immediateRender: false },
          2.61,
        );
        tl.fromTo(
          '#icon-growth',
          { autoAlpha: 0, scale: 1 },
          { autoAlpha: 1, scale: 1, duration: 0.06, immediateRender: false },
          2.7,
        );
        tl.fromTo(
          '#p-growth-axis',
          { strokeDashoffset: lenGrowthAxis },
          { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' },
          2.7,
        );
        tl.fromTo(
          '#p-growth-line',
          { strokeDashoffset: lenGrowthLine },
          { strokeDashoffset: 0, duration: 0.26, ease: 'power2.out' },
          2.76,
        );
        tl.fromTo(
          '#p-growth-head',
          { strokeDashoffset: lenGrowthHead },
          { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' },
          2.94,
        );
        enterWord('#word-growth', 2.72);

        // Beat 6: Blur-dissolve out
        tl.fromTo(
          '#pre-center',
          { opacity: 1, scale: 1, filter: 'blur(0px)' },
          {
            opacity: 0,
            scale: 0.94,
            filter: 'blur(14px)',
            duration: 0.28,
            ease: 'power2.in',
            immediateRender: false,
          },
          3.35,
        );

        // Beat 7: Logo lockup reveal (3.60s)
        tl.fromTo(
          '#emblem-star',
          { opacity: 0, scale: 0.78 },
          { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' },
          3.6,
        );
        tl.fromTo(
          '#emblem-orbit',
          { opacity: 0, scale: 0.86 },
          { opacity: 1, scale: 1, duration: 0.26, ease: 'power2.out' },
          3.66,
        );
        tl.fromTo(
          '#emblem-z',
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1, duration: 0.22, ease: 'back.out(1.4)' },
          3.72,
        );
        tl.fromTo(
          '#logo-wordmark .lch',
          { opacity: 0, filter: 'blur(6px)', x: -6 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            x: 0,
            duration: 0.2,
            stagger: 0.045,
            ease: 'power3.out',
          },
          3.74,
        );
        tl.fromTo(
          '#logo-rule',
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.2, ease: 'power2.out' },
          4.02,
        );
        tl.fromTo(
          '#logo-descriptor',
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' },
          4.04,
        );

        // Beat 8: Measured flight to real navbar logo slot + curtain fade (4.63s -> 5.22s)
        tl.call(
          () => {
            const mover = root.querySelector<HTMLElement>('#logo-mover');
            const emblem = root.querySelector<HTMLElement>('#logo-emblem');
            const navLogoSlot = document.getElementById('navbar-logo-slot');
            if (!mover || !emblem || !navLogoSlot) return;

            const moverRect = mover.getBoundingClientRect();
            const emblemRect = emblem.getBoundingClientRect();
            const targetEmblem = navLogoSlot.querySelector('svg') ?? navLogoSlot;
            const targetRect = targetEmblem.getBoundingClientRect();

            const targetScale =
              emblemRect.width > 0 ? Math.max(0.12, targetRect.width / emblemRect.width) : 0.3;

            // Align emblem center in mover with navbar emblem center
            const emblemCenterX = emblemRect.left + emblemRect.width / 2;
            const emblemCenterY = emblemRect.top + emblemRect.height / 2;
            const moverCenterX = moverRect.left + moverRect.width / 2;
            const moverCenterY = moverRect.top + moverRect.height / 2;

            const offsetFromMoverCenterX = (emblemCenterX - moverCenterX) * targetScale;
            const offsetFromMoverCenterY = (emblemCenterY - moverCenterY) * targetScale;

            const targetCenterX = targetRect.left + targetRect.width / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;

            const dx = targetCenterX - moverCenterX - offsetFromMoverCenterX;
            const dy = targetCenterY - moverCenterY - offsetFromMoverCenterY;

            // Keep wordmark & rule visible mid-flight, then cross-fade onto navbar emblem at landing
            gsap.to(['#logo-wordmark', '#logo-rule', '#logo-descriptor'], {
              opacity: 0,
              duration: 0.2,
              delay: 0.34,
              ease: 'power2.in',
            });

            gsap.to(mover, {
              x: dx,
              y: dy,
              scale: targetScale,
              duration: 0.58,
              ease: 'power3.inOut',
            });

            // Hero entrance settle underneath while curtain fades
            const heroLines = document.querySelectorAll('.hero-line');
            const heroSub = document.querySelector('.hero-subcopy');
            const heroCtas = document.querySelector('.hero-ctas');

            if (heroLines.length > 0) {
              gsap.fromTo(
                heroLines,
                { opacity: 0, y: 24, filter: 'blur(6px)' },
                {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  duration: 0.44,
                  stagger: 0.08,
                  ease: 'power4.out',
                },
              );
            }
            if (heroSub) {
              gsap.fromTo(
                heroSub,
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.4, delay: 0.28, ease: 'power3.out' },
              );
            }
            if (heroCtas) {
              gsap.fromTo(
                heroCtas,
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, duration: 0.42, delay: 0.3, ease: 'power3.out' },
              );
            }
          },
          [],
          4.63,
        );

        tl.fromTo(
          '#intro-backdrop',
          { opacity: 1 },
          { opacity: 0, duration: 0.58, ease: 'power2.inOut', immediateRender: false },
          4.63,
        );
        tl.to(root, { opacity: 0, duration: 0.14, ease: 'power2.out' }, 5.12);

        hideServerCurtain();
        tl.play(0);
      }, root);

      return () => ctx.revert();
    };

    const cleanupPromise = runTimeline();

    return () => {
      cancelled = true;
      void cleanupPromise;
    };
  }, [active, finishIntro]);

  if (!active || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Zoryx Studios introduction"
      className="fixed inset-0 z-[110] overflow-hidden select-none"
      style={
        {
          '--u': String(uiScale),
          '--icon-size': 'calc(108px * var(--u))',
        } as React.CSSProperties
      }
    >
      <div id="intro-backdrop" className="absolute inset-0 bg-dark-surface">
        <div
          id="pre-glow-orb"
          className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[min(1120px,130vw)] h-[min(820px,95vh)]"
          style={{
            background:
              'radial-gradient(50% 50% at 50% 50%, rgba(214, 40, 47, 0.18) 0%, rgba(214, 40, 47, 0.05) 48%, rgba(11, 11, 11, 0) 76%)',
          }}
        />
      </div>

      {/* Preloader stage */}
      <div
        id="pre-center"
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[min(1100px,94vw)] flex flex-col items-center justify-center"
        style={{ opacity: 0 }}
      >
        <IntroIcons />

        <div
          id="pre-eyebrow"
          className="font-label font-medium uppercase text-dark-muted mb-[calc(14px*var(--u))]"
          style={{ fontSize: 'max(11px, calc(16px * var(--u)))', letterSpacing: '0.24em' }}
        >
          WE BUILD
        </div>

        <div
          id="word-mask"
          className="relative w-full overflow-hidden"
          style={{ height: 'calc(136px * var(--u))' }}
        >
          {INTRO_WORDS.map((word) => (
            <div
              key={word}
              id={`word-${word}`}
              className="pre-word absolute inset-0 flex items-center justify-center font-display font-medium text-dark-primary"
              style={{
                fontSize: 'calc(116px * var(--u))',
                lineHeight: 1.04,
                letterSpacing: '-0.04em',
              }}
            >
              {word.split('').map((ch, idx) => (
                <span key={`${word}-${idx}`} className="ch inline-block" style={{ opacity: 0 }}>
                  {ch}
                </span>
              ))}
              <span
                className="ch dot-sq inline-block bg-accent self-end"
                style={{
                  opacity: 0,
                  width: 'calc(18px * var(--u))',
                  height: 'calc(18px * var(--u))',
                  marginLeft: 'calc(6px * var(--u))',
                  marginBottom: 'calc(14px * var(--u))',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Logo lockup & morph stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          id="logo-mover"
          className="pointer-events-none flex items-center justify-center whitespace-nowrap shrink-0"
          style={
            {
              '--l': String(logoScale),
              gap: 'calc(18px * var(--l))',
              opacity: 0,
            } as React.CSSProperties
          }
        >
          <svg
            id="logo-emblem"
            viewBox="-215 -215 430 430"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
            style={{
              width: 'calc(82px * var(--l))',
              height: 'calc(82px * var(--l))',
            }}
          >
            <g id="emblem-orbit" fill="#D6282F" fillRule="evenodd" style={{ opacity: 0 }}>
              {CANONICAL_ORBIT_PATHS.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>
            <g id="emblem-star" fill="#FFFFFF" fillRule="evenodd" style={{ opacity: 0 }}>
              <path d={CANONICAL_STAR_PATH} />
            </g>
            <g id="emblem-z" fill="#D6282F" fillRule="evenodd" style={{ opacity: 0 }}>
              <path d={CANONICAL_Z_PATH} />
            </g>
          </svg>

          <div
            id="logo-text-group"
            className="flex items-center whitespace-nowrap shrink-0"
            style={{ gap: 'calc(14px * var(--l))' }}
          >
            <div
              id="logo-wordmark"
              className="inline-flex items-center"
              style={{ gap: 'calc(5px * var(--l))' }}
            >
              {ZORYX_WORDMARK_GLYPHS.map((glyph, idx) => {
                const widths = [44.3, 57.0, 46.0, 44.9, 54.1];
                const vbs = [
                  '-20 -730 691 860',
                  '-20 -730 878 860',
                  '-20 -730 717 860',
                  '-20 -730 701 860',
                  '-20 -730 835 860',
                ];
                return (
                  <span key={idx} className="lch inline-flex items-center" style={{ opacity: 0 }}>
                    <svg
                      viewBox={vbs[idx]}
                      fill="#FFFFFF"
                      aria-hidden="true"
                      style={{
                        width: `calc(${widths[idx]}px * var(--l))`,
                        height: 'calc(62px * var(--l))',
                      }}
                    >
                      <g transform="scale(1,-1)">
                        <path d={glyph.d} />
                      </g>
                    </svg>
                  </span>
                );
              })}
            </div>
            <div
              id="logo-rule"
              className="bg-accent shrink-0"
              style={{
                width: '1.5px',
                height: 'calc(28px * var(--l))',
                opacity: 0,
              }}
            />
            <div
              id="logo-descriptor"
              className="font-label uppercase text-dark-muted leading-none shrink-0"
              style={{
                fontSize: 'max(11px, calc(20px * var(--l)))',
                letterSpacing: '0.24em',
                opacity: 0,
              }}
            >
              STUDIOS
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
