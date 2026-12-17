import { describe, expect, it, beforeEach } from 'vitest';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit, resetRateLimitStore } from '@/lib/rate-limit';
import { mulberry32 } from '@/lib/rng';
import { buildHomeJsonLd, buildOrganizationJsonLd } from '@/lib/seo';
import { features, siteContent } from '@/content/site';
import { services } from '@/content/services';
import { packages } from '@/content/packages';
import { workItems } from '@/content/work';
import { faqItems } from '@/content/faq';

describe('Content integrity', () => {
  it('has six launch services with valid slugs', () => {
    expect(services).toHaveLength(6);
    expect(services.map((s) => s.slug)).toEqual([
      'website',
      'ecommerce',
      'performance-marketing',
      'seo',
      'branding',
      'maintenance',
    ]);
  });

  it('marks every work project as Concept while no real projects exist', () => {
    expect(workItems.length).toBeGreaterThan(0);
    for (const item of workItems) {
      expect(item.isConcept).toBe(true);
    }
  });

  it('keeps package prices null unless features.prices is enabled', () => {
    if (!features.prices) {
      for (const pkg of packages) {
        expect(pkg.price).toBeNull();
      }
    }
  });

  it('contains no banned hype claims across content files', () => {
    const serialized = JSON.stringify({ siteContent, services, packages, workItems, faqItems });
    expect(serialized).not.toMatch(
      /#1|trusted by hundreds|award-winning|cutting-edge|world-class|synergy/i,
    );
  });
});

describe('Contact validation and rate limiting', () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it('accepts a valid enquiry payload', () => {
    const result = contactSchema.safeParse({
      name: 'Sam Patel',
      email: 'sam@company.com',
      business: 'Patel Goods',
      service: 'ecommerce',
      message: 'Looking for a fast Shopify store with clean checkout.',
      website: '',
      ts: Date.now() - 5000,
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email and short message', () => {
    const result = contactSchema.safeParse({
      name: '',
      email: 'not-an-email',
      service: 'website',
      message: 'hi',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain('name');
      expect(fields).toContain('email');
      expect(fields).toContain('message');
    }
  });

  it('rate-limits after 5 requests from the same IP within 10 minutes', () => {
    const now = 1_700_000_000_000;
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit('203.0.113.10', now + i * 1000).allowed).toBe(true);
    }
    expect(checkRateLimit('203.0.113.10', now + 6000).allowed).toBe(false);
  });
});

describe('Deterministic RNG and JSON-LD', () => {
  it('mulberry32 produces identical sequences for the same seed', () => {
    const r1 = mulberry32(20261217);
    const r2 = mulberry32(20261217);
    const seq1 = Array.from({ length: 10 }, () => r1());
    const seq2 = Array.from({ length: 10 }, () => r2());
    expect(seq1).toEqual(seq2);
  });

  it('omits TODO values from JSON-LD', () => {
    const org = JSON.stringify(buildOrganizationJsonLd());
    const home = JSON.stringify(buildHomeJsonLd());
    expect(org).not.toMatch(/\[TODO/i);
    expect(home).not.toMatch(/\[TODO/i);
  });
});
