import Link from 'next/link';
import ContactActions from '@/components/ContactActions';
import { SHUTTERING } from '@/content/shuttering';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Shuttering Props on Rent — Kamdhenu',
  description:
    'Enquire about adjustable mild-steel shuttering props for slab, beam, and formwork support, with bulk rental and delivery and pickup options.',
  path: '/shuttering-store/props',
});

export default function PropsPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Shuttering Store', path: '/shuttering-store' },
    { name: 'Props', path: '/shuttering-store/props' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <section className="section section-surface">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/shuttering-store">Shuttering Store</Link>
            <span>/</span>
            <span>Props</span>
          </nav>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="badge">Rental Detail</span>
              <h1 style={{ fontSize: '2.2rem', margin: '0.75rem 0 1rem' }}>
                {SHUTTERING.propsDetail.title}
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                {SHUTTERING.propsDetail.intro}
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem' }}>
                {SHUTTERING.propsDetail.highlights.map((item) => (
                  <li key={item} style={{ marginBottom: '0.45rem' }}>
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                {SHUTTERING.propsDetail.note}
              </p>
              <ContactActions
                quoteHref="/contact?business=shuttering&product=Props"
                quoteLabel="Request Props Quotation"
                whatsappMessage="Hello Kamdhenu Shuttering Store, I would like to rent adjustable mild-steel shuttering props."
              />
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img
                src="/images/shuttering/Yellow Adjustable Steel Props at Construction Site.png"
                alt="Yellow adjustable mild-steel shuttering props"
                width={800}
                height={600}
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
