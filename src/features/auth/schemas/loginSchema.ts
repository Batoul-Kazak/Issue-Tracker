import z from "zod";

export const LoginSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
  // .min(8, "Password must be at least 8 characters")
  // .regex(/[A-Z]/, "Must contains at least one uppercase")
  // .regex(/[a-z]/, "Must contain at least one lower case")
  // .regex(/[0-9]/, "Must contain at least one number")
  // .regex(
  //   /[@$!%*?&]/,
  //   "Must contain at least one special character (@$!%*?&)",
  // ),
});

export type LoginFormData = z.infer<typeof LoginSchema>;
