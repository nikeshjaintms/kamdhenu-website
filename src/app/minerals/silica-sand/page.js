import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import { MINERALS } from '@/content/minerals';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Silica Sand — Grades & Supply',
  description:
    'Explore silica sand applications, brochure-reported composition, custom grain sizing, and packaging options. Ask the team about your requirements.',
  path: '/minerals/silica-sand',
});

export default function SilicaSandPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Minerals', path: '/minerals' },
    { name: 'Silica Sand', path: '/minerals/silica-sand' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <section className="section section-sand">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/minerals">Minerals</Link>
            <span>/</span>
            <span>Silica Sand</span>
          </nav>
          <h1 style={{ fontSize: '2.25rem', margin: '0.5rem 0 1rem' }}>
            Silica Sand — Grades, Packaging &amp; Supply
          </h1>
          <p style={{ maxWidth: '720px', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {MINERALS.ctaText}
          </p>
          <ContactActions
            quoteHref="/contact?business=minerals&product=Silica%20Sand"
            quoteLabel="Request Silica Sand Quote"
            whatsappMessage="Hello Kamdhenu Minerals, I would like a quotation for silica sand."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0 }}>{MINERALS.qualityTableTitle}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '760px', marginBottom: '1.25rem' }}>
            {MINERALS.qualityTableNote}
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                maxWidth: '680px',
                borderCollapse: 'collapse',
                border: '1px solid var(--border-light)',
              }}
            >
              <thead>
                <tr style={{ background: 'var(--bg-surface)', textAlign: 'left' }}>
                  <th style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-light)' }}>
                    Parameter
                  </th>
                  <th style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-light)', textAlign: 'right' }}>
                    Reported result
                  </th>
                  <th style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-light)' }}>
                    Unit
                  </th>
                </tr>
              </thead>
              <tbody>
                {MINERALS.qualityResults.map((row) => (
                  <tr key={row.parameter}>
                    <td style={{ padding: '0.65rem 1rem', borderBottom: '1px solid var(--border-light)' }}>
                      {row.parameter}
                    </td>
                    <td style={{ padding: '0.65rem 1rem', borderBottom: '1px solid var(--border-light)', textAlign: 'right', fontWeight: 600 }}>
                      {row.result}
                    </td>
                    <td style={{ padding: '0.65rem 1rem', borderBottom: '1px solid var(--border-light)' }}>
                      {row.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
