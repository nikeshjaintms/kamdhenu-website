import Link from 'next/link';
import { COMPANY, buildWhatsAppUrl } from '@/content/company';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <img
              src="/images/brand/logo-white.svg"
              alt="Kamdhenu Industries"
              className={styles.logo}
              width={180}
              height={44}
            />
            <p className={styles.muted}>
              {COMPANY.establishedStatement}. Silica sand supply and shuttering
              &amp; scaffolding rentals in {COMPANY.locationShort}.
            </p>
            <p className={styles.muted}>{COMPANY.address}</p>
          </div>

          <div>
            <h2 className={styles.heading}>Businesses</h2>
            <ul className={styles.list}>
              <li>
                <Link href="/minerals">Kamdhenu Minerals</Link>
              </li>
              <li>
                <Link href="/minerals/silica-sand">Silica Sand</Link>
              </li>
              <li>
                <Link href="/shuttering-store">Kamdhenu Shuttering Store</Link>
              </li>
              <li>
                <Link href="/shuttering-store/props">Shuttering Props</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Company</h2>
            <ul className={styles.list}>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/quality">Quality &amp; Lab Results</Link>
              </li>
              <li>
                <Link href="/contact">Request a Quote</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Direct Contact</h2>
            <ul className={styles.list}>
              <li>Contact: {COMPANY.contactPerson}</li>
              <li>
                <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
              </li>
              <li>
                <a href={COMPANY.emailHref}>{COMPANY.email}</a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights
            reserved. &middot; Design &amp; Developed by{' '}
            <a
              href="https://techomaxsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline' }}
            >
              Techomax Solution
            </a>
          </span>
          <span>
            Quotations and commercial terms are subject to confirmation by the
            business.
          </span>
        </div>
      </div>
    </footer>
  );
}
