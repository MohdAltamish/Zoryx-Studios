import Link from 'next/link';
import { siteContent, features } from '@/content/site';
import { services } from '@/content/services';
import { Container } from './Container';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Placeholder } from '@/components/ui/Placeholder';
import { Emblem } from '@/components/brand/Emblem';
import { Wordmark } from '@/components/brand/Wordmark';

export function Footer() {
  return (
    <footer className="bg-light-surface floating-gutter">
      <div className="floating-dark-shell relative overflow-hidden bg-dark-surface text-dark-primary rounded-[20px] md:rounded-[26px] pt-section-md pb-gutter-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(42% 55% at 14% 22%, rgba(255, 255, 255, 0.065) 0%, rgba(11, 11, 11, 0) 72%), radial-gradient(45% 45% at 86% 85%, rgba(214, 40, 47, 0.1) 0%, rgba(11, 11, 11, 0) 72%)',
          }}
        />
        <Container className="relative flex flex-col gap-section-md md:gap-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <Heading
                as="h2"
                size="headline-md"
                tone="dark"
                className="max-w-[230px] leading-[1.12] tracking-tight"
              >
                {siteContent.footer.heading}
              </Heading>
              <Body
                size="body-md"
                tone="dark"
                emphasis="muted"
                className="text-[13px] leading-[1.55] max-w-[290px]"
              >
                {siteContent.footer.text}
              </Body>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                {siteContent.contact.email ? (
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="font-label text-label-md text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift"
                  >
                    {siteContent.contact.email}
                  </a>
                ) : (
                  <Placeholder tone="dark">Email</Placeholder>
                )}
                {siteContent.contact.whatsapp ? (
                  <a
                    href={siteContent.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift"
                  >
                    WhatsApp
                  </a>
                ) : (
                  <Placeholder tone="dark">WhatsApp</Placeholder>
                )}
              </div>
            </div>

            <div className="lg:col-start-8 lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-gutter-lg">
              <div className="flex flex-col gap-1.5">
                <Eyebrow tone="dark" className="text-label-sm mb-1">
                  Sitemap
                </Eyebrow>
                {siteContent.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-body text-[13px] leading-[1.45] text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-0.5"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-1.5">
                <Eyebrow tone="dark" className="text-label-sm mb-1">
                  Services
                </Eyebrow>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services#${service.slug}`}
                    className="font-body text-[13px] leading-[1.45] text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-0.5"
                  >
                    {service.shortLabel}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-1.5">
                <Eyebrow tone="dark" className="text-label-sm mb-1">
                  Details
                </Eyebrow>
                {siteContent.contact.location ? (
                  <span className="font-body text-[13px] leading-[1.45] text-dark-muted">
                    {siteContent.contact.location}
                  </span>
                ) : (
                  <Placeholder tone="dark">City, Country</Placeholder>
                )}
                {features.socials && siteContent.contact.linkedin ? (
                  <a
                    href={siteContent.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zoryx Studios on LinkedIn"
                    className="font-body text-[13px] leading-[1.45] text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-0.5"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <Placeholder tone="dark">LinkedIn</Placeholder>
                )}
                {features.socials && siteContent.contact.instagram ? (
                  <a
                    href={siteContent.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zoryx Studios on Instagram"
                    className="font-body text-[13px] leading-[1.45] text-dark-secondary hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-0.5"
                  >
                    Instagram
                  </a>
                ) : (
                  <Placeholder tone="dark">Instagram</Placeholder>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-md md:gap-gutter-lg overflow-hidden py-gutter-xs">
              <Emblem
                size={92}
                tone="on-dark"
                className="w-8 h-8 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-[92px] lg:h-[92px] shrink-0"
              />
              <Wordmark tone="dark" />
            </div>

            <div className="pt-gutter-md border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-dark-muted">
                {siteContent.copyright}
              </span>
              <div className="flex items-center gap-gutter-md text-dark-muted">
                <Link
                  href="/privacy"
                  className="font-label text-label-md text-dark-muted hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-1"
                >
                  {siteContent.footer.privacyLabel}
                </Link>
                <span aria-hidden="true" className="text-white/20">
                  |
                </span>
                <Link
                  href="/terms"
                  className="font-label text-label-md text-dark-muted hover:text-dark-primary transition-colors duration-hover-lift ease-hover-lift py-1"
                >
                  {siteContent.footer.termsLabel}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
