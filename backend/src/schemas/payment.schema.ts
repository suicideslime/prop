import { z } from 'zod';

export const PaymentCreateSchema = z.object({
  booking_id: z.string().uuid(),
  amount: z.number().positive(),
  status: z.enum(['pending', 'completed', 'refunded']),
  payment_method:z.string(),
  email:z.string()
});

export const paymentUpdateSchema = z.object({
  status: z.enum(['pending', 'completed', 'refunded'])
}); 

export type paymentCreate = z.infer<typeof PaymentCreateSchema>