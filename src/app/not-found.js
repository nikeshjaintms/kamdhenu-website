import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '680px', textAlign: 'center' }}>
        <span className="badge">404</span>
        <h1 style={{ fontSize: '2.25rem', margin: '0.75rem 0' }}>
          Page not found
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          The page you are looking for does not exist or may have moved. Explore
          our two businesses or request a quotation directly.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Link href="/" className="btn btn-primary">
            Go to Home
          </Link>
          <Link href="/minerals" className="btn btn-secondary">
            Kamdhenu Minerals
          </Link>
          <Link href="/shuttering-store" className="btn btn-secondary">
            Shuttering Store
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
