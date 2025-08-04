import { z } from 'zod';
type PaymentStatus = "pending" | "completed" | "refunded"
type PaymentMethod = "paystack"
interface PaymentCreateInput {
  email: string;
  booking_id: string;
  amount: number;
  status: PaymentStatus;
  payment_method: PaymentMethod;
  reference?: string;
}
export const PaymentCreateSchema = z.object({
  booking_id: z.string().uuid(),
  amount: z.number().positive(),
  status: z.enum(['pending', 'completed', 'refunded']),
  payment_method:z.enum(["paystack"]),
  email:z.string(),
  reference: z.string().optional(),
});

export const paymentUpdateSchema = z.object({
  status: z.enum(['pending', 'completed', 'refunded']),
  reference: z.string()
}); 

export type paymentCreate = z.infer<typeof PaymentCreateSchema>
export type  paymentUpdate = z.infer<typeof paymentUpdateSchema>
