import { z } from "zod";

export const SignupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[@$!%*?&]/, "Must contain at least one special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    age: z.coerce
      .number()
      .min(20, "You must be at least 20 years old")
      .max(60, "You must be younger"),
    gender: z.enum(["male", "female"], "Please select a gender"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof SignupSchema>;

export type SignupInput = z.input<typeof SignupSchema>;
export type SignupOutput = z.output<typeof SignupSchema>;
