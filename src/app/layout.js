import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { COMPANY } from '@/content/company';
import { getOrganizationSchema } from '@/lib/seo';

export const metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: 'Kamdhenu Industries — Minerals & Shuttering Rentals',
    template: '%s | Kamdhenu Industries',
  },
  description:
    'Explore silica sand supply and shuttering and scaffolding rentals from Kamdhenu in Jhagadia, Gujarat. Contact the team for availability and quotations.',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  const orgSchema = getOrganizationSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
