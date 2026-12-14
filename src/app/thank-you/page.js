import Link from 'next/link';
import { COMPANY } from '@/content/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Enquiry Received',
  description: 'Your quotation enquiry has been saved by Kamdhenu Industries.',
  path: '/thank-you',
  noindex: true,
});

export default async function ThankYouPage({ searchParams }) {
  const params = await searchParams;
  const ref = params?.ref || '';

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '680px', textAlign: 'center' }}>
        <span className="badge" style={{ background: '#dcfce7', color: '#166534' }}>
          Enquiry Saved
        </span>
        <h1 style={{ fontSize: '2.2rem', margin: '0.75rem 0 1rem' }}>
          Thank you for your enquiry
        </h1>
        {ref && (
          <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>
            Reference: <code>{ref}</code>
          </p>
        )}
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Your quotation request has been recorded. Our team will review your
          requirements and follow up with availability and quotation details.
          For urgent requirements, you can reach {COMPANY.contactPerson} directly
          at <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Link href="/" className="btn btn-primary">
            Return to Home
          </Link>
          <Link href="/minerals" className="btn btn-secondary">
            Kamdhenu Minerals
          </Link>
          <Link href="/shuttering-store" className="btn btn-secondary">
            Shuttering Store
          </Link>
        </div>
      </div>
    </section>
  );
}
