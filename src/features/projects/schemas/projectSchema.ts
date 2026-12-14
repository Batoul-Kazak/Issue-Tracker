import { z } from "zod";

export const CreateProjectSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  key: z
    .string()
    .min(2, { message: "Key must be at least 2 characters" })
    .max(5, { message: "Key must be at most 5 characters" }),
  description: z
    .string()
    .min(5, { message: "Description must be at least 5 characters" }),
});

export type CreateProjectFormData = z.infer<typeof CreateProjectSchema>;
