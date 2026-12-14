import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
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
      <section
        className="section section-sand"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(251, 247, 239, 0.93) 0%, rgba(245, 238, 224, 0.89) 100%), url('/images/shuttering/Blue%20Metal%20Grating%20Warehouse%20Yard.png')",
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
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Minerals</span>
            </nav>
            <span className="badge badge-sand">Kamdhenu Minerals</span>
            <h1 style={{ fontSize: '2.35rem', margin: '0.75rem 0 0.5rem' }}>
              {MINERALS.headline}
            </h1>
            <p style={{ fontWeight: 600, color: '#5c4318', margin: '0 0 1rem' }}>
              {MINERALS.positioning}
            </p>
            <p style={{ maxWidth: '640px', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              {MINERALS.intro}
            </p>
            <ContactActions
              quoteHref="/contact?business=minerals"
              quoteLabel="Request Minerals Quotation"
              whatsappMessage="Hello Kamdhenu Minerals, I would like to enquire about silica sand supply."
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
              {/* Soft warm backdrop */}
              <circle cx="180" cy="130" r="108" fill="#fef3c7" fillOpacity="0.8" />
              <circle cx="240" cy="95" r="56" fill="#dbeafe" fillOpacity="0.45" />

              {/* Screening / grading sieve */}
              <g stroke="#8a5a19" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="95" y="42" width="170" height="36" rx="6" fill="#ffffff" />
                <line x1="125" y1="42" x2="125" y2="78" strokeOpacity="0.35" />
                <line x1="155" y1="42" x2="155" y2="78" strokeOpacity="0.35" />
                <line x1="185" y1="42" x2="185" y2="78" strokeOpacity="0.35" />
                <line x1="215" y1="42" x2="215" y2="78" strokeOpacity="0.35" />
                <line x1="245" y1="42" x2="245" y2="78" strokeOpacity="0.35" />
              </g>

              {/* Falling graded silica grains */}
              <g fill="#b47b2b">
                <circle cx="150" cy="94" r="2.5" />
                <circle cx="180" cy="102" r="3" />
                <circle cx="208" cy="92" r="2.5" />
                <circle cx="166" cy="112" r="2" />
                <circle cx="195" cy="114" r="2.5" />
              </g>

              {/* Silica sand mound */}
              <path
                d="M55 206 L180 116 L305 206 Z"
                fill="#f5e6c8"
                stroke="#8a5a19"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M180 116 L230 206 L305 206 Z"
                fill="#e6cc9c"
                fillOpacity="0.7"
              />

              {/* Faceted silica crystals */}
              <polygon
                points="82,118 98,94 114,118 98,136"
                fill="#ffffff"
                stroke="#14539a"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon
                points="256,128 268,110 280,128 268,144"
                fill="#dbeafe"
                stroke="#14539a"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Ground line */}
              <line x1="36" y1="206" x2="324" y2="206" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

              {/* Label pill */}
              <rect x="118" y="218" width="124" height="26" rx="13" fill="#5c4318" />
              <text
                x="180"
                y="235"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                SILICA SAND
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>
            Supply &amp; Processing Capabilities
          </h2>
          <div className="grid-2">
            {MINERALS.features.map((feat) => (
              <div key={feat.title} className="card">
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>
                  {feat.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-sand"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(251, 247, 239, 0.93) 0%, rgba(245, 238, 224, 0.89) 100%), url('/images/shuttering/Blue%20Metal%20Grating%20Warehouse%20Yard.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <h2 style={{ marginTop: 0 }}>General Applications</h2>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
            {MINERALS.applications.map((app) => (
              <li key={app} style={{ marginBottom: '0.35rem' }}>
                {app}
              </li>
            ))}
          </ul>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', marginBottom: '1.5rem' }}>
            {MINERALS.applicationsNote}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link href="/minerals/silica-sand" className="btn btn-primary">
              View Silica Sand Details
            </Link>
            <Link href="/quality" className="btn btn-secondary">
              View Reported Lab Results
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
