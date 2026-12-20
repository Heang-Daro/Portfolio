import { z } from 'zod';

export const objectIdParamSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid resource ID'),
});

export const createEducationSchema = z.object({
  institution: z.string().trim().min(1, 'Institution is required').max(150),
  degree: z.string().trim().min(1, 'Degree is required').max(120),
  fieldOfStudy: z.string().trim().max(120).optional().default(''),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional().default(null),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().max(2000).optional().default(''),
});

export const updateEducationSchema = createEducationSchema.partial();
