import { z } from 'zod';

export const paymentCreateSchema = z.object({
  booking_id: z.string().uuid(),
  amount: z.number().positive(),
  status: z.enum(['pending', 'completed', 'refunded'])
});

export const paymentUpdateSchema = z.object({
  status: z.enum(['pending', 'completed', 'refunded'])
}); 