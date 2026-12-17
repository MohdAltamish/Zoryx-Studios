import type { PackageItem } from '@/content/packages';
import { packagesSectionCopy } from '@/content/packages';
import { features } from '@/content/site';
import { cn } from '@/lib/utils';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Placeholder } from '@/components/ui/Placeholder';

interface PackageCardProps {
  pkg: PackageItem;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const showPricePlaceholder =
    process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS === '1';
  const badgeLetter = pkg.name.slice(0, 1).toUpperCase();

  return (
    <article
      className={cn(
        'rounded-[22px] p-gutter-xl flex flex-col justify-between gap-gutter-xl h-full transition-transform duration-hover-lift ease-hover-lift hover:-translate-y-1',
        pkg.featured ? 'card-liquid-glass-featured' : 'card-liquid-glass',
      )}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span
            className={cn(
              'font-label text-label-md uppercase inline-flex items-center gap-2',
              pkg.featured ? 'text-accent-on-light' : 'text-light-muted-strong',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'inline-flex items-center justify-center w-6 h-6 rounded-full font-label text-label-sm',
                pkg.featured
                  ? 'bg-accent/15 text-accent-on-light border border-accent/25'
                  : 'bg-black/[0.06] text-light-secondary border border-black/[0.08]',
              )}
            >
              {badgeLetter}
            </span>
            <span>{pkg.name}</span>
          </span>

          {pkg.featured ? (
            <span className="font-label text-label-sm uppercase px-2.5 py-0.5 rounded-md bg-accent text-on-accent tracking-wider">
              Popular
            </span>
          ) : features.prices && pkg.price ? (
            <Pill tone="light">{pkg.price}</Pill>
          ) : showPricePlaceholder ? (
            <Pill tone="light">
              <Placeholder tone="grey">Price</Placeholder>
            </Pill>
          ) : null}
        </div>

        <Heading as="h3" size="headline-md" tone="light">
          {pkg.name}
        </Heading>

        <Body size="body-md" tone="light" emphasis="secondary">
          {pkg.description}
        </Body>

        {pkg.featured && !features.prices && showPricePlaceholder ? (
          <div>
            <Placeholder tone="grey">Price</Placeholder>
          </div>
        ) : null}

        <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-black/10">
          {pkg.includes.map((item) => (
            <li
              key={item}
              className="font-body text-body-md text-light-secondary flex items-start gap-2.5"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <Button
          variant={pkg.featured ? 'primary' : 'ink'}
          fullWidth
          href="/contact"
          ariaLabel={`${packagesSectionCopy.ctaLabel} — ${pkg.name}`}
          trackEventName="package_interest"
          trackProps={{ package: pkg.id }}
        >
          {packagesSectionCopy.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
