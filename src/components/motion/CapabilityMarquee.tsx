import { siteContent } from '@/content/site';
import { cn } from '@/lib/utils';

export function CapabilityMarquee() {
  const items = siteContent.whoWeAre.capabilities;

  return (
    <div
      role="region"
      aria-label={siteContent.whoWeAre.marqueeLabel}
      className="marq overflow-hidden py-gutter-md border-t border-b border-light-outline"
    >
      <div className="marq-track flex items-center gap-gutter-xl motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-gutter-lg motion-reduce:gap-y-gutter-sm">
        {items.map((item, idx) => (
          <div key={item} className="inline-flex items-center gap-gutter-xl shrink-0">
            <span
              className={cn(
                'font-title text-title-lg whitespace-nowrap',
                idx % 2 === 0 ? 'text-light-primary' : 'text-light-muted',
              )}
            >
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
          </div>
        ))}

        {items.map((item, idx) => (
          <div
            key={`dup-${item}`}
            aria-hidden="true"
            className="inline-flex items-center gap-gutter-xl shrink-0 motion-reduce:hidden"
          >
            <span
              className={cn(
                'font-title text-title-lg whitespace-nowrap',
                idx % 2 === 0 ? 'text-light-primary' : 'text-light-muted',
              )}
            >
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
