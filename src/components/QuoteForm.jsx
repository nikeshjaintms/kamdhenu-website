'use client';

import { useActionState, useState } from 'react';
import Link from 'next/link';
import { submitEnquiry } from '@/app/actions/enquiries';
import { SHUTTERING } from '@/content/shuttering';

const initialState = { ok: true, error: '', fieldErrors: {} };

const inputStyle = {
  width: '100%',
  padding: '0.65rem 0.8rem',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid #cbd5e1',
  fontSize: '0.95rem',
  fontFamily: 'inherit',
};

const labelStyle = {
  display: 'block',
  fontWeight: 600,
  fontSize: '0.9rem',
  marginBottom: '0.35rem',
};

export default function QuoteForm({ initialBusiness = 'minerals', initialProduct = '' }) {
  const [business, setBusiness] = useState(
    initialBusiness === 'shuttering' ? 'shuttering' : 'minerals'
  );
  const [state, formAction, isPending] = useActionState(submitEnquiry, initialState);

  return (
    <form action={formAction} className="card" noValidate>
      <h2 style={{ marginTop: 0, marginBottom: '0.5rem' }}>Request a Quotation</h2>
      <p style={{ color: 'var(--text-secondary)', marginTop: 0, marginBottom: '1.5rem' }}>
        Select a business and share your requirements. Fields marked * are required.
      </p>

      {state.error && (
        <div
          role="alert"
          style={{
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: 'var(--danger)',
            marginBottom: '1.25rem',
            fontWeight: 500,
          }}
        >
          {state.error}
        </div>
      )}

      {/* Honeypot */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <input type="hidden" name="business" value={business} />

      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        <div>
          <label htmlFor="name" style={labelStyle}>Your Name *</label>
          <input id="name" name="name" type="text" required style={inputStyle} />
          {state.fieldErrors?.name && (
            <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" style={labelStyle}>Phone / WhatsApp *</label>
          <input id="phone" name="phone" type="tel" required style={inputStyle} />
          {state.fieldErrors?.phone && (
            <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              {state.fieldErrors.phone[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        <div>
          <label htmlFor="email" style={labelStyle}>Email (Optional)</label>
          <input id="email" name="email" type="email" style={inputStyle} />
          {state.fieldErrors?.email && (
            <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="company" style={labelStyle}>Company / Firm (Optional)</label>
          <input id="company" name="company" type="text" style={inputStyle} />
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="location" style={labelStyle}>Delivery / Site Location *</label>
        <input
          id="location"
          name="location"
          type="text"
          required
          placeholder="e.g., Jhagadia, Ankleshwar, Bharuch"
          style={inputStyle}
        />
        {state.fieldErrors?.location && (
          <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
            {state.fieldErrors.location[0]}
          </p>
        )}
      </div>

      {business === 'minerals' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div>
              <label htmlFor="volume" style={labelStyle}>Estimated Volume</label>
              <input
                id="volume"
                name="volume"
                type="text"
                placeholder="e.g., 20 MT or Need guidance"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="application" style={labelStyle}>Intended Application</label>
              <select id="application" name="application" style={inputStyle} defaultValue="">
                <option value="">Need guidance</option>
                <option value="Construction">Construction</option>
                <option value="Glass manufacturing">Glass manufacturing</option>
                <option value="Foundry moulds and castings">Foundry moulds and castings</option>
                <option value="Water filtration">Water filtration</option>
                <option value="Ceramic production">Ceramic production</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="packaging" style={labelStyle}>Supply / Packaging</label>
            <select id="packaging" name="packaging" style={inputStyle} defaultValue="">
              <option value="">Need guidance</option>
              <option value="Bulk truck load">Bulk truck load</option>
              <option value="Bagged supply">Bagged supply</option>
            </select>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <span style={labelStyle}>Products Needed</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.45rem' }}>
              {[...SHUTTERING.products.map((p) => p.name), 'Need guidance'].map((name) => (
                <label
                  key={name}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}
                >
                  <input
                    type="checkbox"
                    name="products"
                    value={name}
                    defaultChecked={initialProduct === name}
                  />
                  {name}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="grid-2" style={{ gap: '1rem' }}>
              <div>
                <label htmlFor="rentalStart" style={labelStyle}>Rental Start Date</label>
                <input id="rentalStart" name="rentalStart" type="date" style={inputStyle} />
              </div>
              <div>
                <label htmlFor="rentalEnd" style={labelStyle}>Rental End Date</label>
                <input id="rentalEnd" name="rentalEnd" type="date" style={inputStyle} />
                {state.fieldErrors?.rentalEnd && (
                  <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                    {state.fieldErrors.rentalEnd[0]}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="deliveryType" style={labelStyle}>Delivery / Pickup</label>
              <select id="deliveryType" name="deliveryType" style={inputStyle} defaultValue="">
                <option value="">Need guidance</option>
                <option value="Delivery & pickup">Delivery &amp; pickup</option>
                <option value="Self pickup">Self pickup</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="message" style={labelStyle}>Requirements / Quantities / Notes</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Share quantities, grain-size preferences, or rental duration."
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: '1.25rem' }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" name="privacyAccepted" required style={{ marginTop: '0.25rem' }} />
          <span>
            I agree that Kamdhenu Industries may use these details to respond to my
            quotation enquiry as described in the{' '}
            <Link href="/privacy-policy" style={{ color: 'var(--accent-primary)' }}>
              Privacy Policy
            </Link>
            . *
          </span>
        </label>
        {state.fieldErrors?.privacyAccepted && (
          <p style={{ color: 'var(--danger)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
            {state.fieldErrors.privacyAccepted[0]}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? 'Submitting Enquiry...' : 'Submit Quotation Enquiry'}
      </button>
    </form>
  );
}
