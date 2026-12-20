import { z } from 'zod';
import { objectIdParamSchema } from '../education/education.validation.js';

export { objectIdParamSchema };

export const sendContactMessageSchema = z.object({
  senderName: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  senderEmail: z.string().trim().toLowerCase().email('Valid email is required').max(200),
  subject: z.string().trim().min(2, 'Subject is required').max(200),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000),
  website: z.string().max(0, 'Spam detected').optional().default(''),
});

export const updateMessageStatusSchema = z.object({
  status: z.enum(['read', 'archived', 'unread']).optional().default('read'),
});
