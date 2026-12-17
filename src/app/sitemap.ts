import type { MetadataRoute } from 'next';
import { features } from '@/content/site';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    getSiteUrl() ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

  const lastModified = new Date('2026-12-17');

  const routes = [
    { path: '/', priority: 1.0 },
    { path: '/services', priority: 0.9 },
    ...(features.work ? [{ path: '/work', priority: 0.8 }] : []),
    { path: '/about', priority: 0.7 },
    { path: '/contact', priority: 0.9 },
    { path: '/privacy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    priority: route.priority,
  }));
}
