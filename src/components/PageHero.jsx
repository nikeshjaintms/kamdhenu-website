import Link from 'next/link';
import styles from './PageHero.module.css';

export default function PageHero({
  breadcrumbs = [],
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = '',
  children,
}) {
  return (
    <section className={styles.hero}>
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className={styles.bgImg}
          aria-hidden={imageAlt === ''}
        />
      )}
      <div className={styles.overlay} aria-hidden="true" />
      <div className="container">
        <div className={`${styles.inner} animate-fade-up`}>
          {breadcrumbs.length > 0 && (
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label} style={{ display: 'inline-flex', gap: '0.45rem' }}>
                  {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                  {idx < breadcrumbs.length - 1 && <span>/</span>}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
