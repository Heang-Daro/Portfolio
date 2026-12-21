import { z } from 'zod';
import { usernameSchema } from '../auth/auth.validation.js';

const optionalUrl = z
  .string()
  .trim()
  .refine((val) => val === '' || /^https?:\/\/.+/i.test(val), {
    message: 'Must be a valid http(s) URL',
  })
  .optional();

const optionalPhotoUrl = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === '' ||
      /^https?:\/\/.+/i.test(val) ||
      /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(val),
    {
      message: 'Must be a valid http(s) URL or supported image data URI',
    },
  )
  .optional();

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  username: usernameSchema.optional(),
  profilePhotoUrl: optionalPhotoUrl,
  professionalTitle: z.string().trim().max(150).optional(),
  bio: z.string().trim().max(2000).optional(),
  location: z.string().trim().max(120).optional(),
  publicEmail: z
    .string()
    .trim()
    .toLowerCase()
    .refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Invalid email address',
    })
    .optional(),
  emailVisible: z.boolean().optional(),
  phone: z.string().trim().max(30).optional(),
  phoneVisible: z.boolean().optional(),
  website: optionalUrl,
  socialLinks: z
    .object({
      github: optionalUrl,
      linkedin: optionalUrl,
      twitter: optionalUrl,
      dribbble: optionalUrl,
      behance: optionalUrl,
      youtube: optionalUrl,
      telegram: optionalUrl,
      facebook: optionalUrl,
      tiktok: optionalUrl,
      inLove: optionalUrl,
    })
    .optional(),
  languages: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(50),
        proficiency: z.enum(['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic']).default('Professional'),
      }),
    )
    .max(20)
    .optional(),
  isPublic: z.boolean().optional(),
});
