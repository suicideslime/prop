import { z } from "zod";

export const propertyCreateSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long."),
    description: z.string().min(10, "Description must be at least 10 characters long."),
    // Convert these to numbers in the backend
    price_per_night: z.string().transform(val => parseFloat(val)).refine(val => val > 0, "Price must be a positive number."),
    location: z.string().min(3, "Location must be at least 3 characters long."),
    host_id: z.string().uuid("Invalid host ID format."),
    // Max guests can be optional, but if present, should be a positive number
    max_guests: z.string().optional().transform(val => val ? parseInt(val) : undefined).refine(val => val === undefined || val > 0, "Max guests must be a positive number if provided."),
    bedrooms: z.string().transform(val => parseInt(val)).refine(val => val >= 0, "Bedrooms must be a non-negative number."),
    bathrooms: z.string().transform(val => parseInt(val)).refine(val => val >= 0, "Bathrooms must be a non-negative number."),
    area: z.string().transform(val => parseInt(val)).refine(val => val >= 0, "Area must be a non-negative number."),
    // Amenities come as a comma-separated string from frontend; parse and validate as array of strings
    amenities: z.string().transform(str => str.split(',').map(s => s.trim()).filter(s => s.length > 0)),
    // IMPORTANT: 'images' field will NOT be directly in req.body for Zod validation of file uploads.
    // Multer handles files, and you'll get their paths from req.files.
    // So, remove 'images' from this schema for req.body validation.
    // We will construct the 'images' array from req.files separately.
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
