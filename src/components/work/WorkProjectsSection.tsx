'use client';

import { useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { WorkItem } from '@/content/work';
import { cn } from '@/lib/utils';
import { Container } from '@/components/layout/Container';
import { WorkShowcase } from '@/components/motion/WorkShowcase';
import { WorkCard } from '@/components/ui/WorkCard';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

interface WorkProjectsSectionProps {
  items: readonly WorkItem[];
  honestyNote: string;
}

export function WorkProjectsSection({ items, honestyNote }: WorkProjectsSectionProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sectionRef = useRef<HTMLDivElement>(null);
  const allGridRef = useRef<HTMLDivElement>(null);

  const selectedSlug = searchParams.get('project');
  const selectedIndex = selectedSlug ? items.findIndex((item) => item.slug === selectedSlug) : -1;
  const selectedWork = selectedIndex >= 0 ? items[selectedIndex] : null;

  const openProject = useCallback(
    (slug: string) => {
      router.push(`/work?project=${encodeURIComponent(slug)}#projects`, { scroll: false });
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [router],
  );

  const showAllProjects = useCallback(() => {
    if (selectedWork) {
      router.push('/work#all-projects', { scroll: false });
    }
    window.requestAnimationFrame(() => {
      allGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [router, selectedWork]);

  return (
    <div
      id="projects"
      ref={sectionRef}
      className="relative z-10 flex flex-col gap-section-md scroll-mt-24"
    >
      {selectedWork ? (
        <div className="floating-gutter w-full">
          <div className="floating-dark-shell relative w-full rounded-[20px] md:rounded-[26px] bg-dark-surface text-dark-primary overflow-hidden p-gutter-md sm:p-gutter-lg md:p-gutter-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(54% 64% at 22% 24%, rgba(214, 40, 47, 0.24) 0%, rgba(11, 11, 11, 0) 72%), radial-gradient(48% 58% at 86% 80%, rgba(214, 40, 47, 0.16) 0%, rgba(11, 11, 11, 0) 72%)',
              }}
            />
            <Container className="relative z-10 flex flex-col gap-gutter-xl">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-white/10 pb-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <Pill tone="dark" uppercase className="bg-black/75 border-white/25 text-white">
                    Concept
                  </Pill>
                  <span className="font-label text-label-sm uppercase tracking-[0.14em] text-dark-muted tabular-nums">
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5" role="group" aria-label="Switch project">
                  {items.map((item, idx) => {
                    const isActive = item.slug === selectedWork.slug;
                    return (
                      <LiquidButton
                        key={item.slug}
                        type="button"
                        variant="unstyled"
                        size="unstyled"
                        glassTone="dark"
                        aria-label={`Open project ${idx + 1}: ${item.title}`}
                        aria-pressed={isActive}
                        onClick={() => openProject(item.slug)}
                        className={cn(
                          'min-w-[44px] min-h-[44px] px-3 rounded-full font-label text-label-sm tabular-nums transition-[transform,opacity,background-color] duration-hover-lift ease-hover-lift',
                          isActive
                            ? 'btn-glass-primary text-on-accent'
                            : 'btn-glass-dark text-dark-secondary hover:text-dark-primary opacity-80 hover:opacity-100',
                        )}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </LiquidButton>
                    );
                  })}
                  <LiquidButton
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    glassTone="dark"
                    onClick={showAllProjects}
                    aria-label="See all projects"
                    className="min-w-[44px] min-h-[44px] px-4 rounded-full font-label text-label-sm uppercase tracking-[0.12em] btn-glass-dark text-dark-primary hover:-translate-y-0.5 transition-transform duration-hover-lift ease-hover-lift"
                  >
                    All
                  </LiquidButton>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                <div className="lg:col-span-7 relative aspect-[16/10] rounded-[16px] md:rounded-[22px] overflow-hidden border border-white/15 bg-dark-surface-variant shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <picture>
                    <source
                      type="image/avif"
                      srcSet={`${selectedWork.imageBase}-640.avif 640w, ${selectedWork.imageBase}-960.avif 960w, ${selectedWork.imageBase}-1280.avif 1280w, ${selectedWork.imageBase}-1920.avif 1920w`}
                      sizes="(min-width: 1024px) 58vw, 94vw"
                    />
                    <source
                      type="image/webp"
                      srcSet={`${selectedWork.imageBase}-640.webp 640w, ${selectedWork.imageBase}-960.webp 960w, ${selectedWork.imageBase}-1280.webp 1280w, ${selectedWork.imageBase}-1920.webp 1920w`}
                      sizes="(min-width: 1024px) 58vw, 94vw"
                    />
                    <img
                      src={`${selectedWork.imageBase}-1280.webp`}
                      alt={selectedWork.alt}
                      width={1280}
                      height={800}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-[0.14em] text-accent-on-dark">
                      {selectedWork.subtitle}
                    </span>
                    <Heading as="h3" size="headline-md" tone="dark">
                      {selectedWork.title}
                    </Heading>
                  </div>

                  <Body size="body-lg" tone="dark" emphasis="secondary">
                    {selectedWork.summary}
                  </Body>

                  <ul className="flex flex-col gap-gutter-sm border-t border-white/10 pt-gutter-md">
                    {selectedWork.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-gutter-sm font-body text-body-md text-dark-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    <Button variant="primary" href={selectedWork.href}>
                      Start a similar project
                    </Button>
                    <LiquidButton
                      type="button"
                      variant="unstyled"
                      size="unstyled"
                      glassTone="dark"
                      onClick={showAllProjects}
                      className="min-h-[44px] px-5 rounded-full font-label text-label-md uppercase tracking-[0.1em] btn-glass-dark text-dark-primary hover:-translate-y-0.5 transition-transform duration-hover-lift ease-hover-lift"
                    >
                      All projects ({String(items.length).padStart(2, '0')})
                    </LiquidButton>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      ) : (
        <div className="floating-gutter w-full">
          <WorkShowcase
            items={items}
            priorityFirst
            onSelectProject={openProject}
            onSelectAll={showAllProjects}
          />
        </div>
      )}

      <Container>
        <div
          id="all-projects"
          ref={allGridRef}
          className="flex flex-col gap-gutter-lg scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline pb-gutter-md">
            <Heading as="h3" size="title-lg" tone="light">
              All concept projects ({String(items.length).padStart(2, '0')})
            </Heading>
            {selectedWork ? (
              <Button
                variant="ghost"
                onClick={() => router.push('/work#projects', { scroll: false })}
              >
                Reset to showcase
              </Button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {items.map((work, idx) => (
              <WorkCard
                key={work.slug}
                work={work}
                priority={idx === 0}
                glowIndex={idx}
                hrefOverride={`/work?project=${work.slug}#projects`}
                onSelect={openProject}
              />
            ))}
          </div>

          <div className="pt-gutter-lg border-t border-light-outline">
            <Body size="body-md" tone="light" emphasis="muted">
              {honestyNote}
            </Body>
          </div>
        </div>
      </Container>
    </div>
  );
}
