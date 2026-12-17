'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { prefersReducedMotion } from '@/lib/motion';
import { siteContent } from '@/content/site';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { CloseIcon, MenuIcon } from '@/components/ui/Icons';
import { Placeholder } from '@/components/ui/Placeholder';

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [onLightSurface, setOnLightSurface] = useState(false);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 80 && y > lastScrollY.current && !menuOpen && !focusInside) {
        setHiddenOnScroll(true);
      } else if (y < lastScrollY.current || y <= 80) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = y;

      // Sample section behind top navbar so glassmorphism adapts between dark hero & light sections
      const probed = document.elementsFromPoint(Math.round(window.innerWidth / 2), 48);
      const section = probed.find((el) => el.tagName === 'SECTION' || el.tagName === 'FOOTER');
      if (section) {
        const cls = section.className || '';
        const isDark =
          section.tagName === 'FOOTER' ||
          cls.includes('bg-dark-surface') ||
          cls.includes('floating-dark-shell');
        setOnLightSurface(!isDark);
      } else {
        setOnLightSurface(y > 620);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen, focusInside, pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus first link when sheet opens
    const raf = requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const reduceMotion = typeof window !== 'undefined' && prefersReducedMotion();

  return (
    <>
      <header
        id="site-navbar"
        onFocusCapture={() => setFocusInside(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusInside(false);
          }
        }}
        className={cn(
          'fixed top-4 md:top-5 inset-x-0 z-50 px-gutter-md pointer-events-none transition-transform duration-hover-lift ease-hover-lift',
          hiddenOnScroll && !focusInside && !menuOpen ? '-translate-y-[140%]' : 'translate-y-0',
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            'pointer-events-auto max-w-[1220px] mx-auto flex items-center justify-between gap-gutter-sm md:gap-gutter-md px-gutter-md py-gutter-sm rounded-full border transition-[background,border-color,color] duration-hover-lift ease-hover-lift',
            onLightSurface
              ? 'navbar-pill-light text-light-primary'
              : 'navbar-pill text-dark-primary',
          )}
        >
          <Link
            id="navbar-logo-slot"
            href="/"
            aria-label={siteContent.name}
            className="flex items-center pl-gutter-xs rounded-full min-h-[40px]"
          >
            <Logo tone={onLightSurface ? 'on-light' : 'on-dark'} emblemSize={28} hideTextBelowSm />
          </Link>

          <div className="hidden md:flex items-center gap-gutter-xs">
            {siteContent.nav.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'font-body text-label-lg px-gutter-md py-1.5 rounded-full transition-[color,background-color] duration-hover-lift ease-hover-lift',
                    onLightSurface
                      ? isActive
                        ? 'text-accent-on-light bg-black/[0.06] border border-black/10'
                        : 'text-light-secondary hover:text-light-primary hover:bg-black/[0.04]'
                      : isActive
                        ? 'text-dark-primary bg-white/10 border border-white/15'
                        : 'text-dark-secondary hover:text-dark-primary hover:bg-white/[0.06]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-sm">
            <Button
              variant="primary"
              size="sm"
              href="/contact"
              ariaLabel={siteContent.ctas.primary}
              trackEventName="cta_click"
              trackProps={{ location: 'navbar', label: siteContent.ctas.primary }}
              className="px-3 min-[380px]:px-gutter-md"
            >
              <span className="sr-only min-[380px]:not-sr-only">{siteContent.ctas.primary}</span>
            </Button>

            <LiquidButton
              ref={menuButtonRef}
              type="button"
              variant="unstyled"
              size="unstyled"
              glassTone={onLightSurface ? 'light' : 'dark'}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={cn(
                'md:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full',
                onLightSurface
                  ? 'btn-glass-light text-light-primary'
                  : 'btn-glass-dark text-dark-primary',
              )}
            >
              {menuOpen ? (
                <CloseIcon className="text-title-md" />
              ) : (
                <MenuIcon className="text-title-md" />
              )}
            </LiquidButton>
          </div>
        </nav>
      </header>

      {menuOpen ? (
        <div
          ref={sheetRef}
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] bg-dark-surface text-dark-primary flex flex-col justify-between p-gutter-lg md:hidden overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="min-h-[44px] flex items-center"
            >
              <Logo tone="on-dark" emblemSize={28} />
            </Link>
            <LiquidButton
              type="button"
              variant="unstyled"
              size="unstyled"
              glassTone="dark"
              aria-label="Close menu"
              onClick={closeMenu}
              className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full btn-glass-dark text-dark-primary"
            >
              <CloseIcon className="text-title-md" />
            </LiquidButton>
          </div>

          <nav
            aria-label="Mobile navigation links"
            className="flex flex-col gap-gutter-md my-auto py-gutter-xl"
          >
            {siteContent.nav.map((item, idx) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  style={
                    reduceMotion ? undefined : { transitionDelay: `${Math.min(idx, 4) * 60}ms` }
                  }
                  className={cn(
                    'font-headline text-headline-md py-gutter-xs transition-opacity duration-hover-lift ease-hover-lift',
                    isActive
                      ? 'text-dark-primary underline decoration-accent decoration-2 underline-offset-8'
                      : 'text-dark-secondary hover:text-dark-primary',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-gutter-md border-t border-dark-outline pt-gutter-lg">
            <Button variant="primary" href="/contact" fullWidth onClick={() => setMenuOpen(false)}>
              {siteContent.ctas.primary}
            </Button>
            <div className="flex flex-wrap items-center gap-gutter-md">
              {siteContent.contact.email ? (
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  className="font-label text-label-md text-dark-secondary hover:text-dark-primary"
                >
                  {siteContent.contact.email}
                </a>
              ) : (
                <Placeholder tone="dark">Email &amp; WhatsApp</Placeholder>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
