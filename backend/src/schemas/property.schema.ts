import { z } from "zod";

export const propertyCreateSchema = z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    price_per_night: z.number().positive(),
    location: z.string().min(3),
    host_id: z.string().uuid(),
    max_guests: z.number().optional(),
    bedrooms: z.number(),
    bathrooms: z.number(),
    area: z.number(),
    amenities: z.array(z.string()),
    images: z.array(z.string()),
});

export type PropertyDTO = z.infer<typeof propertyCreateSchema>;

export const propertyUpdateSchema = z.object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    price: z.number().positive().optional(),
    location: z.string().min(3).optional(),
});

export const propertyDeleteSchema = z.object({
    host_id: z.string(),
    id: z.string(),
});

export type PropertyDeleteSchema = z.infer<typeof propertyDeleteSchema>;

export const propertyQuerySchema = z.object({
    location: z.string().optional(),
    minPrice: z.string().optional(),
    maxPrice: z.string().optional(),
    page: z.string().optional(),
    limit: z.number().optional(),
    bedrooms: z.number().optional(),
    bathrooms: z.number().optional(),
});

export const propertyImageSchema = z.object({
    image_url: z.string().url("Invalid image URL"),
    is_primary: z.boolean().optional(),
});

export const propertyAmenitySchema = z.object({
    amenity_id: z.string().uuid("Invalid amenity ID"),
});
