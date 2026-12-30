import { z } from 'zod';

export const objectIdParamSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid resource ID'),
});

const optionalUrlOrEmpty = z
  .string()
  .trim()
  .max(500)
  .refine((val) => !val || /^https?:\/\/.+/i.test(val), 'Must be a valid http(s) URL')
  .optional()
  .default('');

const optionalImageOrDataUri = z
  .string()
  .trim()
  .max(2000000)
  .refine(
    (val) => !val || /^https?:\/\/.+/i.test(val) || /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,.+/i.test(val),
    'Must be a valid http(s) URL or image data URI',
  )
  .optional()
  .default('');

export const createCertificateSchema = z.object({
  title: z.string().trim().min(1, 'Certificate title is required').max(150),
  issuer: z.string().trim().min(1, 'Issuer is required').max(150),
  issueDate: z.coerce.date(),
  expirationDate: z.coerce.date().nullable().optional().default(null),
  credentialId: z.string().trim().max(120).optional().default(''),
  credentialUrl: optionalUrlOrEmpty,
  imageUrl: optionalImageOrDataUri,
  description: z.string().trim().max(1000).optional().default(''),
});

export const updateCertificateSchema = createCertificateSchema.partial();
