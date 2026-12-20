import { z } from 'zod';
import { objectIdParamSchema } from '../education/education.validation.js';

export { objectIdParamSchema };

const objectIdString = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid ID');

export const createResumeSchema = z.object({
  title: z.string().trim().min(1, 'Resume title is required').max(120),
  template: z.enum(['classic', 'modern', 'minimal', 'executive']).optional().default('classic'),
  summary: z.string().trim().max(2500).optional().default(''),
  selectedEducationIds: z.array(objectIdString).max(30).optional().default([]),
  selectedExperienceIds: z.array(objectIdString).max(30).optional().default([]),
  selectedSkillIds: z.array(objectIdString).max(100).optional().default([]),
  selectedProjectIds: z.array(objectIdString).max(30).optional().default([]),
  customSections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(100),
        items: z.array(z.string().trim().min(1).max(300)).max(20).default([]),
      }),
    )
    .max(10)
    .optional()
    .default([]),
  includePhoto: z.boolean().optional().default(false),
});

export const updateResumeSchema = createResumeSchema.partial();
