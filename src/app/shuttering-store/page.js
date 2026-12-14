import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import ProductGrid from '@/components/ProductGrid';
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
      <section
        className="section section-deep"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(12, 30, 62, 0.88) 0%, rgba(20, 60, 115, 0.78) 100%), url('/images/shuttering/Symmetrical%20Industrial%20Scaffolding%20Interior.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2.5rem',
          }}
        >
          <div style={{ flex: '1 1 440px', minWidth: 0 }}>
            <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ color: '#cbd5e1' }}>
              <Link href="/" style={{ color: '#93c5fd' }}>
                Home
              </Link>
              <span>/</span>
              <span>Shuttering Store</span>
            </nav>
            <span className="badge" style={{ marginBottom: '0.75rem' }}>
              {SHUTTERING.name}
            </span>
            <h1 style={{ fontSize: '2.35rem', margin: '0 0 0.5rem' }}>
              {SHUTTERING.headline}
            </h1>
            <p style={{ fontWeight: 600, color: '#93c5fd', margin: '0 0 0.75rem' }}>
              {SHUTTERING.supportingLine} &middot; {SHUTTERING.additionalLine}
            </p>
            <p style={{ maxWidth: '640px', color: '#dbeafe', marginBottom: '1.75rem' }}>
              {SHUTTERING.intro}
            </p>
            <ContactActions
              dark
              quoteHref="/contact?business=shuttering"
              quoteLabel="Request Rental Quotation"
              whatsappMessage="Hello Kamdhenu Shuttering Store, I would like to enquire about shuttering and scaffolding rentals."
            />
          </div>

          <div
            aria-hidden="true"
            style={{
              flex: '0 1 340px',
              display: 'flex',
              justifyContent: 'center',
              margin: '0 auto',
            }}
          >
            <svg
              viewBox="0 0 360 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', maxWidth: '340px', height: 'auto' }}
            >
              {/* Soft translucent backdrop */}
              <circle cx="180" cy="130" r="108" fill="#ffffff" fillOpacity="0.08" />
              <circle cx="180" cy="130" r="78" fill="#60a5fa" fillOpacity="0.12" />

              {/* Slab formwork deck */}
              <rect x="48" y="54" width="264" height="16" rx="4" fill="#93c5fd" stroke="#ffffff" strokeWidth="2.5" />

              {/* Adjustable steel props & cuplock verticals */}
              <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="88" y1="70" x2="88" y2="206" />
                <line x1="150" y1="70" x2="150" y2="206" />
                <line x1="210" y1="70" x2="210" y2="206" />
                <line x1="272" y1="70" x2="272" y2="206" />

                {/* Horizontal ledgers */}
                <line x1="88" y1="120" x2="272" y2="120" stroke="#93c5fd" strokeWidth="2.5" />
                <line x1="88" y1="168" x2="272" y2="168" stroke="#93c5fd" strokeWidth="2.5" />

                {/* Diagonal bracing */}
                <line x1="88" y1="120" x2="150" y2="168" strokeOpacity="0.55" strokeWidth="2" />
                <line x1="210" y1="120" x2="272" y2="168" strokeOpacity="0.55" strokeWidth="2" />
                <line x1="150" y1="70" x2="210" y2="120" strokeOpacity="0.55" strokeWidth="2" />

                {/* Base jack plates */}
                <line x1="76" y1="206" x2="100" y2="206" strokeWidth="4" />
                <line x1="138" y1="206" x2="162" y2="206" strokeWidth="4" />
                <line x1="198" y1="206" x2="222" y2="206" strokeWidth="4" />
                <line x1="260" y1="206" x2="284" y2="206" strokeWidth="4" />
              </g>

              {/* Prop collar highlights */}
              <g fill="#fbbf24">
                <rect x="83" y="136" width="10" height="6" rx="2" />
                <rect x="145" y="136" width="10" height="6" rx="2" />
                <rect x="205" y="136" width="10" height="6" rx="2" />
                <rect x="267" y="136" width="10" height="6" rx="2" />
              </g>

              {/* Label pill */}
              <rect x="104" y="218" width="152" height="26" rx="13" fill="#ffffff" />
              <text
                x="180"
                y="235"
                textAnchor="middle"
                fill="#0f294d"
                fontSize="11"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                SHUTTERING &amp; PROPS
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
            Complete Rental Product Range
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', maxWidth: '680px' }}>
            {SHUTTERING.ctaText}
          </p>
          <ProductGrid />
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 style={{ marginTop: 0 }}>Rental Service Highlights</h2>
          <div className="grid-3" style={{ marginBottom: '1rem' }}>
            {SHUTTERING.benefits.map((benefit) => (
              <div key={benefit} className="card">
                <p style={{ margin: 0, fontWeight: 600 }}>{benefit}</p>
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {SHUTTERING.benefitsNote}
          </p>
        </div>
      </section>
    </>
  );
}
