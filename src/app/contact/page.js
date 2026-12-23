import PageHero from '@/components/PageHero';
import QuoteForm from '@/components/QuoteForm';
import { Reveal } from '@/components/Reveal';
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
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        eyebrow="Direct Enquiry"
        title="Contact & Request a Quotation"
        subtitle={`Reach out to ${COMPANY.contactPerson} by phone, WhatsApp, or email, or submit your quotation enquiry below.`}
        image="/images/shuttering/Stacked%20Blue%20Steel%20Trusses%20in%20Warehouse.png"
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'start',
            }}
          >
            {/* Form on the LEFT (wider, no double-nested card) */}
            <Reveal direction="left">
              <QuoteForm initialBusiness={business} initialProduct={product} />
            </Reveal>

            {/* Contact Details on the RIGHT */}
            <Reveal direction="right" delay={100}>
              <div
                style={{
                  background: 'linear-gradient(145deg, #141738 0%, #2b266d 100%)',
                  color: '#f4f7fb',
                  borderRadius: '24px',
                  padding: '2.5rem',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <span className="badge" style={{ background: 'rgba(0,160,227,0.2)', color: '#7cd4f7' }}>
                  Contact Details
                </span>
                <h2 style={{ margin: '1rem 0 1.25rem', fontSize: '1.65rem' }}>
                  {COMPANY.name}
                </h2>
                <p style={{ margin: '0.65rem 0', color: '#dbe3ee' }}>
                  <strong>Contact Person:</strong> {COMPANY.contactPerson}
                </p>
                <p style={{ margin: '0.65rem 0', color: '#dbe3ee' }}>
                  <strong>Phone:</strong>{' '}
                  <a href={COMPANY.phoneHref} style={{ color: '#41ABE1' }}>
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
                <p style={{ margin: '0.65rem 0', color: '#dbe3ee' }}>
                  <strong>Email:</strong>{' '}
                  <a href={COMPANY.emailHref} style={{ color: '#41ABE1' }}>
                    {COMPANY.email}
                  </a>
                </p>
                <p style={{ margin: '0.65rem 0 1.75rem', color: '#dbe3ee', lineHeight: 1.6 }}>
                  <strong>Address:</strong> {COMPANY.address}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                    style={{ gap: '0.5rem' }}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.765.462 3.49 1.34 5.012L2 22l5.121-1.318A9.956 9.956 0 0 0 12.004 22C17.522 22 22 17.514 22 11.996 22 6.478 17.522 2 12.004 2zm0 18.235c-1.572 0-3.112-.422-4.46-1.22l-.32-.19-3.04.782.811-2.963-.208-.33a8.21 8.21 0 0 1-1.263-4.31c0-4.537 3.691-8.228 8.23-8.228 2.198 0 4.265.856 5.82 2.411a8.174 8.174 0 0 1 2.41 5.821c0 4.537-3.69 8.227-7.98 8.227z" />
                    </svg>
                    WhatsApp Enquiry
                  </a>
                  <a
                    href={COMPANY.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light"
                    style={{ gap: '0.5rem' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Google Map */}
          <Reveal delay={140} style={{ marginTop: '2.5rem' }}>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '24px',
                border: '1.5px solid rgba(57, 49, 133, 0.14)',
              }}
            >
              <div
                style={{
                  padding: '1.25rem 1.75rem',
                  background: 'linear-gradient(135deg, #141738 0%, #393185 100%)',
                  color: '#ffffff',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Find Us in {COMPANY.locationShort}</h2>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: '#cbd5e1' }}>
                    {COMPANY.address}
                  </p>
                </div>
                <a
                  href={COMPANY.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ fontSize: '0.85rem', padding: '0.55rem 1.1rem' }}
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <iframe
                title={`Map of ${COMPANY.name}`}
                src="https://maps.google.com/maps?q=Kamdhenu+Khandsari+Udhyog+Nr+Gumandev+Temple+Rajpipla+Rd+Jhagadia+Gujarat+393001&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
