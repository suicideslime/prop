import {z} from "zod"
export const ProfileCreateSchema = z.object({
    id:z.string().uuid().optional(),
    full_name: z.string(),
    email:z.string(),
    image:z.string(),
    user_id:z.string().uuid()
})
export const ProfilePicGetSchema = z.object({
    user_id:z.string().uuid(),
    email: z.string()
})
export type ProfileCreate= z.infer<typeof ProfileCreateSchema>;
export type GetProfile = z.infer<typeof ProfilePicGetSchema>