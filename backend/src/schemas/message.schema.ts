import { z } from 'zod';

export const messageCreateSchema = z.object({
  receiver_id: z.string().uuid('Invalid receiver ID'),
  property_id: z.string().uuid('Invalid property ID'),
  content: z.string().min(1, 'Message content is required').max(1000, 'Message content must be less than 1000 characters'),
});

export const messageQuerySchema = z.object({
  property_id: z.string().uuid('Invalid property ID').optional(),
  user_id: z.string().uuid('Invalid user ID').optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
});

export const messageUpdateSchema = z.object({
  is_read: z.boolean(),
}); 