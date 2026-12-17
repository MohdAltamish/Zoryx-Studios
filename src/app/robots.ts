import type { MetadataRoute } from 'next';
import { getSiteUrl, isPreviewEnv } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  if (isPreviewEnv()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/styleguide'],
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
