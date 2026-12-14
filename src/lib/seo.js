import { COMPANY } from '@/content/company';

export function buildMetadata({ title, description, path = '/', noindex = false }) {
  const url = `${COMPANY.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: COMPANY.name,
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: COMPANY.siteUrl,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    foundingDate: COMPANY.established,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kamdhenu Khandsari Udhyog, Nr. Gumandev Temple, Rajpipla Rd',
      addressLocality: 'Jhagadia',
      addressRegion: 'Gujarat',
      postalCode: '393001',
      addressCountry: 'IN',
    },
  };
}

export function getBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${COMPANY.siteUrl}${item.path}`,
    })),
  };
}
