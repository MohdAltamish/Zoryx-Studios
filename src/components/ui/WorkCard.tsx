import Link from 'next/link';
import type { WorkItem } from '@/content/work';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Pill } from '@/components/ui/Pill';
import { ArrowOutwardIcon } from '@/components/ui/Icons';

interface WorkCardProps {
  work: WorkItem;
  priority?: boolean;
  glowIndex?: number;
  hrefOverride?: string;
  onSelect?: (slug: string) => void;
}

const glowClasses = ['card-glow-crimson', 'card-glow-slate', 'card-glow-ember'] as const;

export function WorkCard({
  work,
  priority = false,
  glowIndex = 0,
  hrefOverride,
  onSelect,
}: WorkCardProps) {
  const avifSrcSet = `${work.imageBase}-640.avif 640w, ${work.imageBase}-960.avif 960w, ${work.imageBase}-1280.avif 1280w, ${work.imageBase}-1920.avif 1920w`;
  const webpSrcSet = `${work.imageBase}-640.webp 640w, ${work.imageBase}-960.webp 960w, ${work.imageBase}-1280.webp 1280w, ${work.imageBase}-1920.webp 1920w`;
  const sizes = '(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 94vw';
  const glowClass = glowClasses[glowIndex % glowClasses.length];
  const targetHref = hrefOverride ?? work.href;

  return (
    <Link
      href={targetHref}
      onClick={
        onSelect
          ? (e) => {
              e.preventDefault();
              onSelect(work.slug);
            }
          : undefined
      }
      className="card-dark-glow group flex flex-col h-full rounded-2xl overflow-hidden transition-[transform,border-color] duration-hover-lift ease-hover-lift hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] bg-dark-surface-variant overflow-hidden">
        <picture>
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          <img
            src={`${work.imageBase}-960.webp`}
            alt={work.alt}
            width={1280}
            height={800}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          />
        </picture>

        <div className="pointer-events-none absolute inset-x-gutter-md top-gutter-md flex items-center justify-between gap-gutter-sm">
          {work.isConcept ? (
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
      </div>

      <div className="relative p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md overflow-hidden">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-hover-lift ease-hover-lift group-hover:opacity-100 ${glowClass}`}
        />
        <div className="relative flex flex-col gap-gutter-xs">
          <Heading as="h3" size="title-lg" tone="dark">
            {work.title}
          </Heading>
          <Body size="body-md" tone="dark" emphasis="muted">
            {work.subtitle}
          </Body>
        </div>
      </div>
    </Link>
  );
}
