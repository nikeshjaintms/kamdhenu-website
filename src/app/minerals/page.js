import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ContactActions from '@/components/ContactActions';
import SpotlightCard from '@/components/SpotlightCard';
import { Reveal } from '@/components/Reveal';
import { MINERALS } from '@/content/minerals';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Kamdhenu Minerals — Silica Sand Supply',
  description:
    'Discover construction and industrial silica sand, custom grading on request, and bulk or bagged supply. Request a quotation from Kamdhenu Minerals.',
  path: '/minerals',
});

export default function MineralsPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Minerals', path: '/minerals' },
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
          { label: 'Minerals' },
        ]}
        eyebrow={MINERALS.name}
        title={MINERALS.headline}
        subtitle={`${MINERALS.positioning} ${MINERALS.intro}`}
        image="/images/shuttering/Blue%20Metal%20Grating%20Warehouse%20Yard.png"
      >
        <ContactActions
          dark
          quoteHref="/contact?business=minerals"
          quoteLabel="Request Minerals Quotation"
          whatsappMessage="Hello Kamdhenu Minerals, I would like to enquire about silica sand supply."
        />
      </PageHero>

      {/* ==================== CAPABILITIES ==================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="badge" style={{ marginBottom: '0.65rem' }}>
              Capabilities
            </span>
            <h2 style={{ fontSize: '2.2rem', margin: '0 0 2rem' }}>
              Supply &amp; Processing Capabilities
            </h2>
          </Reveal>
          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            {MINERALS.features.map((feat, idx) => (
              <Reveal key={feat.title} delay={idx * 80} style={{ height: '100%' }}>
                <div
                  className="card"
                  style={{
                    height: '100%',
                    borderRadius: '20px',
                    padding: '2.25rem',
                    border: '1px solid rgba(57, 49, 133, 0.12)',
                    background: '#ffffff',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #393185 0%, #00A0E3 100%)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      marginBottom: '1.15rem',
                      boxShadow: '0 6px 16px rgba(0, 160, 227, 0.28)',
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <h3 style={{ margin: '0 0 0.6rem', fontSize: '1.3rem', color: '#141738' }}>
                    {feat.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {feat.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DIAGONAL APPLICATIONS BAND ==================== */}
      <section
        style={{
          background: 'linear-gradient(160deg, #141738 0%, #2b266d 65%, #141738 100%)',
          color: '#f4f7fb',
          padding: '6.5rem 0',
          clipPath: 'polygon(0 3.5vw, 100% 0, 100% calc(100% - 3.5vw), 0 100%)',
          margin: '1rem 0 3rem',
        }}
      >
        <div className="container">
          <Reveal>
            <span
              className="badge"
              style={{
                background: 'rgba(0, 160, 227, 0.2)',
                color: '#7cd4f7',
                marginBottom: '0.75rem',
              }}
            >
              Applications
            </span>
            <h2 style={{ fontSize: '2.2rem', margin: '0 0 0.75rem', color: '#ffffff' }}>
              General Applications
            </h2>
            <p style={{ color: '#cbd5e1', maxWidth: '700px', margin: '0 0 2.25rem' }}>
              {MINERALS.applicationsNote}
            </p>
          </Reveal>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {MINERALS.applications.map((app, idx) => (
              <Reveal key={app} delay={idx * 60}>
                <SpotlightCard
                  spotlightColor="rgba(0, 160, 227, 0.28)"
                  style={{
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(65, 171, 225, 0.25)',
                    borderRadius: '18px',
                    padding: '1.5rem 1.75rem',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    color: '#ffffff',
                  }}
                >
                  <span style={{ color: '#41ABE1', marginRight: '0.65rem' }}>0{idx + 1}</span>
                  {app}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link href="/minerals/silica-sand" className="btn btn-primary">
              View Silica Sand Details →
            </Link>
            <Link href="/quality" className="btn btn-outline-light">
              View Reported Lab Results
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
