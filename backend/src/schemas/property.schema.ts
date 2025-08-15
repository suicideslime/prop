import { z } from "zod";


export const propertyCreateSchema = z.object({
    id: z.string().uuid().optional(), // Optional for creation
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z
        .string()
        .min(10, "Description must be at least 10 characters"),
    location: z.string().min(2, "Location is required"),
    price_per_night: z.number().positive("Price must be a positive number"),
    bedrooms: z
        .number()
        .int()
        .min(0, "Bedrooms must be a non-negative integer"),
    bathrooms: z
        .number()
        .int()
        .min(0, "Bathrooms must be a non-negative integer"),
    area: z.number().positive("Area must be a positive number"),
    images: z
        .array(z.string().url("Each image must be a valid URL"))
        .min(1, "At least one image is required"),
    amenities: z.array(z.string()).optional(), // Could add enum here if fixed set
    host_id: z.string().uuid("host_id must be a valid UUID"),
    created_at: z.date().optional(), // usually auto-set by Prisma
    updated_at: z.date().optional(), // usually auto-set by Prisma
    max_guests: z
        .number()
        .int()
        .positive("Max guests must be a positive integer")
        .optional(),
        utility_bill:z.string()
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
    image_urls:z.array(z.string())
});

export const propertyImageSchema = z.object({
    image_url: z.string().url("Invalid image URL"),
    is_primary: z.boolean().optional(),
});

export const propertyAmenitySchema = z.object({
    amenity_id: z.string().uuid("Invalid amenity ID"),
});
