import {z} from "zod";

export const CreateUserSchema = z.object({
    name: z.string().min(2).max(100),
    email: z.email(),
    password: z.string().min(8).max(72)
});

export type CreateUser = z.infer<typeof CreateUserSchema>;