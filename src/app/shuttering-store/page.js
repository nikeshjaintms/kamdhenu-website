import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ContactActions from '@/components/ContactActions';
import ProductGrid from '@/components/ProductGrid';
import SpotlightCard from '@/components/SpotlightCard';
import { Reveal } from '@/components/Reveal';
import { SHUTTERING } from '@/content/shuttering';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Kamdhenu Shuttering Store — Scaffolding Rentals',
  description:
    'Browse 12 shuttering and scaffolding rental products, including props, cuplock, and jacks. Ask about bulk availability, delivery, and pickup.',
  path: '/shuttering-store',
});

export default function ShutteringStorePage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Shuttering Store', path: '/shuttering-store' },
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
          { label: 'Shuttering Store' },
        ]}
        eyebrow={SHUTTERING.name}
        title={SHUTTERING.headline}
        subtitle={`${SHUTTERING.supportingLine} — ${SHUTTERING.intro}`}
        image="/images/shuttering/Symmetrical%20Industrial%20Scaffolding%20Interior.png"
      >
        <ContactActions
          dark
          quoteHref="/contact?business=shuttering"
          quoteLabel="Request Rental Quotation"
          whatsappMessage="Hello Kamdhenu Shuttering Store, I would like to enquire about shuttering and scaffolding rentals."
        />
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <span className="badge">12 Rental Items</span>
                <h2 style={{ fontSize: '2rem', margin: '0.6rem 0 0' }}>
                  Shuttering &amp; Scaffolding Range
                </h2>
              </div>
              <Link href="/shuttering-store/props" className="btn btn-primary">
                View Shuttering Props →
              </Link>
            </div>
          </Reveal>
          <ProductGrid />
        </div>
      </section>

      <section
        className="section"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(65,171,225,0.05) 0px, rgba(65,171,225,0.05) 1px, transparent 1px, transparent 92px), linear-gradient(145deg, #141738 0%, #2b266d 100%)',
          color: '#f4f7fb',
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
              Rental Advantages
            </span>
            <h2 style={{ fontSize: '2.1rem', margin: '0 0 2rem', color: '#ffffff' }}>
              Why Rent From {SHUTTERING.name}
            </h2>
          </Reveal>
          <div className="grid-3" style={{ alignItems: 'stretch' }}>
            {SHUTTERING.benefits.map((benefit, idx) => (
              <Reveal key={benefit} delay={idx * 60} style={{ height: '100%' }}>
                <SpotlightCard
                  spotlightColor="rgba(0, 160, 227, 0.28)"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(65, 171, 225, 0.25)',
                    borderRadius: '20px',
                    padding: '1.75rem',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #393185 0%, #00A0E3 100%)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      boxShadow: '0 6px 16px rgba(0, 160, 227, 0.28)',
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 600,
                      lineHeight: 1.4,
                      color: '#ffffff',
                    }}
                  >
                    {benefit}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <p style={{ color: '#9aa7b8', marginTop: '1.75rem', fontSize: '0.9rem' }}>
            {SHUTTERING.benefitsNote}
          </p>
        </div>
      </section>
    </>
  );
}
