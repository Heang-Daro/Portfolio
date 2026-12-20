import { z } from 'zod';
import { objectIdParamSchema } from '../education/education.validation.js';

export { objectIdParamSchema };

export const createSkillSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required').max(80),
  category: z.string().trim().max(80).optional().default('Technical'),
  proficiencyLevel: z
    .enum(['Beginner', 'Intermediate', 'Advanced', 'Expert'])
    .optional()
    .default('Intermediate'),
  yearsOfExperience: z.coerce.number().min(0).max(60).optional().default(1),
  displayOrder: z.coerce.number().int().min(0).max(10000).optional().default(0),
});

export const updateSkillSchema = createSkillSchema.partial();
