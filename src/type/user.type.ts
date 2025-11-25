import z from 'zod';

export const UserSchema = z.object({
    id: z.string().min(1,{message: "Is required"}),
    username: z.string(),
    email: z.email(),
    name: z.string(),
    age: z.int()
})

export type UserDetails = z.infer<typeof UserSchema>;