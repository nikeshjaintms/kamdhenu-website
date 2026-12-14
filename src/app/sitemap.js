import { COMPANY } from '@/content/company';

const LAST_MODIFIED = '2026-12-14';

export default function sitemap() {
  const routes = [
    '',
    '/about',
    '/minerals',
    '/minerals/silica-sand',
    '/shuttering-store',
    '/shuttering-store/props',
    '/quality',
    '/contact',
    '/privacy-policy',
  ];

  return routes.map((route) => ({
    url: `${COMPANY.siteUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
