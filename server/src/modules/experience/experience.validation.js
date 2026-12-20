import { z } from 'zod';
import { objectIdParamSchema } from '../education/education.validation.js';

export { objectIdParamSchema };

export const createExperienceSchema = z.object({
  company: z.string().trim().min(1, 'Company is required').max(150),
  position: z.string().trim().min(1, 'Position is required').max(150),
  employmentType: z
    .enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Other'])
    .optional()
    .default('Full-time'),
  location: z.string().trim().max(120).optional().default(''),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional().default(null),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().max(3000).optional().default(''),
});

export const updateExperienceSchema = createExperienceSchema.partial();
