import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { COMPANY } from '@/content/company';
import { getOrganizationSchema } from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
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
