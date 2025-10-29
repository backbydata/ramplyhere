import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ramplywork.com';
  const routes = [
    '',
    '/products',
    '/services',
    '/solutions',
    '/about',
    '/contact',
    '/health-score',
    '/growth-calculator',
    '/free-tools',
    '/privacy-policy',
    '/terms'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.7
  }));
}
