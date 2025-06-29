import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters').optional(),
    lastName: z.string().min(2, 'Last name must be at least 2 characters').optional(),
    phoneNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number').optional(),
    address: z.string().min(5, 'Address must be at least 5 characters').optional(),
    bio: z.string().max(500, 'Bio must not exceed 500 characters').optional(),
    avatar: z.string().url('Invalid avatar URL').optional(),
  }),
});

export const updatePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(8, 'Password must be at least 8 characters'),
    newPassword: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
  }).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),
});

export const userQuerySchema = z.object({
  query: z.object({
    search: z.string().optional(),
    role: z.enum(['user', 'agent', 'admin']).optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
}); 