import Link from 'next/link';
import QuoteForm from '@/components/QuoteForm';
import { COMPANY, buildWhatsAppUrl } from '@/content/company';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact Kamdhenu Industries — Request a Quote',
  description:
    'Contact Kamdhenu in Jhagadia, Gujarat, for silica sand supply or shuttering rentals. Share your quantity, delivery, and rental requirements.',
  path: '/contact',
});

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const business = params?.business === 'shuttering' ? 'shuttering' : 'minerals';
  const product = typeof params?.product === 'string' ? params.product : '';

  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <section
        className="section section-surface"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(248, 250, 252, 0.92) 0%, rgba(241, 245, 249, 0.88) 100%), url('/images/shuttering/Stacked%20Blue%20Steel%20Trusses%20in%20Warehouse.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ flex: '1 1 420px', minWidth: 0 }}>
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>Contact</span>
              </nav>
              <h1 style={{ fontSize: '2.25rem', margin: '0.5rem 0 0.75rem' }}>
                Contact &amp; Request a Quotation
              </h1>
              <p style={{ maxWidth: '640px', color: 'var(--text-secondary)', margin: 0 }}>
                Reach out to {COMPANY.contactPerson} by phone, WhatsApp, or email,
                or submit your quotation enquiry below.
              </p>
            </div>

            <div
              aria-hidden="true"
              style={{
                flex: '0 1 300px',
                display: 'flex',
                justifyContent: 'center',
                margin: '0 auto',
              }}
            >
              <svg
                viewBox="0 0 320 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', maxWidth: '300px', height: 'auto' }}
              >
                <circle cx="160" cy="100" r="88" fill="#dbeafe" fillOpacity="0.5" />
                <circle cx="215" cy="75" r="46" fill="#dcfce7" fillOpacity="0.55" />

                {/* Quotation / Enquiry envelope & card */}
                <rect
                  x="76"
                  y="40"
                  width="148"
                  height="110"
                  rx="10"
                  fill="#ffffff"
                  stroke="#14539a"
                  strokeWidth="3"
                />
                <path
                  d="M76 54 L150 102 L224 54"
                  stroke="#14539a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="98" y1="120" x2="176" y2="120" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="98" y1="134" x2="152" y2="134" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />

                {/* Chat / WhatsApp bubble */}
                <rect
                  x="194"
                  y="88"
                  width="64"
                  height="46"
                  rx="12"
                  fill="#14539a"
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <circle cx="214" cy="111" r="3.5" fill="#ffffff" />
                <circle cx="226" cy="111" r="3.5" fill="#ffffff" />
                <circle cx="238" cy="111" r="3.5" fill="#ffffff" />

                {/* Label pill */}
                <rect x="98" y="162" width="124" height="24" rx="12" fill="#14539a" />
                <text
                  x="160"
                  y="178"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  QUICK QUOTATION
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <defs>
            <pattern id="contactGrid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" stroke="#14539a" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="700" fill="url(#contactGrid)" />
          <circle cx="140" cy="140" r="190" fill="#dbeafe" fillOpacity="0.35" />
          <circle cx="1060" cy="540" r="210" fill="#fef3c7" fillOpacity="0.35" />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem',
              alignItems: 'start',
            }}
          >
            <QuoteForm initialBusiness={business} initialProduct={product} />

            <aside className="card">
              <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Direct Contact</h2>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Contact Person:</strong> {COMPANY.contactPerson}
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Phone:</strong>{' '}
                <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Email:</strong>{' '}
                <a href={COMPANY.emailHref}>{COMPANY.email}</a>
              </p>
              <p style={{ margin: '0.5rem 0 1.25rem', color: 'var(--text-secondary)' }}>
                <strong>Address:</strong> {COMPANY.address}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <a href={COMPANY.phoneHref} className="btn btn-primary">
                  Call {COMPANY.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  href={COMPANY.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Get Directions
                </a>
              </div>
            </aside>
          </div>

          <div className="card" style={{ marginTop: '1.75rem', padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-light)' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Our Location — Jhagadia, Gujarat</h2>
            </div>
            <iframe
              title="Kamdhenu Industries Location Map"
              src="https://maps.google.com/maps?q=Kamdhenu%20Khandsari%20Udhyog%2C%20Nr.%20Gumandev%20Temple%2C%20Rajpipla%20Rd%2C%20Jhagadia%2C%20Gujarat%20393001&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="320"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
