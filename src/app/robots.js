import { COMPANY } from '@/content/company';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/thank-you'],
      },
    ],
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  };
}
