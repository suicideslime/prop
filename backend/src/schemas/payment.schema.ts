import { z } from 'zod';
type PaymentStatus = "pending" | "completed" | "refunded" | "abandoned" | "failed"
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
  disbursed: z.boolean().default(false),
});

export const paymentUpdateSchema = z.object({
  status: z.enum(['pending', 'completed', 'refunded',"failed","abandoned"]),
  reference: z.string()
}); 
export const disburseFundsInput = z.object({
 reference: z.string()
});
export const checkStatusInput = z.object({
  reference:z.string()
})
export const DisputeResolutionSchema = z.object({
  booking_id: z.string().uuid(),
  reason: z.string().min(10, "Reason must be at least 10 characters long"),
  evidence: z.string().optional(),
});
export const checkDisbursementStatus = z.object({
  reference:z.string(),
  disbursement:z.boolean()
})
export type paymentCreate = z.infer<typeof PaymentCreateSchema>
export type  paymentUpdate = z.infer<typeof paymentUpdateSchema>
export type disburseFundsInput = z.infer<typeof disburseFundsInput>
export type DisputeResolution = z.infer<typeof DisputeResolutionSchema>
export type CheckStatus = z.infer<typeof checkStatusInput>
export type checkDisbursementStatus = z.infer<typeof checkDisbursementStatus>