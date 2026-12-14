import Link from 'next/link';
import { SHUTTERING } from '@/content/shuttering';

export default function ProductGrid() {
  return (
    <div className="grid-3">
      {SHUTTERING.products.map((product) => (
        <article
          key={product.name}
          className="card"
          style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}
        >
          <div style={{ aspectRatio: '4 / 3', background: '#f1f5f9', overflow: 'hidden' }}>
            <img
              src={product.image}
              alt={product.alt}
              loading="lazy"
              width={600}
              height={450}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
            <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.15rem' }}>
              {product.name}
            </h3>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.94rem', flex: 1 }}>
              {product.summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <Link
                href={`/contact?business=shuttering&product=${encodeURIComponent(product.name)}`}
                className="btn btn-primary"
                style={{ fontSize: '0.88rem', padding: '0.55rem 0.95rem' }}
              >
                Enquire
              </Link>
              {product.href && (
                <Link
                  href={product.href}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.88rem', padding: '0.55rem 0.95rem' }}
                >
                  View Details
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
