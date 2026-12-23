import Link from 'next/link';
import FlipCard from '@/components/FlipCard';
import { SHUTTERING } from '@/content/shuttering';

export default function ProductGrid() {
  return (
    <div className="grid-3" style={{ gap: '1.75rem' }}>
      {SHUTTERING.products.map((product) => (
        <FlipCard
          key={product.name}
          height={360}
          radius={22}
          axis="y"
          flipOnClick
          draggable
          tilt
          tiltMax={10}
          glare
          glareOpacity={0.22}
          hoverScale={1.03}
          background="#141738"
          color="#f4f7fb"
          shadowColor="#141738"
          shadowOpacity={0.28}
          ariaLabel={`${product.name} rental card — click or drag to flip`}
          front={
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <img
                src={product.image}
                alt={product.alt}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(20,23,56,0.05) 35%, rgba(20,23,56,0.88) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#ffffff' }}>
                  {product.name}
                </h3>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '999px',
                    background: 'rgba(0, 160, 227, 0.25)',
                    border: '1px solid rgba(65, 171, 225, 0.5)',
                    color: '#e6f7ff',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Flip ↻
                </span>
              </div>
            </div>
          }
          back={
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: 'linear-gradient(145deg, #141738 0%, #393185 100%)',
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#41ABE1',
                    marginBottom: '0.65rem',
                  }}
                >
                  Rental Item
                </span>
                <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.4rem', color: '#ffffff' }}>
                  {product.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.96rem', color: '#dbe3ee', lineHeight: 1.65 }}>
                  {product.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <Link
                  href={`/contact?business=shuttering&product=${encodeURIComponent(product.name)}`}
                  className="btn btn-primary"
                  style={{ fontSize: '0.86rem', padding: '0.6rem 1.15rem' }}
                >
                  Enquire
                </Link>
                {product.href && (
                  <Link
                    href={product.href}
                    className="btn btn-outline-light"
                    style={{ fontSize: '0.86rem', padding: '0.6rem 1.15rem' }}
                  >
                    View Details
                  </Link>
                )}
              </div>
            </div>
          }
        />
      ))}
    </div>
  );
}
