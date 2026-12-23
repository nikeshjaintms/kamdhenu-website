import Link from 'next/link';
import { COMPANY, buildWhatsAppUrl } from '@/content/company';

export default function ContactActions({
  quoteHref = '/contact',
  quoteLabel = 'Request a Quote',
  whatsappMessage,
  dark = false,
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      <Link href={quoteHref} className="btn btn-primary" style={{ gap: '0.45rem' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
        {quoteLabel}
      </Link>
      <a
        href={COMPANY.phoneHref}
        className={dark ? 'btn btn-outline-light' : 'btn btn-secondary'}
        style={{ gap: '0.45rem' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Call {COMPANY.phoneDisplay}
      </a>
      <a
        href={buildWhatsAppUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
        style={{ gap: '0.5rem' }}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.765.462 3.49 1.34 5.012L2 22l5.121-1.318A9.956 9.956 0 0 0 12.004 22C17.522 22 22 17.514 22 11.996 22 6.478 17.522 2 12.004 2zm0 18.235c-1.572 0-3.112-.422-4.46-1.22l-.32-.19-3.04.782.811-2.963-.208-.33a8.21 8.21 0 0 1-1.263-4.31c0-4.537 3.691-8.228 8.23-8.228 2.198 0 4.265.856 5.82 2.411a8.174 8.174 0 0 1 2.41 5.821c0 4.537-3.69 8.227-7.98 8.227z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
