import { z } from 'zod';
import { SHUTTERING } from '@/content/shuttering';

const SHUTTERING_PRODUCTS = new Set([
  ...SHUTTERING.products.map((p) => p.name),
  'Need guidance',
]);

export const enquirySchema = z
  .object({
    business: z.enum(['minerals', 'shuttering'], {
      required_error: 'Please select a business.',
    }),
    name: z
      .string()
      .trim()
      .min(2, 'Please enter your name.')
      .max(120, 'Name is too long.'),
    phone: z
      .string()
      .trim()
      .min(7, 'Please enter a valid phone number.')
      .max(25, 'Phone number is too long.'),
    email: z
      .string()
      .trim()
      .email('Please enter a valid email address.')
      .optional()
      .or(z.literal('')),
    company: z.string().trim().max(150).optional().or(z.literal('')),
    location: z
      .string()
      .trim()
      .min(2, 'Please enter your delivery or site location.')
      .max(200, 'Location is too long.'),
    message: z.string().trim().max(2000).optional().or(z.literal('')),
    privacyAccepted: z.literal('on', {
      errorMap: () => ({
        message: 'Please acknowledge the privacy notice before submitting.',
      }),
    }),
    // Minerals fields
    volume: z.string().trim().max(100).optional().or(z.literal('')),
    application: z.string().trim().max(120).optional().or(z.literal('')),
    packaging: z.string().trim().max(80).optional().or(z.literal('')),
    // Shuttering fields
    products: z.array(z.string()).optional(),
    rentalStart: z.string().trim().optional().or(z.literal('')),
    rentalEnd: z.string().trim().optional().or(z.literal('')),
    deliveryType: z.string().trim().max(80).optional().or(z.literal('')),
    // Honeypot
    website: z.string().max(0).optional().or(z.literal('')),
  })
  .superRefine((data, ctx) => {
    if (data.business === 'shuttering' && data.products?.length) {
      const invalid = data.products.filter((p) => !SHUTTERING_PRODUCTS.has(p));
      if (invalid.length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['products'],
          message: 'One or more selected products are not in our catalogue.',
        });
      }
    }

    if (data.rentalStart && data.rentalEnd) {
      const start = new Date(data.rentalStart);
      const end = new Date(data.rentalEnd);
      if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end < start) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['rentalEnd'],
          message: 'Rental end date cannot precede the start date.',
        });
      }
    }
  });
