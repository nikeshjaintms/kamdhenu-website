import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import { COMPANY } from '@/content/company';
import { MINERALS } from '@/content/minerals';
import { SHUTTERING } from '@/content/shuttering';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Kamdhenu Industries',
  description:
    'Learn about Kamdhenu Industries, established in 1975 in Jhagadia, Gujarat, operating Kamdhenu Minerals and Kamdhenu Shuttering Store.',
  path: '/about',
});

export default function AboutPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
            "linear-gradient(135deg, rgba(248, 250, 252, 0.92) 0%, rgba(241, 245, 249, 0.88) 100%), url('/images/shuttering/Blue%20Steel%20Scaffolding%20Stack.png')",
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
          <div className="animate-fade-up" style={{ flex: '1 1 420px', minWidth: 0 }}>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>About</span>
            </nav>
            <span className="badge">{COMPANY.establishedStatement}</span>
            <h1 style={{ fontSize: '2.25rem', margin: '0.75rem 0 1rem' }}>
              About {COMPANY.name}
            </h1>
            <p style={{ maxWidth: '640px', color: 'var(--text-secondary)', fontSize: '1.08rem', margin: 0 }}>
              Based in {COMPANY.locationShort}, {COMPANY.name} brings together two
              focused divisions serving construction, infrastructure, and
              industrial buyers: {MINERALS.name} and {SHUTTERING.name}.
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
              {/* Subtle background glow */}
              <circle cx="180" cy="130" r="110" fill="#dbeafe" fillOpacity="0.45" />
              <circle cx="235" cy="95" r="68" fill="#fef3c7" fillOpacity="0.55" />

              {/* Scaffolding / Shuttering structure (right/back) */}
              <g stroke="#14539a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="175" y="48" width="120" height="156" rx="4" fill="#eff6ff" fillOpacity="0.7" />
                <line x1="175" y1="100" x2="295" y2="100" />
                <line x1="175" y1="152" x2="295" y2="152" />
                <line x1="235" y1="48" x2="235" y2="204" />
                {/* Diagonal bracing */}
                <line x1="175" y1="48" x2="235" y2="100" strokeOpacity="0.45" strokeWidth="2" />
                <line x1="235" y1="100" x2="295" y2="152" strokeOpacity="0.45" strokeWidth="2" />
                <line x1="295" y1="48" x2="235" y2="100" strokeOpacity="0.45" strokeWidth="2" />
                {/* Base plates */}
                <line x1="165" y1="204" x2="185" y2="204" strokeWidth="4" />
                <line x1="225" y1="204" x2="245" y2="204" strokeWidth="4" />
                <line x1="285" y1="204" x2="305" y2="204" strokeWidth="4" />
              </g>

              {/* Silica Sand / Minerals mound & crystals (left/front) */}
              <path
                d="M42 204 L112 112 L182 204 Z"
                fill="#f5e6c8"
                stroke="#b47b2b"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M112 112 L145 204 L182 204 Z"
                fill="#ead0a0"
                fillOpacity="0.65"
              />
              {/* Mineral crystal facets */}
              <polygon
                points="90,92 104,72 118,92 104,108"
                fill="#ffffff"
                stroke="#14539a"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon
                points="62,130 72,116 82,130 72,142"
                fill="#dbeafe"
                stroke="#14539a"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Ground line */}
              <line x1="30" y1="204" x2="330" y2="204" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

              {/* Heritage badge */}
              <rect x="130" y="216" width="100" height="26" rx="13" fill="#14539a" />
              <text
                x="180"
                y="233"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                EST. 1975
              </text>
            </svg>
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
            <pattern id="aboutGrid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" stroke="#14539a" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="700" fill="url(#aboutGrid)" />
          <circle cx="120" cy="140" r="190" fill="#fef3c7" fillOpacity="0.35" />
          <circle cx="1080" cy="520" r="210" fill="#dbeafe" fillOpacity="0.35" />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Row 1: Minerals — Content Left, Image Right */}
          <div
            className="card"
            style={{
              background: 'var(--bg-sand)',
              borderColor: 'var(--border-sand)',
              padding: 0,
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              alignItems: 'stretch',
            }}
          >
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="badge badge-sand" style={{ marginBottom: '0.5rem', alignSelf: 'flex-start' }}>
                Minerals Division
              </span>
              <h2 style={{ marginTop: '0.25rem', marginBottom: '0.5rem' }}>{MINERALS.name}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{MINERALS.intro}</p>
              <ul style={{ margin: '0 0 1.25rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                <li>Construction &amp; industrial silica sand grades</li>
                <li>Custom grain sizing available on request</li>
                <li>Bulk truck loads &amp; bagged supply options</li>
                <li>97.90% SiO₂ brochure-reported composition</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                <Link href="/minerals" className="btn btn-primary">
                  Visit Minerals
                </Link>
                <Link href="/minerals/silica-sand" className="btn btn-secondary">
                  Silica Sand Specs
                </Link>
                <Link href="/quality" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-primary)', marginLeft: '0.25rem' }}>
                  View Quality Data &rarr;
                </Link>
              </div>
            </div>
            <img
              src="/images/shuttering/Blue%20Metal%20Grating%20Warehouse%20Yard.png"
              alt="Kamdhenu Minerals — Silica Sand Supply & Processing"
              style={{ width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Row 2: Shuttering Store — Image Left, Content Right */}
          <div
            className="card"
            style={{
              padding: 0,
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              alignItems: 'stretch',
            }}
          >
            <img
              src="/images/shuttering/Symmetrical%20Industrial%20Scaffolding%20Interior.png"
              alt="Kamdhenu Shuttering Store — Scaffolding & Formwork Rentals"
              style={{ width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="badge" style={{ marginBottom: '0.5rem', alignSelf: 'flex-start' }}>
                Rentals Division
              </span>
              <h2 style={{ marginTop: '0.25rem', marginBottom: '0.5rem' }}>{SHUTTERING.name}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{SHUTTERING.intro}</p>
              <ul style={{ margin: '0 0 1.25rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                <li>12+ shuttering &amp; scaffolding rental products</li>
                <li>Adjustable steel props, cuplock, jacks &amp; clamps</li>
                <li>Daily, weekly, and monthly rental flexibility</li>
                <li>Bulk quantities with delivery &amp; pickup support</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                <Link href="/shuttering-store" className="btn btn-primary">
                  Visit Shuttering Store
                </Link>
                <Link href="/shuttering-store/props" className="btn btn-secondary">
                  Steel Props
                </Link>
                <Link href="/contact?business=shuttering" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-primary)', marginLeft: '0.25rem' }}>
                  Request Rental Quote &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Row 3: Warehouse & Storage — Content Left, Image Right */}
          <div
            className="card"
            style={{
              padding: 0,
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              alignItems: 'stretch',
            }}
          >
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="badge" style={{ marginBottom: '0.5rem', alignSelf: 'flex-start' }}>
                Warehouse Division
              </span>
              <h2 style={{ marginTop: '0.25rem', marginBottom: '0.5rem' }}>Kamdhenu Warehouse &amp; Storage</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Spacious industrial warehousing and material storage solutions in Jhagadia, Gujarat, supporting bulk inventory, construction materials, and logistics operations.
              </p>
              <ul style={{ margin: '0 0 1.25rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                <li>Organized yard &amp; covered storage capacity</li>
                <li>Convenient access near Rajpipla Rd, Jhagadia</li>
                <li>Suitable for industrial &amp; construction stock</li>
                <li>Flexible short-term and long-term arrangements</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                <Link href="/contact" className="btn btn-primary">
                  Enquire About Warehouse
                </Link>
              </div>
            </div>
            <img
              src="/images/shuttering/Stacked%20Blue%20Steel%20Trusses%20in%20Warehouse.png"
              alt="Kamdhenu Warehouse & Storage — Jhagadia, Gujarat"
              style={{ width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </section>

      <section className="section section-surface" style={{ borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Why Choose {COMPANY.name}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 0 1.75rem' }}>
            Built on long-term reliability, transparent specifications, and responsive local support.
          </p>
          <div className="grid-3">
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.15rem' }}>Established Since 1975</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Nearly five decades of experience serving construction contractors, infrastructure projects, and industrial buyers across Gujarat.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.15rem' }}>Quality &amp; Transparency</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Clear brochure-reported silica sand composition (97.90% SiO₂) and maintained, pre-inspected shuttering materials before dispatch.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.15rem' }}>Flexible Supply &amp; Rentals</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Bulk truck loads, bagged silica sand, and daily, weekly, or monthly rental plans with delivery and pickup support from Jhagadia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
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
            <pattern id="industriesGrid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" stroke="#14539a" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="500" fill="url(#industriesGrid)" />
          <circle cx="160" cy="120" r="180" fill="#dbeafe" fillOpacity="0.35" />
          <circle cx="1040" cy="360" r="190" fill="#fef3c7" fillOpacity="0.35" />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Industries &amp; Projects We Serve</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 0 1.75rem' }}>
            From regional infrastructure builds to specialized industrial manufacturing, our two divisions support diverse project requirements.
          </p>
          <div className="grid-4">
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>Construction &amp; Civil</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Graded silica sand for concrete, plastering, and mortars alongside shuttering props and slab formwork rentals.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>Industrial &amp; Foundry</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                High-purity silica sand (97.90% SiO₂ reported) with custom grain sizing for industrial and process applications.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>Commercial &amp; Residential</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Cuplock systems, adjustable jacks, and clamps for multi-storey slab, beam, and column support.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>Bulk &amp; Site Contractors</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Reliable bulk truck loads, bagged supply, and flexible daily, weekly, or monthly rental schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section-surface"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(248, 250, 252, 0.92) 0%, rgba(241, 245, 249, 0.88) 100%), url('/images/shuttering/Blue%20Steel%20Scaffolding%20Stack.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <h2 style={{ marginTop: 0 }}>Visit or Contact Our Team</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            <strong>Address:</strong> {COMPANY.address}
          </p>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
