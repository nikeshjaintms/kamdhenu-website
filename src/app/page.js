import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import { COMPANY } from '@/content/company';
import { MINERALS } from '@/content/minerals';
import { SHUTTERING } from '@/content/shuttering';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Kamdhenu Industries — Minerals & Shuttering Rentals',
  description:
    'Explore silica sand supply and shuttering and scaffolding rentals from Kamdhenu in Jhagadia, Gujarat. Contact the team for availability and quotations.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <section
        className="section section-deep"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(12, 30, 62, 0.88) 0%, rgba(20, 60, 115, 0.76) 100%), url('/images/shuttering/Blue%20Scaffolding%20Lattice%20Under%20Sunlight.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <span className="badge animate-fade-up" style={{ marginBottom: '1rem' }}>
            {COMPANY.establishedStatement} &middot; {COMPANY.locationShort}
          </span>
          <h1
            className="animate-fade-up delay-1"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.15,
              margin: '0 0 1rem',
              maxWidth: '780px',
            }}
          >
            Materials and support for every build.
          </h1>
          <p
            className="animate-fade-up delay-2"
            style={{
              fontSize: '1.125rem',
              color: '#dbeafe',
              maxWidth: '700px',
              margin: '0 0 2rem',
            }}
          >
            Discover silica sand supply from {MINERALS.name} and shuttering and
            scaffolding rentals from {SHUTTERING.name}. {COMPANY.establishedStatement},
            with solutions for construction and industrial requirements.
          </p>
          <div className="animate-fade-up delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link href="/minerals" className="btn btn-primary">
              Explore Minerals
            </Link>
            <Link href="/shuttering-store" className="btn btn-outline-light">
              Explore Shuttering Store
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-surface" style={{ padding: '2.25rem 0', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container grid-4">
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>1975</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Established Legacy</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Nearly five decades serving Gujarat&apos;s construction &amp; industrial buyers.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>97.90%</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Silica Purity (SiO₂)</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Brochure-reported composition with custom grain sizing on request.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>12+</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Rental Products</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Props, cuplock, jacks, and clamps maintained &amp; inspected before dispatch.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Bulk</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Site Delivery &amp; Pickup</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Flexible supply from Jhagadia with daily, weekly, and monthly rental plans.
            </p>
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
            <pattern id="homeBusinessesGrid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" stroke="#14539a" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="500" fill="url(#homeBusinessesGrid)" />
          <circle cx="140" cy="110" r="180" fill="#fef3c7" fillOpacity="0.38" />
          <circle cx="1060" cy="360" r="200" fill="#dbeafe" fillOpacity="0.38" />
          <polygon
            points="70,320 125,280 180,320 180,390 125,430 70,390"
            stroke="#b47b2b"
            strokeOpacity="0.09"
            strokeWidth="2"
            fill="none"
          />
          <polygon
            points="1020,70 1080,30 1140,70 1140,140 1080,180 1020,140"
            stroke="#14539a"
            strokeOpacity="0.08"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '1.75rem', margin: '0 0 0.5rem' }}>
            Three Dedicated Businesses Under One Roof
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 2rem', maxWidth: '680px' }}>
            Choose the division that matches your requirement—each with dedicated
            product information and quotation support.
          </p>

          <div className="grid-3">
            <article
              className="card"
              style={{ background: 'var(--bg-sand)', borderColor: 'var(--border-sand)' }}
            >
              <span className="badge badge-sand">Minerals Division</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.75rem 0 0.5rem' }}>
                {MINERALS.name}
              </h3>
              <p style={{ fontWeight: 600, color: '#5c4318', margin: '0 0 0.75rem' }}>
                {MINERALS.headline}
              </p>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>
                {MINERALS.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href="/minerals" className="btn btn-primary">
                  Explore Minerals
                </Link>
                <Link href="/minerals/silica-sand" className="btn btn-secondary">
                  Silica Sand Details
                </Link>
              </div>
            </article>

            <article className="card" style={{ background: 'var(--bg-surface)' }}>
              <span className="badge">Rentals Division</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.75rem 0 0.5rem' }}>
                {SHUTTERING.name}
              </h3>
              <p style={{ fontWeight: 600, color: 'var(--bg-deep-blue)', margin: '0 0 0.75rem' }}>
                {SHUTTERING.headline}
              </p>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>
                {SHUTTERING.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href="/shuttering-store" className="btn btn-primary">
                  Explore Shuttering Store
                </Link>
                <Link href="/shuttering-store/props" className="btn btn-secondary">
                  Shuttering Props
                </Link>
              </div>
            </article>

            <article className="card">
              <span className="badge">Warehouse Division</span>
              <h3 style={{ fontSize: '1.5rem', margin: '0.75rem 0 0.5rem' }}>
                Kamdhenu Warehouse &amp; Storage
              </h3>
              <p style={{ fontWeight: 600, color: 'var(--accent-primary)', margin: '0 0 0.75rem' }}>
                Spacious Industrial &amp; Material Storage.
              </p>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>
                Organized yard and covered warehousing in Jhagadia, Gujarat for bulk inventory, construction materials, and flexible short- or long-term logistics support.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <Link href="/contact" className="btn btn-primary">
                  Enquire About Warehouse
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 style={{ fontSize: '1.75rem', margin: '0 0 1.5rem' }}>
            Why Work With Kamdhenu
          </h2>
          <div className="grid-3">
            <div className="card">
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>
                {COMPANY.establishedStatement}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Decades of regional presence serving contractors, builders, and
                industrial buyers from {COMPANY.locationShort}.
              </p>
            </div>
            <div className="card">
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>
                Direct Quotation Support
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Share your volume, rental dates, or delivery location to receive
                requirement-based quotations from our team.
              </p>
            </div>
            <div className="card">
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>
                Bulk &amp; Site-Ready Supply
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Bulk truck loads and bagged silica sand, plus 12 shuttering and
                scaffolding rental items with delivery and pickup support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface" style={{ padding: '2.25rem 0', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container grid-4">
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>1975</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Established Legacy</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Nearly five decades serving Gujarat&apos;s construction &amp; industrial buyers.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>97.90%</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Silica Purity (SiO₂)</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Brochure-reported composition with custom grain sizing on request.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>12+</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Rental Products</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Props, cuplock, jacks, and clamps maintained &amp; inspected before dispatch.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Bulk</div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Site Delivery &amp; Pickup</div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Flexible supply from Jhagadia with daily, weekly, and monthly rental plans.
            </p>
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
            <pattern id="homeBusinessesGrid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" stroke="#14539a" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="500" fill="url(#homeBusinessesGrid)" />
          <circle cx="140" cy="110" r="180" fill="#fef3c7" fillOpacity="0.38" />
          <circle cx="1060" cy="360" r="200" fill="#dbeafe" fillOpacity="0.38" />
          <polygon
            points="70,320 125,280 180,320 180,390 125,430 70,390"
            stroke="#b47b2b"
            strokeOpacity="0.09"
            strokeWidth="2"
            fill="none"
          />
          <polygon
            points="1020,70 1080,30 1140,70 1140,140 1080,180 1020,140"
            stroke="#14539a"
            strokeOpacity="0.08"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '1.75rem', margin: '0 0 0.5rem' }}>
            Featured Products &amp; Supply
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.5rem', maxWidth: '680px' }}>
            Explore our core materials and rental equipment available for
            construction and industrial projects.
          </p>
          <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
            <article className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '4 / 3', background: 'var(--bg-sand-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', textAlign: 'center' }}>
                <span style={{ fontWeight: 700, color: '#5c4318', fontSize: '1.1rem' }}>
                  Silica Sand
                </span>
              </div>
              <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>Graded Silica Sand</h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                  Construction &amp; industrial grades in bulk or bagged supply.
                </p>
                <Link href="/minerals/silica-sand" className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 0.85rem' }}>
                  View Details
                </Link>
              </div>
            </article>

            <article className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '4 / 3', background: '#f1f5f9', overflow: 'hidden' }}>
                <img
                  src="/images/shuttering/Yellow Adjustable Steel Props at Construction Site.png"
                  alt="Adjustable mild-steel shuttering props"
                  loading="lazy"
                  width={400}
                  height={300}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>Shuttering Props</h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                  Adjustable mild-steel props for slab, beam, and formwork support.
                </p>
                <Link href="/shuttering-store/props" className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 0.85rem' }}>
                  View Details
                </Link>
              </div>
            </article>

            <article className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '4 / 3', background: '#f1f5f9', overflow: 'hidden' }}>
                <img
                  src="/images/shuttering/Blue Scaffolding Lattice Under Sunlight.png"
                  alt="Cuplock scaffolding system"
                  loading="lazy"
                  width={400}
                  height={300}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>Cuplock &amp; Ledgers</h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                  Modular scaffolding systems for heavy-duty site access and support.
                </p>
                <Link href="/shuttering-store" className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 0.85rem' }}>
                  View Range
                </Link>
              </div>
            </article>

            <article className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '4 / 3', background: '#f1f5f9', overflow: 'hidden' }}>
                <img
                  src="/images/shuttering/Galvanized Scaffolding Jacks in Rows.png"
                  alt="Galvanized U jacks and base jacks"
                  loading="lazy"
                  width={400}
                  height={300}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>Base &amp; U Jacks</h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                  Threaded levelling and beam-cradling jacks for formwork setups.
                </p>
                <Link href="/shuttering-store" className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 0.85rem' }}>
                  View Range
                </Link>
              </div>
            </article>
          </div>

          <div
            className="card"
            style={{
              background: 'var(--bg-deep-blue)',
              color: '#ffffff',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.5rem' }}>
                Need Silica Sand or Shuttering Materials?
              </h2>
              <p style={{ margin: 0, color: '#dbeafe' }}>
                Speak with {COMPANY.contactPerson} or send your project
                requirements for a quotation.
              </p>
            </div>
            <ContactActions dark />
          </div>
        </div>
      </section>
    </>
  );
}
