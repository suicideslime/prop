import { z } from "zod";

export const bookingCreateSchema = z.object({
    property_id: z.string().uuid(),
    user_id: z.string().uuid(),
    check_in: z.string().datetime(),
    check_out: z.string().datetime(),
    total_price: z.number().positive(),
});

export type BookingCreateDTO = z.infer<typeof bookingCreateSchema>;

export const bookingUpdateSchema = z.object({
    check_in: z.string().datetime().optional(),
    check_out: z.string().datetime().optional(),
    total_price: z.number().positive().optional(),
});
export type BookingUpdateSchema = z.infer<typeof bookingUpdateSchema>;

export const bookingQuerySchema = z.object({
    guest_id: z.string().uuid().optional(),
    property_id: z.string().uuid().optional(),
});

export type BookingQuerySchema = z.infer<typeof bookingQuerySchema>;

export const reviewCreateSchema = z.object({
    booking_id: z.string().uuid("Invalid booking ID"),
    rating: z.number().int().min(1).max(5, "Rating must be between 1 and 5"),
    comment: z
        .string()
        .min(10, "Comment must be at least 10 characters long")
        .optional(),
});

export type ReviewCreateSchema = z.infer<typeof reviewCreateSchema>;
