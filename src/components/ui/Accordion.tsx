'use client';

import { useState } from 'react';
import type { FaqItem } from '@/content/faq';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { AddIcon } from '@/components/ui/Icons';
import { Placeholder } from '@/components/ui/Placeholder';

interface AccordionProps {
  items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next === id) {
        trackEvent('faq_open', { question_id: id });
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-gutter-sm">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              'rounded-xl px-gutter-lg py-gutter-md transition-[border-color,background-color] duration-hover-lift ease-hover-lift',
              isOpen
                ? 'bg-white/95 border border-black/[0.14] backdrop-blur-xl'
                : 'card-light-glass',
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full min-h-[44px] flex items-center justify-between gap-gutter-md text-left cursor-pointer"
              >
                <span className="font-title text-title-md text-light-primary">{item.question}</span>
                <AddIcon
                  className={cn(
                    'text-title-lg transition-[transform,color] duration-hover-lift ease-hover-lift shrink-0',
                    isOpen ? 'rotate-45 text-light-primary' : 'text-light-muted',
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen ? 'true' : 'false'}
              aria-hidden={!isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="pt-gutter-sm pb-gutter-xs font-body text-body-md text-light-muted-strong max-w-prose text-pretty">
                  {item.answer}
                  {item.todoHint ? (
                    <>
                      {' '}
                      <Placeholder tone="light">{item.todoHint}</Placeholder>
                    </>
                  ) : null}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
