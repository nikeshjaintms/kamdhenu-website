import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ContactActions from '@/components/ContactActions';
import { Reveal } from '@/components/Reveal';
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

const PILLARS = [
  {
    num: '01',
    title: 'Established Legacy (Since 1975)',
    desc: 'Nearly five decades of experience serving construction contractors, infrastructure projects, and industrial buyers across Gujarat.',
  },
  {
    num: '02',
    title: 'Quality & Transparency',
    desc: 'Clear brochure-reported silica sand composition (97.90% SiO₂) and maintained, pre-inspected shuttering materials before dispatch.',
  },
  {
    num: '03',
    title: 'Flexible Supply & Rentals',
    desc: 'Bulk truck loads, bagged silica sand, and daily, weekly, or monthly rental plans with delivery and pickup support from Jhagadia.',
  },
];

const INDUSTRIES = [
  {
    title: 'Construction & Civil',
    desc: 'Graded silica sand for concrete, plastering, and mortars alongside shuttering props and slab formwork rentals.',
  },
  {
    title: 'Industrial & Foundry',
    desc: 'High-purity silica sand (97.90% SiO₂ reported) with custom grain sizing for industrial and process applications.',
  },
  {
    title: 'Commercial & Residential',
    desc: 'Cuplock systems, adjustable jacks, and clamps for multi-storey slab, beam, and column support.',
  },
  {
    title: 'Bulk & Site Contractors',
    desc: 'Reliable bulk truck loads, bagged supply, and flexible daily, weekly, or monthly rental schedules.',
  },
];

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
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        eyebrow={COMPANY.establishedStatement}
        title={`About ${COMPANY.name}`}
        subtitle={`Based in ${COMPANY.locationShort}, ${COMPANY.name} brings together focused divisions serving construction, infrastructure, and industrial buyers: ${MINERALS.name}, ${SHUTTERING.name}, and Kamdhenu Warehouse & Storage.`}
        image="/images/shuttering/Blue%20Steel%20Scaffolding%20Stack.png"
      >
        <ContactActions dark />
      </PageHero>

      {/* ==================== DIVISIONS (FULL ORIGINAL CONTENT) ==================== */}
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Row 1: Minerals */}
          <Reveal>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                alignItems: 'stretch',
                background: '#1c1b47',
                color: '#f4f7fb',
                borderColor: 'rgba(65, 171, 225, 0.25)',
              }}
            >
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="badge" style={{ background: 'rgba(0,160,227,0.2)', color: '#7cd4f7', alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  Minerals Division
                </span>
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.85rem', color: '#ffffff' }}>
                  {MINERALS.name}
                </h2>
                <p style={{ color: '#dbe3ee', margin: '0 0 1.25rem' }}>{MINERALS.intro}</p>
                <ul style={{ margin: '0 0 1.5rem', paddingLeft: '1.2rem', color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.75 }}>
                  <li>Construction &amp; industrial silica sand grades</li>
                  <li>Custom grain sizing available on request</li>
                  <li>Bulk truck loads &amp; bagged supply options</li>
                  <li>97.90% SiO₂ brochure-reported composition</li>
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                  <Link href="/minerals" className="btn btn-primary">
                    Visit Minerals
                  </Link>
                  <Link href="/minerals/silica-sand" className="btn btn-outline-light">
                    Silica Sand Specs
                  </Link>
                  <Link href="/quality" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#41ABE1', marginLeft: '0.25rem' }}>
                    View Quality Data →
                  </Link>
                </div>
              </div>
              <img
                src="/images/shuttering/Blue%20Metal%20Grating%20Warehouse%20Yard.png"
                alt="Kamdhenu Minerals — Silica Sand Supply & Processing"
                style={{ width: '100%', height: '100%', minHeight: '300px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </Reveal>

          {/* Row 2: Shuttering Store */}
          <Reveal delay={100}>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                alignItems: 'stretch',
                background: 'linear-gradient(135deg, #393185 0%, #00A0E3 100%)',
                color: '#ffffff',
                borderColor: 'transparent',
              }}
            >
              <img
                src="/images/shuttering/Symmetrical%20Industrial%20Scaffolding%20Interior.png"
                alt="Kamdhenu Shuttering Store — Scaffolding & Formwork Rentals"
                style={{ width: '100%', height: '100%', minHeight: '300px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  Rentals Division
                </span>
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.85rem', color: '#ffffff' }}>
                  {SHUTTERING.name}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.92)', margin: '0 0 1.25rem' }}>{SHUTTERING.intro}</p>
                <ul style={{ margin: '0 0 1.5rem', paddingLeft: '1.2rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem', lineHeight: 1.75 }}>
                  <li>12+ shuttering &amp; scaffolding rental products</li>
                  <li>Props, cuplock, ledgers, jacks &amp; clamps</li>
                  <li>Maintained and inspected before dispatch</li>
                  <li>Daily, weekly &amp; monthly rental plans</li>
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <Link href="/shuttering-store" className="btn btn-secondary">
                    Explore Store
                  </Link>
                  <Link href="/shuttering-store/props" className="btn btn-outline-light">
                    Shuttering Props
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Row 3: Warehouse & Storage */}
          <Reveal delay={160}>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                alignItems: 'stretch',
                background: '#ffffff',
              }}
            >
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  Warehouse Division
                </span>
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.85rem', color: '#141738' }}>
                  Kamdhenu Warehouse &amp; Storage
                </h2>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.5rem' }}>
                  Organized yard and covered warehousing in {COMPANY.locationShort} for
                  bulk inventory, construction materials, and flexible short- or
                  long-term logistics support.
                </p>
                <div>
                  <Link href="/contact" className="btn btn-primary">
                    Enquire About Warehouse
                  </Link>
                </div>
              </div>
              <img
                src="/images/shuttering/Stacked%20Blue%20Steel%20Trusses%20in%20Warehouse.png"
                alt="Kamdhenu Warehouse & Storage"
                style={{ width: '100%', height: '100%', minHeight: '300px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== CORE PILLARS ==================== */}
      <section className="section" style={{ background: '#141738', color: '#f4f7fb' }}>
        <div className="container">
          <Reveal>
            <h2 style={{ fontSize: '2rem', margin: '0 0 1.75rem', color: '#ffffff' }}>
              Why Work With {COMPANY.name}
            </h2>
          </Reveal>
          <div className="grid-3">
            {PILLARS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 80}>
                <div
                  style={{
                    height: '100%',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(65,171,225,0.22)',
                    borderRadius: '20px',
                    padding: '2rem',
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: '#00A0E3',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      marginBottom: '1rem',
                    }}
                  >
                    {item.num}
                  </div>
                  <h3 style={{ margin: '0 0 0.6rem', fontSize: '1.2rem', color: '#ffffff' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.95rem' }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INDUSTRIES WE SERVE ==================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="badge" style={{ marginBottom: '0.65rem' }}>Sectors</span>
            <h2 style={{ fontSize: '2rem', margin: '0 0 0.5rem' }}>
              Industries &amp; Projects We Serve
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 0 2rem' }}>
              From regional infrastructure builds to specialized industrial
              manufacturing, our divisions support diverse project requirements.
            </p>
          </Reveal>
          <div className="grid-4">
            {INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.title} delay={idx * 70}>
                <div className="card" style={{ height: '100%', borderRadius: '18px' }}>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.08rem', color: '#141738' }}>
                    {ind.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {ind.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== VISIT OR CONTACT ==================== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div
              style={{
                background: 'linear-gradient(145deg, #141738 0%, #2b266d 100%)',
                color: '#ffffff',
                borderRadius: '24px',
                padding: '3rem 2.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '620px' }}>
                <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.85rem' }}>
                  Visit or Contact Our Team
                </h2>
                <p style={{ margin: 0, color: '#cbd5e1' }}>
                  <strong>Address:</strong> {COMPANY.address}
                </p>
              </div>
              <ContactActions dark />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
