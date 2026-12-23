import PageHero from '@/components/PageHero';
import ContactActions from '@/components/ContactActions';
import SpotlightCard from '@/components/SpotlightCard';
import { Reveal } from '@/components/Reveal';
import { MINERALS } from '@/content/minerals';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Quality & Reported Test Results — Kamdhenu',
  description:
    'Review silica sand composition reported in the Kamdhenu Minerals brochure and ask the team for supporting documentation and product specifications.',
  path: '/quality',
});

export default function QualityPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Quality', path: '/quality' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Quality' },
        ]}
        eyebrow="Quality & Reported Data"
        title="Quality & Reported Information"
        subtitle="We distinguish between brochure-reported figures and independently verified specifications. Contact our team to discuss product specifications or request supporting documentation."
        image="/images/shuttering/Stacked%20Galvanized%20Steel%20Panels.png"
      >
        <ContactActions dark quoteLabel="Discuss Specifications" />
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal>
            <span className="badge" style={{ marginBottom: '0.65rem' }}>
              Brochure Test Data
            </span>
            <h2 style={{ fontSize: '2rem', margin: '0 0 0.75rem' }}>
              {MINERALS.qualityTableTitle}
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '760px', margin: '0 0 2rem' }}>
              {MINERALS.qualityTableNote}
            </p>
          </Reveal>

          {/* Full Original Composition Table */}
          <Reveal delay={80}>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '20px',
                marginBottom: '2.5rem',
                overflowX: 'auto',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  minWidth: '480px',
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: 'linear-gradient(135deg, #141738 0%, #393185 100%)',
                      color: '#ffffff',
                      textAlign: 'left',
                    }}
                  >
                    <th style={{ padding: '1rem 1.5rem', fontSize: '0.88rem', letterSpacing: '0.04em' }}>
                      Parameter
                    </th>
                    <th
                      style={{
                        padding: '1rem 1.5rem',
                        fontSize: '0.88rem',
                        letterSpacing: '0.04em',
                        textAlign: 'right',
                      }}
                    >
                      Reported result
                    </th>
                    <th style={{ padding: '1rem 1.5rem', fontSize: '0.88rem', letterSpacing: '0.04em' }}>
                      Unit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MINERALS.qualityResults.map((row, idx) => (
                    <tr
                      key={row.parameter}
                      style={{
                        background: idx % 2 === 0 ? '#ffffff' : '#f6f8fc',
                        borderBottom: '1px solid var(--border-light)',
                      }}
                    >
                      <td style={{ padding: '0.9rem 1.5rem', fontWeight: 500, color: '#141738' }}>
                        {row.parameter}
                      </td>
                      <td
                        style={{
                          padding: '0.9rem 1.5rem',
                          textAlign: 'right',
                          fontWeight: 700,
                          color: '#393185',
                        }}
                      >
                        {row.result}
                      </td>
                      <td style={{ padding: '0.9rem 1.5rem', color: '#00A0E3', fontWeight: 600 }}>
                        {row.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Shuttering & Scaffolding Inspection Card */}
          <Reveal delay={140}>
            <SpotlightCard
              className="card"
              spotlightColor="rgba(0, 160, 227, 0.2)"
              style={{
                background: 'linear-gradient(145deg, #141738 0%, #2b266d 100%)',
                color: '#f4f7fb',
                borderRadius: '22px',
                padding: '2.25rem',
                maxWidth: '820px',
                marginBottom: '2rem',
              }}
            >
              <span
                className="badge"
                style={{
                  background: 'rgba(0, 160, 227, 0.2)',
                  color: '#7cd4f7',
                  marginBottom: '0.75rem',
                }}
              >
                Rentals Quality
              </span>
              <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.4rem', color: '#ffffff' }}>
                Shuttering &amp; Scaffolding Inspection
              </h2>
              <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.65 }}>
                Our shuttering brochure states that rental materials are
                maintained and inspected before dispatch. Specific load ratings,
                dimensional ranges, and site-specific documentation are confirmed
                by the team upon enquiry.
              </p>
            </SpotlightCard>
          </Reveal>

          <ContactActions quoteLabel="Discuss Specifications" />
        </div>
      </section>
    </>
  );
}
