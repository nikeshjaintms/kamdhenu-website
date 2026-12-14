import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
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
      <section
        className="section section-surface"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(248, 250, 252, 0.92) 0%, rgba(241, 245, 249, 0.88) 100%), url('/images/shuttering/Stacked%20Galvanized%20Steel%20Panels.png')",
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
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Quality</span>
            </nav>
            <h1 style={{ fontSize: '2.25rem', margin: '0.5rem 0 1rem' }}>
              Quality &amp; Reported Information
            </h1>
            <p style={{ maxWidth: '640px', color: 'var(--text-secondary)', margin: 0 }}>
              We distinguish between brochure-reported figures and independently
              verified specifications. Contact our team to discuss product
              specifications or request supporting documentation.
            </p>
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
              {/* Soft background circles */}
              <circle cx="180" cy="130" r="108" fill="#dbeafe" fillOpacity="0.45" />
              <circle cx="240" cy="95" r="56" fill="#dcfce7" fillOpacity="0.55" />

              {/* Lab report / specification sheet */}
              <rect
                x="96"
                y="42"
                width="148"
                height="168"
                rx="10"
                fill="#ffffff"
                stroke="#14539a"
                strokeWidth="3"
              />
              <line x1="120" y1="74" x2="196" y2="74" stroke="#14539a" strokeWidth="3" strokeLinecap="round" />
              <line x1="120" y1="96" x2="216" y2="96" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="120" y1="116" x2="204" y2="116" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

              {/* Composition bars */}
              <rect x="120" y="138" width="96" height="10" rx="5" fill="#e2e8f0" />
              <rect x="120" y="138" width="84" height="10" rx="5" fill="#14539a" />
              <rect x="120" y="158" width="96" height="10" rx="5" fill="#e2e8f0" />
              <rect x="120" y="158" width="58" height="10" rx="5" fill="#2563eb" />
              <rect x="120" y="178" width="96" height="10" rx="5" fill="#e2e8f0" />
              <rect x="120" y="178" width="38" height="10" rx="5" fill="#60a5fa" />

              {/* Verification shield */}
              <path
                d="M244 114 L282 128 V156 C282 178 265 196 244 204 C223 196 206 178 206 156 V128 L244 114 Z"
                fill="#14539a"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M230 158 L240 168 L260 146"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Label pill */}
              <rect x="114" y="218" width="132" height="26" rx="13" fill="#14539a" />
              <text
                x="180"
                y="235"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                QUALITY &amp; SPECS
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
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
            <pattern id="qualityGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" stroke="#14539a" strokeOpacity="0.045" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#qualityGrid)" />
          <circle cx="1020" cy="140" r="220" fill="#dbeafe" fillOpacity="0.35" />
          <circle cx="960" cy="420" r="160" fill="#fef3c7" fillOpacity="0.35" />
          <polygon
            points="840,70 900,30 960,70 960,140 900,180 840,140"
            stroke="#14539a"
            strokeOpacity="0.08"
            strokeWidth="2"
            fill="none"
          />
          <polygon
            points="1050,260 1120,215 1190,260 1190,345 1120,390 1050,345"
            stroke="#b47b2b"
            strokeOpacity="0.09"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ marginTop: 0 }}>{MINERALS.qualityTableTitle}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '760px', marginBottom: '1.25rem' }}>
            {MINERALS.qualityTableNote}
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ flex: '1 1 480px', overflowX: 'auto' }}>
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

            <div
              aria-hidden="true"
              style={{
                flex: '0 1 360px',
                display: 'flex',
                justifyContent: 'center',
                margin: '0 auto',
              }}
            >
              <svg
                viewBox="0 0 360 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', maxWidth: '360px', height: 'auto' }}
              >
                <circle cx="180" cy="160" r="126" fill="#eff6ff" />
                <circle cx="220" cy="115" r="70" fill="#fef3c7" fillOpacity="0.6" />

                {/* Laboratory Erlenmeyer flask */}
                <path
                  d="M156 58 H204 M166 58 V104 L118 206 C113 216 120 228 132 228 H228 C240 228 247 216 242 206 L194 104 V58"
                  fill="#ffffff"
                  stroke="#14539a"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Silica / mineral sample inside flask */}
                <path
                  d="M132 184 L154 166 L180 180 L206 164 L228 184 L236 206 C239 213 234 220 226 220 H134 C126 220 121 213 124 206 Z"
                  fill="#f5e6c8"
                  stroke="#b47b2b"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Purity callout badge */}
                <rect x="196" y="74" width="124" height="54" rx="12" fill="#14539a" />
                <text
                  x="258"
                  y="98"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                >
                  97.90% SiO2
                </text>
                <text
                  x="258"
                  y="116"
                  textAnchor="middle"
                  fill="#bfdbfe"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  SILICA PURITY
                </text>

                {/* Bottom label */}
                <rect x="108" y="248" width="144" height="26" rx="13" fill="#0f294d" />
                <text
                  x="180"
                  y="265"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  BROCHURE TEST DATA
                </text>
              </svg>
            </div>
          </div>

          <div className="card" style={{ maxWidth: '760px', marginBottom: '2rem' }}>
            <h2 style={{ marginTop: 0, fontSize: '1.3rem' }}>
              Shuttering &amp; Scaffolding Inspection
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              Our shuttering brochure states that rental materials are
              maintained and inspected before dispatch. Specific load ratings,
              dimensional ranges, and site-specific documentation are confirmed
              by the team upon enquiry.
            </p>
          </div>

          <ContactActions quoteLabel="Discuss Specifications" />
        </div>
      </section>
    </>
  );
}
