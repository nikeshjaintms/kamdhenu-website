import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import HeroParallax from '@/components/HeroParallax';
import SpotlightCard from '@/components/SpotlightCard';
import RotatingText from '@/components/RotatingText';
import { Reveal, AnimatedCounter } from '@/components/Reveal';
import { COMPANY } from '@/content/company';
import { MINERALS } from '@/content/minerals';
import { SHUTTERING } from '@/content/shuttering';
import { buildMetadata } from '@/lib/seo';
import styles from './HomePage.module.css';

export const metadata = buildMetadata({
  title: 'Kamdhenu Industries — Minerals & Shuttering Rentals',
  description:
    'Explore silica sand supply and shuttering and scaffolding rentals from Kamdhenu in Jhagadia, Gujarat. Contact the team for availability and quotations.',
  path: '/',
});

const ArrowUpRight = ({ className, size = 16 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="8 7 17 7 17 16" />
  </svg>
);

const ArrowRight = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

const CASE_CARDS = [
  {
    title: 'Graded Silica Sand',
    desc: 'Bulk & bagged supply for construction and industry.',
    href: '/minerals/silica-sand',
    img: null,
  },
  {
    title: 'Shuttering Props',
    desc: 'Adjustable mild-steel props for slab & beam support.',
    href: '/shuttering-store/props',
    img: '/images/shuttering/Yellow Adjustable Steel Props at Construction Site.png',
  },
  {
    title: 'Cuplock & Ledgers',
    desc: 'Modular scaffolding systems for heavy-duty access.',
    href: '/shuttering-store',
    img: '/images/shuttering/Blue Scaffolding Lattice Under Sunlight.png',
  },
  {
    title: 'Base & U Jacks',
    desc: 'Threaded levelling & beam-cradling formwork jacks.',
    href: '/shuttering-store',
    img: '/images/shuttering/Galvanized Scaffolding Jacks in Rows.png',
  },
];

const WHY_BENTO = [
  {
    num: '01',
    title: COMPANY.establishedStatement,
    desc: `Nearly five decades serving contractors, builders, and industrial buyers from ${COMPANY.locationShort}.`,
  },
  {
    num: '02',
    title: 'Direct Quotation Support',
    desc: 'Share your volume, rental dates, or delivery location to receive requirement-based quotations directly from our team.',
  },
  {
    num: '03',
    title: 'Bulk & Site-Ready Supply',
    desc: 'Bulk truck loads and bagged silica sand, plus 12 shuttering and scaffolding rental items maintained before dispatch.',
  },
  {
    num: '04',
    title: 'Rental Flexibility & Delivery',
    desc: 'Daily, weekly, and monthly rental options with coordinated site delivery and pickup support.',
  },
];

export default function HomePage() {
  const certs = [
    MINERALS.qualityResults[0], // SiO2 97.90 %
    MINERALS.qualityResults[1], // Fe2O3 0.86 %
    MINERALS.qualityResults[2], // Al2O3 0.45 %
    MINERALS.qualityResults[8], // Bulk density 1.47 g/ml
  ];

  return (
    <>
      {/* ==================== 1. HERO ==================== */}
      <section className={styles.hero}>
        <video
          className={styles.heroVideo}
          src="/images/brand/kamdhenu_hero_work.mp4"
          poster="/images/shuttering/Blue%20Scaffolding%20Lattice%20Under%20Sunlight.png"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#7cd4f7',
              marginBottom: '0.85rem',
            }}
          >
            <span className="kinetic-mask">
              <span className="kinetic-text">
                Established in 1975 &middot; Jhagadia, Gujarat
              </span>
            </span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: 'clamp(2.4rem, 5.4vw, 4.7rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              margin: '0 0 0.9rem',
              maxWidth: '920px',
              color: '#ffffff',
              textShadow: '0 6px 28px rgba(10, 14, 36, 0.5)',
            }}
          >
            <span className="kinetic-mask" style={{ paddingBottom: '0.08em' }}>
              <span className="kinetic-text kinetic-delay-1">
                Kamdhenu Industries
              </span>
            </span>
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-sans), sans-serif',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.85rem)',
              fontWeight: 600,
              fontStyle: 'italic',
              letterSpacing: '0.01em',
              color: '#41ABE1',
              margin: '0 0 1.4rem',
              lineHeight: 1.4,
              minHeight: '1.5em',
            }}
          >
            <RotatingText
              items={[
                'Silica Sand Supply',
                'Shuttering & Scaffolding Rentals',
                'Warehouse & Storage',
              ]}
              interval={2600}
            />
          </p>
          <p className={`${styles.heroDesc} animate-fade-up delay-1`}>
            {COMPANY.establishedStatement} in {COMPANY.locationShort}. Silica
            sand supply from {MINERALS.name}, shuttering and scaffolding rentals
            from {SHUTTERING.name}, and Kamdhenu Warehouse &amp; Storage.
          </p>
          <div className={`${styles.heroActions} animate-fade-up delay-2`}>
            <Link href="/contact" className={styles.pillCta}>
              <span>Request a Quote</span>
              <span className={styles.pillArrow} aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
            <Link href="/minerals" className={styles.pillCtaGhost}>
              Explore Minerals
            </Link>
            <Link href="/shuttering-store" className={styles.pillCtaGhost}>
              Shuttering Store
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== MARQUEE TICKER ==================== */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[
            'Established in 1975',
            'Kamdhenu Minerals',
            '97.90% Silica Purity (SiO₂)',
            'Kamdhenu Shuttering Store',
            '12+ Rental Products',
            'Warehouse & Storage',
            'Bulk Site Delivery',
            'Jhagadia, Gujarat',
            'Established in 1975',
            'Kamdhenu Minerals',
            '97.90% Silica Purity (SiO₂)',
            'Kamdhenu Shuttering Store',
            '12+ Rental Products',
            'Warehouse & Storage',
            'Bulk Site Delivery',
            'Jhagadia, Gujarat',
          ].map((label, i) => (
            <span key={`${label}-${i}`} className={styles.marqueeItem}>
              <span>{label}</span>
              <span className={styles.marqueeDot} />
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 2. TWO-TONE DIVISION CARDS ==================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.centerHead}>
              <h2 className={styles.sectionTitle}>Where we excel</h2>
              <p className={styles.sectionSubtitle}>
                Three dedicated divisions under one roof—each with specialized
                product information and direct quotation support.
              </p>
            </div>
          </Reveal>

          <div className={styles.excelGrid}>
            <Reveal delay={0}>
              <Link href="/minerals" className={styles.excelCard}>
                <div className={styles.excelTop}>
                  <div className={styles.excelTopLabel}>
                    <span>Silica Sand</span>
                    <ArrowUpRight className={styles.excelArrow} size={22} />
                  </div>
                  <div className={styles.excelSandBox}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      97.90% SiO₂
                    </span>
                    <span style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                      {MINERALS.name}
                    </span>
                  </div>
                </div>
                <div className={styles.excelBottomGreen}>
                  <p className={styles.excelDesc}>{MINERALS.intro}</p>
                  <span className={styles.excelLink}>
                    Explore Minerals <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <Link href="/shuttering-store" className={styles.excelCard}>
                <div className={styles.excelTop}>
                  <div className={`${styles.excelTopLabel} ${styles.excelTopLabelRed}`}>
                    <span>Shuttering Store</span>
                    <ArrowUpRight className={styles.excelArrow} size={22} />
                  </div>
                  <img
                    src="/images/shuttering/Yellow Adjustable Steel Props at Construction Site.png"
                    alt={SHUTTERING.name}
                    className={styles.excelImg}
                    loading="lazy"
                  />
                </div>
                <div className={styles.excelBottomRed}>
                  <p className={styles.excelDesc}>{SHUTTERING.intro}</p>
                  <span className={styles.excelLink}>
                    Explore Rentals <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={240}>
              <Link href="/contact" className={styles.excelCard}>
                <div className={styles.excelTop}>
                  <div className={styles.excelTopLabel}>
                    <span>Warehouse</span>
                    <ArrowUpRight className={styles.excelArrow} size={22} />
                  </div>
                  <img
                    src="/images/shuttering/Stacked Blue Steel Trusses in Warehouse.png"
                    alt="Kamdhenu Warehouse & Storage"
                    className={styles.excelImg}
                    loading="lazy"
                  />
                </div>
                <div className={styles.excelBottomGreen}>
                  <p className={styles.excelDesc}>
                    Organized yard and covered warehousing in Jhagadia, Gujarat
                    for bulk inventory, construction materials, and flexible
                    short- or long-term logistics support.
                  </p>
                  <span className={styles.excelLink}>
                    Enquire Now <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 3. SPLIT FEATURE ROW ==================== */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className={styles.splitRow}>
            <Reveal direction="left">
              <div className={styles.splitMedia}>
                <img
                  src="/images/shuttering/Symmetrical Industrial Scaffolding Interior.png"
                  alt="Kamdhenu scaffolding and warehouse yard"
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <p
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#6c746c',
                  margin: '0 0 0.5rem',
                }}
              >
                {COMPANY.establishedStatement} &middot; {COMPANY.locationShort}
              </p>
              <h2 className={styles.sectionTitle}>
                Building support for every{' '}
                <span className={styles.red}>construction project.</span>
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  margin: '0 0 1.75rem',
                }}
              >
                {MINERALS.positioning} From graded silica sand to maintained
                shuttering props, cuplock systems, and jacks, we keep your site
                moving.
              </p>
              <Link href="/about" className={styles.pillCta}>
                <span>About Kamdhenu</span>
                <span className={styles.pillArrow} aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 4. ASYMMETRIC COLLAGE ==================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: '520px', marginBottom: '2rem' }}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.red}>Shuttering &amp; Equipment</span>{' '}
                for Large Volumes
              </h2>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                {SHUTTERING.supportingLine} {SHUTTERING.additionalLine}
              </p>
            </div>
          </Reveal>

          <div className={styles.collageGrid}>
            <div className={styles.collageLeft}>
              <Reveal delay={0}>
                <div className={styles.collageImgSmall}>
                  <img
                    src="/images/shuttering/Blue Steel Scaffolding Stack.png"
                    alt="Stacked blue steel scaffolding ledgers"
                    loading="lazy"
                  />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className={styles.collageImgSmall}>
                  <img
                    src="/images/shuttering/Galvanized Scaffolding Jacks in Rows.png"
                    alt="Galvanized scaffolding jacks"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>

            <Reveal delay={180}>
              <div className={styles.collageImgTall}>
                <img
                  src="/images/shuttering/Blue Metal Grating Warehouse Yard.png"
                  alt="Industrial metal grating warehouse yard"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 5. QUALITY / PURITY CARDS ==================== */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <Reveal>
            <div className={styles.centerHead}>
              <h2 className={styles.sectionTitle}>Driven by quality</h2>
              <p className={styles.sectionSubtitle}>
                {MINERALS.qualityTableTitle}
              </p>
            </div>
          </Reveal>

          <div className={styles.certGrid}>
            {certs.map((item, idx) => (
              <Reveal key={item.parameter} delay={idx * 80}>
                <div className={styles.certCard}>
                  <div>
                    <div className={styles.certValueRow}>
                      <span className={styles.certValue}>{item.result}</span>
                      <span className={styles.certUnit}>{item.unit}</span>
                    </div>
                    <div className={styles.certDivider} />
                  </div>
                  <div>
                    <div className={styles.certLabel}>{item.parameter}</div>
                    <div className={styles.certMeta}>Brochure Reported</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. DIAGONAL DARK FOREST GREEN BAND ==================== */}
      <section className={styles.diagonalBand}>
        <div className="container">
          <Reveal>
            <div className={styles.centerHead} style={{ marginBottom: '2.75rem' }}>
              <h2 className={styles.sectionTitle} style={{ color: '#ffffff' }}>
                Our products speak for themselves
              </h2>
              <Link
                href="/shuttering-store"
                style={{
                  color: '#41ABE1',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
              >
                View all rental items →
              </Link>
            </div>
          </Reveal>

          <div className={styles.caseGrid}>
            {CASE_CARDS.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 80}>
                <Link href={card.href} className={styles.caseCard}>
                  {card.img ? (
                    <img
                      src={card.img}
                      alt={card.title}
                      className={styles.caseCardImg}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(135deg, #b89864 0%, #5c4318 100%)',
                        opacity: 0.78,
                      }}
                    />
                  )}
                  <div className={styles.caseCardOverlay} aria-hidden="true" />
                  <div className={styles.caseCardBody}>
                    <span className={styles.caseTag} aria-hidden="true" />
                    <h3 className={styles.caseTitle}>{card.title}</h3>
                    <p className={styles.caseDesc}>{card.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className={styles.splitRow}>
            <Reveal direction="left">
              <div className={styles.splitMedia}>
                <img
                  src="/images/shuttering/Stacked Galvanized Steel Panels.png"
                  alt="Stacked galvanized steel shuttering panels"
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <h2 className={styles.sectionTitle} style={{ color: '#ffffff' }}>
                Bulk supply from {COMPANY.locationShort}
              </h2>
              <p
                style={{
                  color: 'rgba(245, 243, 238, 0.8)',
                  margin: '0 0 1.75rem',
                }}
              >
                {MINERALS.ctaText}
              </p>
              <Link href="/quality" className={styles.pillCta}>
                <span>View Quality Details</span>
                <span className={styles.pillArrow} aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className={styles.statsRow}>
            <Reveal delay={0}>
              <div className={styles.statNum}>
                <AnimatedCounter end={1975} duration={1500} />
              </div>
              <div className={styles.statLabel}>Established Legacy</div>
            </Reveal>
            <Reveal delay={100}>
              <div className={styles.statNum}>
                <AnimatedCounter end={97.9} decimals={2} suffix="%" duration={1700} />
              </div>
              <div className={styles.statLabel}>Silica Purity (SiO₂)</div>
            </Reveal>
            <Reveal delay={200}>
              <div className={styles.statNum}>
                <AnimatedCounter end={12} suffix="+" duration={1400} />
              </div>
              <div className={styles.statLabel}>Rental Products</div>
            </Reveal>
            <Reveal delay={300}>
              <div className={styles.statNum}>Bulk</div>
              <div className={styles.statLabel}>Site Delivery &amp; Pickup</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 7. DARK BENTO "WHY WORK WITH KAMDHENU" ==================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={styles.bentoBox}>
              <h2
                className={styles.sectionTitle}
                style={{ color: '#ffffff', maxWidth: '540px' }}
              >
                We keep construction projects moving.
              </h2>

              <div className={styles.bentoGrid}>
                {WHY_BENTO.map((item) => (
                  <SpotlightCard
                    key={item.num}
                    className={styles.bentoItem}
                    spotlightColor="rgba(0, 160, 227, 0.28)"
                  >
                    <div className={styles.bentoIcon}>{item.num}</div>
                    <h3 className={styles.bentoTitle}>{item.title}</h3>
                    <p className={styles.bentoDesc}>{item.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 8. FINAL CTA CARD ==================== */}
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '5rem' }}>
        <div className="container">
          <Reveal direction="scale">
            <div className={styles.ctaCard}>
              <img
                src="/images/shuttering/Blue Scaffolding Lattice Under Sunlight.png"
                alt=""
                className={styles.ctaCardBg}
                aria-hidden="true"
                loading="lazy"
              />
              <div className={styles.ctaCardBody}>
                <h2 className={styles.sectionTitle} style={{ color: '#ffffff' }}>
                  Need Silica Sand or Shuttering Materials?
                </h2>
                <p
                  style={{
                    color: 'rgba(245, 243, 238, 0.85)',
                    margin: '0 0 2rem',
                  }}
                >
                  Speak with {COMPANY.contactPerson} or send your project
                  requirements for a direct quotation.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <ContactActions dark />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
