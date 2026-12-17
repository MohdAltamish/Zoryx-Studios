'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { WorkItem } from '@/content/work';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { Pill } from '@/components/ui/Pill';
import { ArrowOutwardIcon } from '@/components/ui/Icons';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

interface WorkShowcaseProps {
  items: readonly WorkItem[];
  priorityFirst?: boolean;
  className?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function WorkShowcase({ items, priorityFirst = false, className }: WorkShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const maxIndex = Math.max(items.length - 1, 0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (maxIndex === 0 || reducedMotion) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const computeTarget = () => {
      const trackEl = trackRef.current;
      const stageEl = stageRef.current;
      if (!trackEl || !stageEl) return 0;

      const rect = trackEl.getBoundingClientRect();
      const stickyTop = parseFloat(window.getComputedStyle(stageEl).top) || 0;
      const scrollable = Math.max(trackEl.offsetHeight - stageEl.offsetHeight, 1);
      const scrolled = clamp(-rect.top + stickyTop, 0, scrollable);
      return (scrolled / scrollable) * maxIndex;
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0008) {
        currentProgressRef.current = target;
        setProgress(target);
        rafRef.current = null;
        return;
      }

      const next = current + diff * 0.16;
      currentProgressRef.current = next;
      setProgress(next);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetProgressRef.current = computeTarget();
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    // Sync initial scroll position without animation lag
    const initial = computeTarget();
    targetProgressRef.current = initial;
    currentProgressRef.current = initial;
    setProgress(initial);

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [maxIndex, reducedMotion]);

  const jumpToProject = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, maxIndex);
      if (prefersReducedMotion() || reducedMotion || maxIndex === 0) {
        targetProgressRef.current = clamped;
        currentProgressRef.current = clamped;
        setProgress(clamped);
        return;
      }

      const trackEl = trackRef.current;
      const stageEl = stageRef.current;
      if (!trackEl || !stageEl) return;

      const stickyTop = parseFloat(window.getComputedStyle(stageEl).top) || 0;
      const scrollable = Math.max(trackEl.offsetHeight - stageEl.offsetHeight, 1);
      const trackPageTop = trackEl.getBoundingClientRect().top + window.scrollY;
      const targetY = trackPageTop - stickyTop + (clamped / maxIndex) * scrollable;

      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [maxIndex, reducedMotion],
  );

  if (items.length === 0) {
    return null;
  }

  const activeIndex = clamp(Math.round(progress), 0, maxIndex);
  const activeWork = items[activeIndex] ?? items[0]!;
  const isInteractiveScroll = items.length > 1 && !reducedMotion;

  return (
    <div
      ref={trackRef}
      className={cn('relative w-full', className)}
      style={isInteractiveScroll ? { height: `${items.length * 90}vh` } : undefined}
    >
      <div
        ref={stageRef}
        className={cn(
          'floating-dark-shell relative w-full rounded-[24px] md:rounded-[34px] bg-dark-surface overflow-hidden flex flex-col justify-between p-gutter-md sm:p-gutter-lg md:p-gutter-xl',
          isInteractiveScroll
            ? 'sticky top-[max(16px,7vh)] h-[min(82vh,680px)] min-h-[460px]'
            : 'min-h-[480px] md:min-h-[580px]',
        )}
      >
        {/* Synchronized blurred ambient backdrop stack */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {items.map((work, idx) => {
            const reveal = idx === 0 ? 1 : clamp(progress - (idx - 1), 0, 1);
            const outgoing = idx < maxIndex ? clamp(progress - idx, 0, 1) : 0;
            const hidden = reveal <= 0.001 || outgoing >= 0.999;

            return (
              <div
                key={`bg-${work.slug}`}
                className="absolute inset-0 will-change-[clip-path]"
                style={{
                  zIndex: idx + 1,
                  visibility: hidden ? 'hidden' : 'visible',
                  clipPath:
                    idx === 0 ? undefined : `inset(${((1 - reveal) * 100).toFixed(3)}% 0 0 0)`,
                }}
              >
                <picture>
                  <source type="image/avif" srcSet={`${work.imageBase}-640.avif`} />
                  <source type="image/webp" srcSet={`${work.imageBase}-640.webp`} />
                  <img
                    src={`${work.imageBase}-640.webp`}
                    alt=""
                    width={640}
                    height={400}
                    loading={idx === 0 && priorityFirst ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover scale-125 blur-[56px] saturate-150 brightness-[0.36]"
                  />
                </picture>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(80% 70% at 50% 45%, rgba(11,11,11,0.12) 0%, rgba(11,11,11,0.72) 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Top subtle scroll hint */}
        <div className="relative z-20 flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-[0.14em] text-dark-muted">
            {isInteractiveScroll ? 'Scroll to explore' : 'Featured concepts'}
          </span>
          <span className="font-label text-label-sm uppercase tracking-[0.14em] text-dark-muted">
            {formatIndex(activeIndex)} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        {/* Center sharp rounded showcase frame */}
        <div className="relative z-20 my-auto flex items-center justify-center py-gutter-md">
          <Link
            href={activeWork.href}
            aria-label={`${activeWork.title} — ${activeWork.subtitle}. Open project enquiry.`}
            className="group relative block w-full max-w-[820px] aspect-[16/10] rounded-[18px] md:rounded-[24px] overflow-hidden border border-white/15 bg-dark-surface-variant shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-hover-lift ease-hover-lift hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {items.map((work, idx) => {
              const reveal = idx === 0 ? 1 : clamp(progress - (idx - 1), 0, 1);
              const outgoing = idx < maxIndex ? clamp(progress - idx, 0, 1) : 0;
              const hidden = reveal <= 0.001 || outgoing >= 0.999;
              const avifSrcSet = `${work.imageBase}-640.avif 640w, ${work.imageBase}-960.avif 960w, ${work.imageBase}-1280.avif 1280w, ${work.imageBase}-1920.avif 1920w`;
              const webpSrcSet = `${work.imageBase}-640.webp 640w, ${work.imageBase}-960.webp 960w, ${work.imageBase}-1280.webp 1280w, ${work.imageBase}-1920.webp 1920w`;
              const sizes = '(min-width: 1024px) 820px, 92vw';

              const titleShiftY = (1 - reveal) * 44 - outgoing * 44;
              const imageShiftY = -outgoing * 5;
              const imageScale = 1 + (1 - reveal) * 0.06;

              return (
                <div
                  key={work.slug}
                  aria-hidden={idx !== activeIndex}
                  className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                  style={{
                    zIndex: idx + 1,
                    visibility: hidden ? 'hidden' : 'visible',
                    clipPath:
                      idx === 0 ? undefined : `inset(${((1 - reveal) * 100).toFixed(3)}% 0 0 0)`,
                  }}
                >
                  <picture>
                    <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
                    <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
                    <img
                      src={`${work.imageBase}-1280.webp`}
                      alt={idx === activeIndex ? work.alt : ''}
                      width={1280}
                      height={800}
                      loading={idx === 0 && priorityFirst ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover will-change-transform"
                      style={{
                        transform: `translate3d(0, ${imageShiftY.toFixed(2)}%, 0) scale(${imageScale.toFixed(4)})`,
                        filter: `brightness(${(1 - outgoing * 0.25).toFixed(3)})`,
                      }}
                    />
                  </picture>

                  {/* Soft radial contrast scrim for center display title */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(64% 58% at 50% 50%, rgba(11,11,11,0.68) 0%, rgba(11,11,11,0.34) 55%, rgba(11,11,11,0.18) 100%)',
                    }}
                  />

                  {/* Centered display title with vertical parallax */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-gutter-lg">
                    <span
                      className="font-display font-medium text-dark-primary text-center tracking-[-0.035em] leading-[1.06] text-[clamp(24px,4.2vw,52px)] max-w-[16ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] will-change-transform"
                      style={{
                        transform: `translate3d(0, ${titleShiftY.toFixed(1)}px, 0)`,
                      }}
                    >
                      {work.title}
                      <span className="text-accent-on-dark">.</span>
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Top card chrome: Concept badge + action orb */}
            <div className="pointer-events-none absolute inset-x-gutter-md top-gutter-md z-30 flex items-center justify-between gap-gutter-sm">
              {activeWork.isConcept ? (
                <Pill
                  tone="dark"
                  uppercase
                  className="bg-black/75 border-white/25 text-white backdrop-blur-md"
                >
                  Concept
                </Pill>
              ) : (
                <span />
              )}

              <span
                aria-hidden="true"
                className="btn-card-orb inline-flex items-center justify-center w-10 h-10 rounded-full text-white transition-transform duration-hover-lift ease-hover-lift group-hover:scale-105"
              >
                <ArrowOutwardIcon className="text-title-md transition-transform duration-hover-lift ease-hover-lift group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom metadata & project step controls */}
        <div className="relative z-20 mx-auto w-full max-w-[820px] flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-t border-white/10 pt-gutter-md">
          <div className="flex items-baseline gap-gutter-md min-w-0">
            <span className="font-label text-label-md shrink-0 tabular-nums">
              <span className="text-accent-on-dark">{formatIndex(activeIndex)}</span>
              <span className="text-dark-muted"> / {String(items.length).padStart(2, '0')}</span>
            </span>
            <h3 className="font-title text-title-md sm:text-title-lg text-dark-primary truncate">
              {activeWork.title}
              <span className="text-accent-on-dark">.</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-[0.12em] text-dark-muted">
              {activeWork.subtitle}
            </span>

            {items.length > 1 ? (
              <div className="flex items-center gap-1.5" role="group" aria-label="Select project">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <LiquidButton
                      key={item.slug}
                      type="button"
                      variant="unstyled"
                      size="unstyled"
                      glassTone="dark"
                      aria-label={`Show project ${idx + 1}: ${item.title}`}
                      aria-pressed={isActive}
                      onClick={() => jumpToProject(idx)}
                      className={cn(
                        'min-w-[44px] min-h-[44px] px-3 rounded-full font-label text-label-sm tabular-nums transition-[transform,opacity,background-color] duration-hover-lift ease-hover-lift',
                        isActive
                          ? 'btn-glass-primary text-on-accent'
                          : 'btn-glass-dark text-dark-secondary hover:text-dark-primary opacity-80 hover:opacity-100',
                      )}
                    >
                      {formatIndex(idx)}
                    </LiquidButton>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
