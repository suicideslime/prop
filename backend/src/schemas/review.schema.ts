import { z } from 'zod';

export const reviewCreateSchema = z.object({
  property_id: z.string().uuid(),
  user_id: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10)
});

export const reviewUpdateSchema = z.object({
  rating: z.number().min(1).max(5).optional(),
  comment: z.string().min(10).optional()
});

export const reviewQuerySchema = z.object({
  property_id: z.string().uuid().optional(),
  user_id: z.string().uuid().optional()
}); 