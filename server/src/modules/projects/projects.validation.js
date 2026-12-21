import { z } from 'zod';
import { objectIdParamSchema } from '../education/education.validation.js';

export { objectIdParamSchema };

const optionalUrl = z
  .string()
  .trim()
  .refine((val) => val === '' || /^https?:\/\/.+/i.test(val), {
    message: 'Must be a valid http(s) URL',
  });

export const createProjectSchema = z.object({
  title: z.string().trim().min(1, 'Project title is required').max(150),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens')
    .optional(),
  description: z.string().trim().min(1, 'Project description is required').max(5000),
  thumbnailUrl: optionalUrl.optional().default(''),
  galleryImages: z.array(optionalUrl).max(12).optional().default([]),
  technologies: z.array(z.string().trim().min(1).max(50)).max(25).optional().default([]),
  githubUrl: optionalUrl.optional().default(''),
  liveDemoUrl: optionalUrl.optional().default(''),
  startDate: z.coerce.date().nullable().optional().default(null),
  endDate: z.coerce.date().nullable().optional().default(null),
  isFeatured: z.boolean().optional().default(false),
  visibility: z.enum(['public', 'private', 'unlisted']).optional().default('public'),
});

export const updateProjectSchema = createProjectSchema.partial();

export const previewLinkSchema = z.object({
  url: z
    .string()
    .trim()
    .refine((val) => /^https?:\/\/.+/i.test(val), {
      message: 'Must be a valid http(s) URL',
    }),
});
