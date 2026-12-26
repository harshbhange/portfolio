
import { z } from "zod";

const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{10,16}$/

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z
        .string()
        .regex(
            passwordRegex,
            "Password must contain uppercase, lowercase, number and special character"
        ),
})


export const registerSchema = z
    .object({
        name: z.string().min(2, "Name must contain at least 2 characters"),
        email: z.email("Please enter a valid email address"),
        password: z.string().regex(
            passwordRegex,
            "Password must contain uppercase, lowercase, number and special character"
        ),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;