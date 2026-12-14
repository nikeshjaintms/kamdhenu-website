'use server';

import { redirect } from 'next/navigation';
import { enquirySchema } from '@/lib/validation';
import { saveEnquiry } from '@/lib/enquiries';

export async function submitEnquiry(prevState, formData) {
  const raw = {
    business: formData.get('business') || '',
    name: formData.get('name') || '',
    phone: formData.get('phone') || '',
    email: formData.get('email') || '',
    company: formData.get('company') || '',
    location: formData.get('location') || '',
    message: formData.get('message') || '',
    privacyAccepted: formData.get('privacyAccepted') || '',
    volume: formData.get('volume') || '',
    application: formData.get('application') || '',
    packaging: formData.get('packaging') || '',
    products: formData.getAll('products'),
    rentalStart: formData.get('rentalStart') || '',
    rentalEnd: formData.get('rentalEnd') || '',
    deliveryType: formData.get('deliveryType') || '',
    website: formData.get('website') || '',
  };

  // Honeypot triggered: silently redirect without saving
  if (raw.website) {
    redirect('/thank-you');
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      fieldErrors,
    };
  }

  let saved;
  try {
    saved = await saveEnquiry(parsed.data);
  } catch {
    return {
      ok: false,
      error:
        'We could not save your enquiry right now. Please try again or call/WhatsApp us directly.',
      fieldErrors: {},
    };
  }

  redirect(`/thank-you?ref=${encodeURIComponent(saved.reference)}`);
}
