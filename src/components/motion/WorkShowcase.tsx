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
  allHref?: string;
  onSelectProject?: (slug: string) => void;
  onSelectAll?: () => void;
  showAllButton?: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

const ENTER_SPAN = 0.45;
const EXIT_SPAN = 0.45;
const ACTIVE_SCROLL_RATIO = 0.84;

// Zoryx crimson + warm ivory studio lighting matching Hero & Footer
const SHOWCASE_GLOWS = [
  'radial-gradient(64% 60% at 50% 44%, rgba(214, 40, 47, 0.28) 0%, rgba(184, 31, 38, 0.12) 46%, rgba(11, 11, 11, 0) 76%), radial-gradient(42% 38% at 20% 80%, rgba(255, 255, 255, 0.04) 0%, rgba(11, 11, 11, 0) 72%)',
  'radial-gradient(64% 60% at 46% 46%, rgba(232, 72, 78, 0.24) 0%, rgba(214, 40, 47, 0.12) 48%, rgba(11, 11, 11, 0) 76%), radial-gradient(44% 38% at 82% 24%, rgba(255, 255, 255, 0.05) 0%, rgba(11, 11, 11, 0) 72%)',
  'radial-gradient(64% 60% at 54% 44%, rgba(214, 40, 47, 0.26) 0%, rgba(152, 20, 26, 0.14) 48%, rgba(11, 11, 11, 0) 76%), radial-gradient(42% 38% at 78% 78%, rgba(255, 255, 255, 0.045) 0%, rgba(11, 11, 11, 0) 72%)',
] as const;

export function WorkShowcase({
  items,
  priorityFirst = false,
  className,
  allHref = '/work#projects',
  onSelectProject,
  onSelectAll,
  showAllButton = true,
}: WorkShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);

  const backdropRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const scrimRefs = useRef<Array<HTMLDivElement | null>>([]);
  const titleRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastActiveRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const maxIndex = Math.max(items.length - 1, 0);
  const isInteractiveScroll = items.length > 1 && !reducedMotion;

  const applyProgress = useCallback(
    (p: number, interactive: boolean) => {
      const nextActive = clamp(Math.round(p), 0, maxIndex);
      if (nextActive !== lastActiveRef.current) {
        lastActiveRef.current = nextActive;
        setActiveIndex(nextActive);
      }

      const frameWrap = frameWrapRef.current;
      if (frameWrap) {
        if (interactive) {
          const enterProgress = clamp((p + ENTER_SPAN) / ENTER_SPAN, 0, 1);
          const exitProgress = clamp((p - maxIndex) / EXIT_SPAN, 0, 1);
          const frameOffsetY = (1 - enterProgress) * 120 - exitProgress * 120;
          const frameScale = 0.95 + 0.05 * Math.min(enterProgress, 1 - exitProgress);
          const frameOpacity = Math.min(
            clamp(enterProgress * 1.5, 0, 1),
            clamp((1 - exitProgress) * 1.5, 0, 1),
          );
          frameWrap.style.transform = `translate3d(0, ${frameOffsetY.toFixed(2)}px, 0) scale(${frameScale.toFixed(4)})`;
          frameWrap.style.opacity = frameOpacity.toFixed(3);
        } else {
          frameWrap.style.transform = 'translate3d(0, 0, 0) scale(1)';
          frameWrap.style.opacity = '1';
        }
      }

      for (let idx = 0; idx < items.length; idx++) {
        const reveal = idx === 0 ? 1 : clamp(p - (idx - 1), 0, 1);
        const outgoing = idx < maxIndex ? clamp(p - idx, 0, 1) : 0;
        const hidden = reveal <= 0.001 || outgoing >= 0.999;

        const bgEl = backdropRefs.current[idx];
        if (bgEl) {
          const bgOpacity = idx === 0 ? 1 - outgoing : reveal * (1 - outgoing);
          bgEl.style.opacity = bgOpacity.toFixed(3);
          bgEl.style.visibility = bgOpacity <= 0.005 ? 'hidden' : 'visible';
        }

        const cardEl = cardRefs.current[idx];
        if (cardEl) {
          cardEl.style.visibility = hidden ? 'hidden' : 'visible';
          cardEl.style.clipPath =
            idx === 0 ? 'none' : `inset(${((1 - reveal) * 100).toFixed(2)}% 0 0 0)`;
        }

        const imgEl = imageRefs.current[idx];
        if (imgEl) {
          const imageShiftY = (1 - reveal) * 3.5 - outgoing * 5.5;
          const imageScale = 1 + (1 - reveal) * 0.05;
          imgEl.style.transform = `translate3d(0, ${imageShiftY.toFixed(2)}%, 0) scale(${imageScale.toFixed(4)})`;
        }

        const scrimEl = scrimRefs.current[idx];
        if (scrimEl) {
          scrimEl.style.opacity = (outgoing * 0.28).toFixed(3);
        }

        const titleEl = titleRefs.current[idx];
        if (titleEl) {
          const titleShiftY = (1 - reveal) * 44 - outgoing * 44;
          titleEl.style.transform = `translate3d(0, ${titleShiftY.toFixed(1)}px, 0)`;
        }
      }
    },
    [items.length, maxIndex],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (!isInteractiveScroll) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      applyProgress(lastActiveRef.current, false);
      return;
    }

    const computeTarget = () => {
      const trackEl = trackRef.current;
      const stageEl = stageRef.current;
      if (!trackEl || !stageEl) return 0;

      const rect = trackEl.getBoundingClientRect();
      const stickyTop = parseFloat(window.getComputedStyle(stageEl).top) || 0;
      const enterLead = Math.min(stageEl.offsetHeight * 0.45, 360);

      if (rect.top > stickyTop) {
        const enterRatio = clamp((rect.top - stickyTop) / Math.max(enterLead, 1), 0, 1);
        return -enterRatio * ENTER_SPAN;
      }

      const scrollable = Math.max(trackEl.offsetHeight - stageEl.offsetHeight, 1);
      const scrolled = clamp(-rect.top + stickyTop, 0, scrollable);
      const activeLimit = scrollable * ACTIVE_SCROLL_RATIO;

      if (scrolled <= activeLimit) {
        return (scrolled / Math.max(activeLimit, 1)) * maxIndex;
      }

      const exitRatio = clamp(
        (scrolled - activeLimit) / Math.max(scrollable - activeLimit, 1),
        0,
        1,
      );
      return maxIndex + exitRatio * EXIT_SPAN;
    };

    const tick = (now: number) => {
      const dt =
        lastTimeRef.current === null ? 1 / 60 : Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0005) {
        currentProgressRef.current = target;
        applyProgress(target, true);
        lastTimeRef.current = null;
        rafRef.current = null;
        return;
      }

      const alpha = 1 - Math.exp(-12 * dt);
      const next = current + diff * alpha;
      currentProgressRef.current = next;
      applyProgress(next, true);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetProgressRef.current = computeTarget();
      if (rafRef.current === null) {
        lastTimeRef.current = null;
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const initial = computeTarget();
    targetProgressRef.current = initial;
    currentProgressRef.current = initial;
    applyProgress(initial, true);

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
    };
  }, [applyProgress, isInteractiveScroll, maxIndex]);

  const jumpToProject = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, maxIndex);
      if (!isInteractiveScroll || prefersReducedMotion()) {
        targetProgressRef.current = clamped;
        currentProgressRef.current = clamped;
        applyProgress(clamped, false);
        return;
      }

      const trackEl = trackRef.current;
      const stageEl = stageRef.current;
      if (!trackEl || !stageEl) return;

      const stickyTop = parseFloat(window.getComputedStyle(stageEl).top) || 0;
      const scrollable = Math.max(trackEl.offsetHeight - stageEl.offsetHeight, 1);
      const activeLimit = scrollable * ACTIVE_SCROLL_RATIO;
      const trackPageTop = trackEl.getBoundingClientRect().top + window.scrollY;
      const targetY = trackPageTop - stickyTop + (clamped / maxIndex) * activeLimit;

      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [applyProgress, isInteractiveScroll, maxIndex],
  );

  if (items.length === 0) {
    return null;
  }

  const activeWork = items[activeIndex] ?? items[0]!;
  const projectHref = `/work?project=${activeWork.slug}#projects`;

  return (
    <div
      ref={trackRef}
      className={cn('relative w-full', className)}
      style={isInteractiveScroll ? { height: `${(items.length + 0.85) * 90}vh` } : undefined}
    >
      <div
        ref={stageRef}
        className={cn(
          'floating-dark-shell relative w-full rounded-[20px] md:rounded-[26px] bg-dark-surface overflow-hidden flex flex-col justify-between p-gutter-md sm:p-gutter-lg md:p-gutter-xl',
          isInteractiveScroll
            ? 'sticky top-[6px] md:top-[8px] h-[calc(100svh-12px)] md:h-[calc(100svh-16px)] min-h-[540px] max-h-[880px]'
            : 'min-h-[500px] md:min-h-[600px]',
        )}
      >
        {/* GPU-composited ambient backdrop crossfade */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {items.map((work, idx) => {
            const glowGradient = SHOWCASE_GLOWS[idx % SHOWCASE_GLOWS.length];
            return (
              <div
                key={`bg-${work.slug}`}
                ref={(el) => {
                  backdropRefs.current[idx] = el;
                }}
                className="absolute inset-0 will-change-[opacity]"
                style={{
                  zIndex: idx + 1,
                  opacity: idx === 0 ? 1 : 0,
                  visibility: idx === 0 ? 'visible' : 'hidden',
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
                    className="w-full h-full object-cover scale-[1.32] blur-[64px] saturate-[1.45] brightness-[0.46]"
                  />
                </picture>
                <div className="absolute inset-0" style={{ background: glowGradient }} />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(76% 68% at 50% 46%, rgba(11,11,11,0.10) 0%, rgba(11,11,11,0.56) 68%, rgba(11,11,11,0.84) 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Top subtle scroll hint */}
        <div className="relative z-20 mx-auto w-full max-w-[min(1040px,calc(66vh*1.6))] flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-[0.14em] text-dark-muted">
            {isInteractiveScroll ? 'Scroll to explore ↓' : 'Featured concepts'}
          </span>
          <span className="font-label text-label-sm uppercase tracking-[0.14em] text-dark-muted tabular-nums">
            {formatIndex(activeIndex)} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        {/* Center sharp rounded showcase frame */}
        <div className="relative z-20 my-auto flex items-center justify-center py-gutter-sm md:py-gutter-md">
          <div ref={frameWrapRef} className="w-full flex justify-center will-change-transform">
            <Link
              href={projectHref}
              onClick={
                onSelectProject
                  ? (e) => {
                      e.preventDefault();
                      onSelectProject(activeWork.slug);
                    }
                  : undefined
              }
              aria-label={`Open ${activeWork.title} in Projects`}
              className="group relative block w-full max-w-[min(1040px,calc(66vh*1.6))] aspect-[16/10] rounded-[18px] md:rounded-[24px] overflow-hidden border border-white/15 bg-dark-surface-variant shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-hover-lift ease-hover-lift hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {items.map((work, idx) => {
                const avifSrcSet = `${work.imageBase}-640.avif 640w, ${work.imageBase}-960.avif 960w, ${work.imageBase}-1280.avif 1280w, ${work.imageBase}-1920.avif 1920w`;
                const webpSrcSet = `${work.imageBase}-640.webp 640w, ${work.imageBase}-960.webp 960w, ${work.imageBase}-1280.webp 1280w, ${work.imageBase}-1920.webp 1920w`;
                const sizes = '(min-width: 1024px) 1040px, 92vw';

                return (
                  <div
                    key={work.slug}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    aria-hidden={idx !== activeIndex}
                    className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                    style={{
                      zIndex: idx + 1,
                      visibility: idx === 0 ? 'visible' : 'hidden',
                      clipPath: idx === 0 ? 'none' : 'inset(100% 0 0 0)',
                    }}
                  >
                    <picture>
                      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
                      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
                      <img
                        ref={(el) => {
                          imageRefs.current[idx] = el;
                        }}
                        src={`${work.imageBase}-1280.webp`}
                        alt={idx === activeIndex ? work.alt : ''}
                        width={1280}
                        height={800}
                        loading={idx === 0 && priorityFirst ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover will-change-transform"
                      />
                    </picture>

                    {/* GPU-composited outgoing darken scrim */}
                    <div
                      ref={(el) => {
                        scrimRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black will-change-[opacity]"
                      style={{ opacity: 0 }}
                    />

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
                        ref={(el) => {
                          titleRefs.current[idx] = el;
                        }}
                        className="font-display font-medium text-dark-primary text-center tracking-[-0.035em] leading-[1.06] text-[clamp(24px,4.2vw,52px)] max-w-[16ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] will-change-transform"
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
        </div>

        {/* Bottom metadata & project step controls */}
        <div className="relative z-20 mx-auto w-full max-w-[min(1040px,calc(66vh*1.6))] flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-t border-white/10 pt-gutter-md">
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

            <div className="flex items-center gap-1.5" role="group" aria-label="Select project">
              {items.length > 1
                ? items.map((item, idx) => {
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
                  })
                : null}

              {showAllButton ? (
                onSelectAll ? (
                  <LiquidButton
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    glassTone="dark"
                    onClick={onSelectAll}
                    aria-label="See all projects"
                    className="min-w-[44px] min-h-[44px] px-4 rounded-full font-label text-label-sm uppercase tracking-[0.12em] btn-glass-dark text-dark-primary hover:-translate-y-0.5 transition-transform duration-hover-lift ease-hover-lift"
                  >
                    All
                  </LiquidButton>
                ) : (
                  <LiquidButton
                    asChild
                    variant="unstyled"
                    size="unstyled"
                    glassTone="dark"
                    className="min-w-[44px] min-h-[44px] px-4 rounded-full font-label text-label-sm uppercase tracking-[0.12em] btn-glass-dark text-dark-primary hover:-translate-y-0.5 transition-transform duration-hover-lift ease-hover-lift"
                  >
                    <Link href={allHref} aria-label="See all projects">
                      All
                    </Link>
                  </LiquidButton>
                )
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
