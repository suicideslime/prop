import {z} from "zod"
export const ProfileUpdateSchema = z.object({
    id:z.string().uuid().optional(),
    full_name: z.string(),
    email:z.string(),
    images:z.string()
})