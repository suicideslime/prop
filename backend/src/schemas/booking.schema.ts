import { z } from "zod";
const isoDateString = z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid ISO date string",
});

export const bookingCreateSchema = z.object({
    title: z.string(),
    amenities: z.array(z.string()).optional(),
    property_id: z.string(),
    user_id: z.string().uuid(),
    host_id: z.string(),
    check_in: isoDateString,
    check_out: isoDateString,
    total_price: z.number().positive(),
    location: z.string().optional(),
    image: z.string().optional(),
});

export type BookingCreateDTO = z.infer<typeof bookingCreateSchema>;

export const bookingUpdateSchema = z.object({
    check_in: z.string().datetime().optional(),
    check_out: z.string().datetime().optional(),
    total_price: z.number().positive().optional(),
});
export type BookingUpdateSchema = z.infer<typeof bookingUpdateSchema>;

export const bookingQuerySchema = z.object({
  user_id: z.string().optional(),
  id:z.string().optional()
});
export const bookingStatusUpdate = z.object({
    booking_id:z.string().uuid(),
    status:z.string()
})
export type BookingStatusSchema = z.infer<typeof bookingStatusUpdate>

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

export const bookingDeleteSchema = z.object({
    id: z.string(),
});
export type BookingDeleteSchema = z.infer<typeof bookingDeleteSchema>;
