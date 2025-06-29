import { z } from 'zod';

export const amenityCreateSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(5)
});

export const amenityUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().min(5).optional()
}); 