import { z } from 'zod';

export const propertyCreateSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.number().positive(),
  location: z.string().min(3),
  host_id: z.string().uuid()
});

export const propertyUpdateSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  price: z.number().positive().optional(),
  location: z.string().min(3).optional()
});

export const propertyQuerySchema = z.object({
  location: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional()
});

export const propertyImageSchema = z.object({
  image_url: z.string().url('Invalid image URL'),
  is_primary: z.boolean().optional(),
});

export const propertyAmenitySchema = z.object({
  amenity_id: z.string().uuid('Invalid amenity ID'),
}); 