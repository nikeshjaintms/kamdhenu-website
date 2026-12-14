import Link from 'next/link';
import { COMPANY } from '@/content/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How Kamdhenu Industries handles quotation enquiry data, contact details, and privacy requests.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '780px' }}>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Privacy Policy</span>
        </nav>
        <h1 style={{ fontSize: '2.2rem', margin: '0.5rem 0 1rem' }}>
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          {COMPANY.name} collects only the information you submit through our
          quotation and contact forms—such as your name, phone number, email
          address, company name, site/delivery location, and product
          requirements—so our team can respond to your enquiry.
        </p>
        <h2>How We Use Your Information</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Enquiry details are used solely to prepare quotations, confirm
          product availability, and coordinate delivery or pickup. We do not sell
          or rent your contact details to third parties.
        </p>
        <h2>Data Retention &amp; Contact Rights</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          You may request access to, correction of, or deletion of your enquiry
          records at any time by contacting us at{' '}
          <a href={COMPANY.emailHref}>{COMPANY.email}</a> or calling{' '}
          <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
